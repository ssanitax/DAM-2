# El panel

En un CRM se pasa el día entre clientes, pedidos y productos. El dato está, pero si la pantalla lo esconde, se tarda en encontrarlo o se anota en el sitio equivocado. Por eso el diseño importa: el menú, la tabla y la ficha tienen que dejar claro dónde se mira y dónde se escribe, sin salir de la página.

Hace falta tener a mano los clientes, los productos y los pedidos sin ir saltando de pantalla. El panel los junta en una sola: se busca un nombre, se abre su ficha y se anota uno nuevo sin perder el listado de detrás.

Arriba están el buscador, el botón Nuevo, el de noche y Cerrar sesión. A la izquierda, el menú. Al pulsar Clientes, Productos o Pedidos, el centro cambia de tabla y el buscador pasa a buscar en esa lista. En la columna de al lado están las vistas: Listado, Gráficos, Formulario y las demás. Pulsar una cambia el centro. La ficha no tapa la página entera: se abre en un cajón lateral, y también hay una ventana modal para lo que tiene que quedar delante. Una fila de cliente abre su ficha en el cajón. Nuevo abre el formulario ahí mismo. Las columnas del menú y el cajón se ensanchan arrastrando el borde, para dejar más sitio a la tabla o a la ficha. El botón Noche oscurece la página, y al recargar sigue así. Abajo a la derecha está el chat, quieto mientras el resto cambia.

Para entrar hay una pantalla que pide email y contraseña. Al pulsar Entrar se abre el panel. Esas credenciales no se comprueban: la pantalla está para llegar al listado.

Está en HTML, CSS y JavaScript, y se sirve con PHP. El esqueleto de la página es fijo, y las filas, las entradas del menú y el formulario salen de plantillas `<template>` que el JavaScript clona y rellena con los JSON de clientes, productos y pedidos. El modo noche es una clase en `<html>`. El ancho del cajón y de las columnas se guarda al soltar el borde.

Se pulsa un nombre del menú, o una fila, y se ve lo que se buscaba. El chat de la esquina, la voz y el modelo van en el otro texto.
