<?php
/**
 * ssanitax · puente navegador ↔ Ollama y acciones de la interfaz.
 *
 * Entrada JSON:
 * {
 *   "mensaje": "...",
 *   "historial": [{ "role", "content" }],
 *   "contexto": { mapa completo de la app },
 *   "usadas": ["respuestas ya dichas"]
 * }
 *
 * Salida JSON:
 * { "respuesta": "...", "acciones": [{ "tipo", "valor" }], "modelo": "..." }
 */

header("Content-Type: application/json; charset=utf-8");

$modelo = "phi4-mini";

$entrada = json_decode(file_get_contents("php://input"), true);
if (!is_array($entrada)) {
    http_response_code(400);
    echo json_encode(["respuesta" => "La petición no es JSON válido.", "acciones" => []], JSON_UNESCAPED_UNICODE);
    exit;
}

$mensaje = trim((string) ($entrada["mensaje"] ?? ""));
if ($mensaje === "") {
    http_response_code(400);
    echo json_encode(["respuesta" => "El mensaje está vacío.", "acciones" => []], JSON_UNESCAPED_UNICODE);
    exit;
}

$recortar = static function (string $texto, int $maximo): string {
    if (function_exists("mb_substr")) {
        return mb_substr($texto, 0, $maximo);
    }
    return substr($texto, 0, $maximo);
};

$normalizar = static function (string $texto): string {
    $texto = mb_strtolower($texto, "UTF-8");
    $texto = strtr($texto, [
        "á" => "a", "é" => "e", "í" => "i", "ó" => "o", "ú" => "u", "ü" => "u", "ñ" => "n"
    ]);
    $texto = preg_replace("/[^\p{L}\p{N}\s]/u", " ", $texto) ?? $texto;
    return trim(preg_replace("/\s+/", " ", $texto) ?? $texto);
};

$elegir = static function (array $opciones, array $usadas): string {
    $libres = array_values(array_filter($opciones, static function ($frase) use ($usadas) {
        $f = mb_strtolower($frase, "UTF-8");
        foreach ($usadas as $u) {
            if ($f === mb_strtolower((string) $u, "UTF-8")) {
                return false;
            }
        }
        return true;
    }));
    if (!$libres) {
        $libres = $opciones;
    }
    return $libres[random_int(0, count($libres) - 1)];
};

$usadas = [];
foreach (is_array($entrada["usadas"] ?? null) ? $entrada["usadas"] : [] as $u) {
    $u = trim((string) $u);
    if ($u !== "") {
        $usadas[] = $u;
    }
}
foreach (array_slice(is_array($entrada["historial"] ?? null) ? $entrada["historial"] : [], -12) as $turno) {
    if (($turno["role"] ?? "") === "assistant" && !empty($turno["content"])) {
        $usadas[] = trim((string) $turno["content"]);
    }
}
$usadas = array_values(array_unique($usadas));

$ctx = is_array($entrada["contexto"] ?? null) ? $entrada["contexto"] : [];
$modulos = is_array($ctx["modulos"] ?? null) ? $ctx["modulos"] : ["Clientes", "Productos", "Pedidos", "Configuración"];
$vistas = is_array($ctx["vistas"] ?? null) ? $ctx["vistas"] : ["Listado", "Gráficos", "Formulario", "Controles", "Eventos", "Toast", "Modal y panel", "Login", "Identidad"];
$moduloActual = (string) ($ctx["modulo"] ?? "Clientes");
$vistaActual = (string) ($ctx["vista"] ?? "Listado");
$totalClientes = (int) ($ctx["totalClientes"] ?? 0);
$nombres = is_array($ctx["nombres"] ?? null) ? $ctx["nombres"] : [];
$tema = (string) ($ctx["tema"] ?? "dia");
$accionesDisponibles = is_array($ctx["acciones"] ?? null) ? $ctx["acciones"] : [];

/**
 * Detecta acciones de UI en lenguaje natural (además del modelo).
 */
