const { app, BrowserWindow, ipcMain, net } = require('electron');
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');

const isDev = Boolean(process.env.ELECTRON_START_URL);
const OLLAMA_BASE = 'http://127.0.0.1:11434';
/** Proceso `ollama serve` lanzado por esta app (si aplica). No lo matamos al salir. */
let ollamaStartedByApp = false;

function dataDir() {
  const dir = path.join(app.getPath('userData'), 'conde-dos-data');
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  return dir;
}

function profilesPath() {
  return path.join(dataDir(), 'profiles.json');
}

function sessionsPath(profileId) {
  return path.join(dataDir(), `sessions-${profileId}.json`);
}

function readJson(file, fallback) {
  try {
    if (!fs.existsSync(file)) {
      return fallback;
    }
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJson(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function ollamaIsUp() {
  try {
    const res = await fetch(`${OLLAMA_BASE}/api/tags`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    return res.ok;
  } catch {
    return false;
  }
}

function findOllamaExe() {
  const candidates = [];
  if (process.env.LOCALAPPDATA) {
    candidates.push(
      path.join(process.env.LOCALAPPDATA, 'Programs', 'Ollama', 'ollama.exe')
    );
  }
  if (process.env.ProgramFiles) {
    candidates.push(path.join(process.env.ProgramFiles, 'Ollama', 'ollama.exe'));
  }
  // PATH
  candidates.push('ollama');
  for (const c of candidates) {
    if (c === 'ollama') {
      return c;
    }
    if (fs.existsSync(c)) {
      return c;
    }
  }
  return null;
}

function startOllamaServe() {
  const exe = findOllamaExe();
  if (!exe) {
    return { started: false, detail: 'No se encontró ollama.exe en el PC.' };
  }
  try {
    const child = spawn(exe, ['serve'], {
      detached: true,
      stdio: 'ignore',
      windowsHide: true,
    });
    child.unref();
    ollamaStartedByApp = true;
    return { started: true, detail: `Arrancado: ${exe} serve` };
  } catch (err) {
    return {
      started: false,
      detail: err instanceof Error ? err.message : String(err),
    };
  }
}

/**
 * Si Ollama no responde, intenta levantarlo (una vez) y espera unos segundos.
 */
async function ensureOllamaRunning() {
  if (await ollamaIsUp()) {
    return { ok: true, started: false, detail: 'Ollama ya estaba en marcha.' };
  }
  const launch = startOllamaServe();
  if (!launch.started) {
    return {
      ok: false,
      started: false,
      detail:
        launch.detail +
        ' Instala Ollama desde https://ollama.com o ábrelo a mano.',
    };
  }
  for (let i = 0; i < 20; i++) {
    await sleep(500);
    if (await ollamaIsUp()) {
      return {
        ok: true,
        started: true,
        detail: 'Ollama arrancado automáticamente.',
      };
    }
  }
  return {
    ok: false,
    started: true,
    detail:
      'Se intentó arrancar Ollama, pero aún no responde en el puerto 11434.',
  };
}

/**
 * Lee el KLID activo de Windows (p. ej. 0000040A = ES España).
 * No usa el locale del SO: idioma ≠ distribución de teclado.
 */
function getActiveKeyboardLayout() {
  if (process.platform !== 'win32') {
    return {
      klid: null,
      layoutId: 'es-ES',
      supported: true,
      label: 'Español (España)',
      detail: 'Fuera de Windows: se usa Español (España).',
    };
  }
  try {
    const { execFileSync } = require('child_process');
    const ps = `
Add-Type -TypeDefinition @"
using System;
using System.Text;
using System.Runtime.InteropServices;
public static class NativeKeyboard {
  [DllImport("user32.dll", CharSet = CharSet.Unicode)]
  public static extern bool GetKeyboardLayoutName(StringBuilder pwszKLID);
}
"@
$sb = New-Object System.Text.StringBuilder 16
[void][NativeKeyboard]::GetKeyboardLayoutName($sb)
Write-Output $sb.ToString()
`;
    const klid = String(
      execFileSync(
        'powershell.exe',
        ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-Command', ps],
        { encoding: 'utf8', timeout: 8000, windowsHide: true }
      )
    )
      .trim()
      .toUpperCase()
      .replace(/[^0-9A-F]/g, '')
      .padStart(8, '0')
      .slice(-8);

    const mapped = mapWindowsKlid(klid);
    return {
      klid,
      layoutId: mapped.layoutId,
      supported: mapped.supported,
      label: mapped.label,
      detail: mapped.detail,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      klid: null,
      layoutId: 'es-ES',
      supported: true,
      label: 'Español (España)',
      detail: `No se pudo leer el teclado del sistema (${msg.slice(0, 120)}). Fallback: Español (España).`,
    };
  }
}

/** Mapea KLID de Windows a layouts soportados por la app. */
function mapWindowsKlid(klid) {
  const id = String(klid || '').toUpperCase();
  // Español (España) y Spanish Variation.
  if (id === '0000040A' || id === '0001040A') {
    return {
      layoutId: 'es-ES',
      supported: true,
      label: 'Español (España)',
      detail: `Detectado teclado Español (España) · ${id}`,
    };
  }
  // México / Latinoamérica (0000080A) y otros LCID españoles latam.
  // Formato KLID: a menudo 0000 + LCID; LCID español = 0x0Axx.
  if (id === '0000080A' || id === '00020C0A') {
    return {
      layoutId: 'es-LATAM',
      supported: true,
      label: 'Español (Latinoamérica)',
      detail: `Detectado teclado Español (Latinoamérica) · ${id}`,
    };
  }
  // Otros teclados con primary lang Spanish (0x0A) salvo España.
  if (/^[0-9A-F]{8}$/.test(id) && id.endsWith('0A') && id !== '0000040A' && id !== '0001040A') {
    return {
      layoutId: 'es-LATAM',
      supported: true,
      label: 'Español (Latinoamérica)',
      detail: `Detectado layout español (${id}); se usa Latinoamérica.`,
    };
  }
  return {
    layoutId: 'es-ES',
    supported: false,
    label: 'Español (España)',
    detail: `Teclado del sistema no soportado (${id || 'desconocido'}). Fallback: Español (España). Puedes forzar el layout en Ajustes.`,
  };
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 960,
    minHeight: 640,
    title: 'Mecanografía del Conde Dos',
    backgroundColor: '#e7eef6',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
    },
  });

  if (isDev) {
    win.loadURL(process.env.ELECTRON_START_URL);
  } else {
    const indexHtml = path.join(
      __dirname,
      '..',
      'dist',
      'mecanografia-del-conde-dos',
      'browser',
      'index.html'
    );
    win.loadFile(indexHtml);
  }
}

app.whenReady().then(() => {
  ipcMain.handle('profiles:list', () => readJson(profilesPath(), []));

  ipcMain.handle('profiles:save', (_event, profiles) => {
    writeJson(profilesPath(), profiles);
    return true;
  });

  ipcMain.handle('sessions:list', (_event, profileId) =>
    readJson(sessionsPath(profileId), [])
  );

  ipcMain.handle('sessions:add', (_event, profileId, session) => {
    const list = readJson(sessionsPath(profileId), []);
    list.unshift(session);
    writeJson(sessionsPath(profileId), list.slice(0, 500));
    return true;
  });

  ipcMain.handle('sessions:save', (_event, profileId, sessions) => {
    writeJson(
      sessionsPath(profileId),
      Array.isArray(sessions) ? sessions.slice(0, 500) : []
    );
    return true;
  });

  ipcMain.handle('news:fetchFeed', async (_event, feedUrl) => {
    return new Promise((resolve, reject) => {
      const request = net.request({
        url: feedUrl,
        redirect: 'follow',
      });
      request.setHeader(
        'User-Agent',
        'MecanografiaDelCondeDos/0.1 (escritorio; practica mecanografia; contacto local)'
      );
      request.setHeader(
        'Accept',
        'application/json, application/rss+xml, application/xml, text/xml, text/plain, */*'
      );
      request.setHeader('Cache-Control', 'no-cache, no-store, max-age=0');
      request.setHeader('Pragma', 'no-cache');
      const chunks = [];
      request.on('response', (response) => {
        if (response.statusCode && response.statusCode >= 400) {
          reject(new Error(`HTTP ${response.statusCode}`));
          return;
        }
        response.on('data', (chunk) => chunks.push(Buffer.from(chunk)));
        response.on('end', () => {
          resolve(Buffer.concat(chunks).toString('utf8'));
        });
        response.on('error', reject);
      });
      request.on('error', reject);
      request.end();
    });
  });

  ipcMain.handle('keyboard:getLayout', () => getActiveKeyboardLayout());

  ipcMain.handle('ollama:ensure', async () => ensureOllamaRunning());

  ipcMain.handle('ollama:request', async (_event, method, path, body) => {
    if (!(await ollamaIsUp())) {
      await ensureOllamaRunning();
    }
    const url = `${OLLAMA_BASE}${path}`;
    try {
      const res = await fetch(url, {
        method: method || 'GET',
        headers:
          body !== undefined
            ? { 'Content-Type': 'application/json', Accept: 'application/json' }
            : { Accept: 'application/json' },
        body: body !== undefined ? JSON.stringify(body) : undefined,
      });
      const text = await res.text();
      if (!res.ok) {
        throw new Error(`Ollama HTTP ${res.status}: ${text.slice(0, 200)}`);
      }
      return text;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (/ECONNREFUSED|fetch failed|network/i.test(msg)) {
        throw new Error(
          'Ollama no responde. La app intentó arrancarlo; comprueba que esté instalado (https://ollama.com).'
        );
      }
      throw err;
    }
  });

  // Arranque en segundo plano; la ventana no espera a Ollama.
  void ensureOllamaRunning().then((r) => {
    if (isDev) {
      console.log('[ollama]', r.detail);
    }
  });

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