$detectarAcciones = static function (string $mensaje) use ($normalizar, $vistas, $modulos): array {
    $n = $normalizar($mensaje);
    $acciones = [];

    if (preg_match("/\b(modo noche|modo oscuro)\b/", $n)) {
        $acciones[] = ["tipo" => "tema", "valor" => "noche"];
    } elseif (preg_match("/\b(modo dia|modo claro)\b/", $n)) {
        $acciones[] = ["tipo" => "tema", "valor" => "dia"];
    } elseif (preg_match("/\b(cambia(r)? tema|alterna(r)? tema)\b/", $n)) {
        $acciones[] = ["tipo" => "tema", "valor" => "alternar"];
    }

    if (preg_match("/\b(nuevo cliente|crear cliente|anadir cliente|alta de cliente)\b/", $n)
        || preg_match("/^(nuevo|crear|anadir)$/", $n)) {
        $acciones[] = ["tipo" => "nuevo", "valor" => "1"];
    }

    if (preg_match("/\b(cerrar|cierra)\b.*\b(panel|modal|ventana|drawer)\b/", $n)
        || preg_match("/^(cerrar|cierra)$/", $n)) {
        $acciones[] = ["tipo" => "cerrar", "valor" => "1"];
    }

    if (preg_match("/\b(limpia(r)?|quita(r)?|borra(r)?)\b.*\b(busqueda|filtro)\b/", $n)) {
        $acciones[] = ["tipo" => "buscar", "valor" => ""];
    }

    if (preg_match("/\b(?:buscar|busca|filtra|filtrar)(?:\s+por|\s+a)?\s+(.+)$/u", $n, $m)) {
        $acciones[] = ["tipo" => "buscar", "valor" => trim($m[1])];
    }

    $mapaVistas = [
        "listado" => "Listado", "tabla" => "Listado",
        "graficos" => "Gráficos", "grafico" => "Gráficos", "dashboard" => "Gráficos", "tablero" => "Gráficos",
        "formulario" => "Formulario",
        "controles" => "Controles",
        "eventos" => "Eventos",
        "toast" => "Toast", "avisos" => "Toast", "notificaciones" => "Toast",
        "modal y panel" => "Modal y panel", "modal" => "Modal y panel", "panel" => "Modal y panel",
        "login" => "Login", "acceso" => "Login",
        "identidad" => "Identidad", "marca" => "Identidad",
    ];
    foreach ($mapaVistas as $clave => $vista) {
        if (preg_match("/\b(?:abre|abrir|muestra|mostrar|ver|ve a|ir a|cambia a|pon|quiero|necesito)\b.*\b" . preg_quote($clave, "/") . "\b/", $n)
            || preg_match("/\b" . preg_quote($clave, "/") . "\b/", $n) && preg_match("/\b(abre|abrir|muestra|mostrar|ver|pon|ir|vamos)\b/", $n)) {
            if (in_array($vista, $vistas, true) || true) {
                $acciones[] = ["tipo" => "vista", "valor" => $vista];
                break;
            }
        }
    }

    foreach ($modulos as $mod) {
        $clave = $normalizar($mod);
        if ($clave !== "" && preg_match("/\b(?:ir a|abre|abrir|muestra|modulo|seccion)\b.*\b" . preg_quote($clave, "/") . "\b/", $n)) {
            $acciones[] = ["tipo" => "modulo", "valor" => $mod];
            break;
        }
    }

    // dedupe por tipo
    $vistos = [];
    $limpios = [];
    foreach ($acciones as $a) {
        $k = $a["tipo"] . ":" . $a["valor"];
        if (isset($vistos[$k])) {
            continue;
        }
        $vistos[$k] = true;
        $limpios[] = $a;
    }
    return $limpios;
};

$n = $normalizar($mensaje);
$acciones = $detectarAcciones($mensaje);
$fichas = $recortar((string) ($ctx["fichas"] ?? ""), 4000);

if ($acciones) {
    $frases = [];
    foreach ($acciones as $a) {
        if ($a["tipo"] === "vista") {
            $frases[] = "Abro {$a["valor"]}.";
        } elseif ($a["tipo"] === "modulo") {
            $frases[] = "Estás en {$a["valor"]}.";
        } elseif ($a["tipo"] === "buscar") {
            $q = $a["valor"] === "" ? "He quitado el filtro." : "Busco «{$a["valor"]}».";
            $frases[] = $q;
        } elseif ($a["tipo"] === "nuevo") {
            $frases[] = "Abro el formulario de un cliente nuevo.";
        } elseif ($a["tipo"] === "tema") {
            $frases[] = "Cambio el tema.";
        } elseif ($a["tipo"] === "cerrar") {
            $frases[] = "Cierro lo que estaba abierto.";
        }
    }
    echo json_encode([
        "respuesta" => $frases ? implode(" ", $frases) : "Hecho.",
        "acciones" => $acciones,
        "modelo" => "panel"
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$manual = "Eres el asistente del panel. Hablas en español, claro y breve, sin insultar ni hacer bromas subidas de tono. "
    . "Ayudas a consultar clientes, productos y pedidos, y a moverse por la interfaz. "
    . "No inventes teléfonos, empresas ni importes que no estén en los datos.\n\n"
    . "ESTADO:\n"
    . "- Módulo: {$moduloActual}\n"
    . "- Vista: {$vistaActual}\n"
    . "- Tema: {$tema}\n"
    . "- Clientes cargados: {$totalClientes}\n"
    . "- Fichas: {$fichas}\n\n"
    . "MÓDULOS: " . implode(", ", $modulos) . "\n"
    . "VISTAS: " . implode(", ", $vistas) . "\n\n"
    . "Si hay que tocar la interfaz, al FINAL escribe una línea exacta:\n"
    . "ACCIONES: tipo=valor\n"
    . "Tipos: vista, modulo, buscar, nuevo, tema, cerrar.\n"
    . "Ejemplos: ACCIONES: vista=Gráficos | ACCIONES: buscar=Laura | ACCIONES: modulo=Pedidos | ACCIONES: ninguna\n"
    . "La respuesta, antes de esa línea, es una o dos frases útiles.";

$historial = [];
foreach (array_slice(is_array($entrada["historial"] ?? null) ? $entrada["historial"] : [], -8) as $turno) {
    if (!is_array($turno)) {
        continue;
    }
    $rol = $turno["role"] ?? "";
    $contenido = trim((string) ($turno["content"] ?? ""));
    if (($rol === "user" || $rol === "assistant") && $contenido !== "") {
        $historial[] = ["role" => $rol, "content" => $recortar($contenido, 1500)];
    }
}

$mensajes = array_merge(
    [["role" => "system", "content" => $manual]],
    $historial,
    [["role" => "user", "content" => $recortar($mensaje, 4000)]]
);

$datos = [
    "model" => $modelo,
    "messages" => $mensajes,
    "stream" => false,
    "keep_alive" => "10m",
    "options" => [
        "temperature" => 0.2,
        "num_predict" => 220,
        "num_ctx" => 4096
    ]
];

$ch = curl_init("http://127.0.0.1:11434/api/chat");
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => ["Content-Type: application/json"],
    CURLOPT_POSTFIELDS => json_encode($datos, JSON_UNESCAPED_UNICODE),
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 3,
    CURLOPT_TIMEOUT => 120
]);

$respuesta = curl_exec($ch);
$error = curl_error($ch);
$codigo = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($respuesta === false) {
    echo json_encode([
        "respuesta" => "No llego a Ollama. Puedo buscar en el panel si me dices un nombre, por ejemplo «ver a Laura».",
        "acciones" => [],
        "modelo" => "offline"
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$resultado = json_decode($respuesta, true);
$texto = trim((string) ($resultado["message"]["content"] ?? $resultado["response"] ?? ""));

if ($texto === "" || ($codigo >= 400 && isset($resultado["error"]))) {
    echo json_encode([
        "respuesta" => "No he podido consultar el modelo. Prueba con «ver a Laura» o «clientes de Valencia».",
        "acciones" => [],
        "modelo" => "fallback"
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$accionesModelo = [];
if (preg_match("/ACCIONES\s*:\s*(.+)$/mi", $texto, $mAcc)) {
    $linea = trim($mAcc[1]);
    $texto = trim(preg_replace("/ACCIONES\s*:.+$/mi", "", $texto));
    if (!preg_match("/^ninguna$/i", $linea)) {
        foreach (preg_split("/\s*;\s*/", $linea) as $par) {
            if (!str_contains($par, "=")) {
                continue;
            }
            [$tipo, $valor] = array_map("trim", explode("=", $par, 2));
            $tipo = $normalizar($tipo);
            $mapa = [
                "graficos" => "Gráficos", "grafico" => "Gráficos",
                "listado" => "Listado", "formulario" => "Formulario",
                "controles" => "Controles", "eventos" => "Eventos",
                "toast" => "Toast", "login" => "Login", "identidad" => "Identidad",
                "modal" => "Modal y panel", "modal y panel" => "Modal y panel",
            ];
            if ($tipo === "vista") {
                $clave = $normalizar($valor);
                $valor = $mapa[$clave] ?? $valor;
            }
            if (in_array($tipo, ["vista", "modulo", "buscar", "nuevo", "tema", "cerrar"], true)) {
                $accionesModelo[] = ["tipo" => $tipo, "valor" => $valor];
            }
        }
    }
}

if ($accionesModelo) {
    $acciones = $accionesModelo;
}

$texto = trim($texto);
if ($texto === "") {
    $texto = $acciones ? "Hecho." : "Dime el nombre de un cliente, un producto o un pedido.";
}

echo json_encode([
    "respuesta" => $texto,
    "acciones" => $acciones,
    "modelo" => $modelo
], JSON_UNESCAPED_UNICODE);
