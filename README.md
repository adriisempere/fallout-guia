# Fallout 1 y 2 sin perderse nada

Guía en español para completar los dos Fallout clásicos, en forma de web: marcas lo que haces, ves cómo se hace cada cosa y controlas los plazos del juego. Es una guía en construcción, la voy completando mientras juego.

### [Abrir la guía](https://adriisempere.github.io/fallout-guia/)

![La guía mostrando las misiones del Eje y la regla de plazos](docs/captura.png)

> Contiene spoilers. Los pasos vienen plegados para que solo abras lo que necesites.

## Úsala con tu propio progreso

Cada persona lleva el suyo. Se guarda en su navegador, sin cuentas ni servidor, y nadie más lo ve.

- Para llevarlo a otro dispositivo: en *Antes de empezar*, pulsa **Descargar copia** y después **Cargar copia** en el otro.
- Si borras los datos del navegador, se pierde; guarda una copia de vez en cuando.
- También funciona sin conexión: descarga el repositorio y abre `index.html`.

## Qué incluye

| Juego | Contenido | Solo historia | Todo |
|---|---|---|---|
| Fallout | Zonas, misiones, pasos, plazos y finales | ~16 h | ~32 h |
| Fallout 2 | Zonas, misiones y avisos (pasos pendientes) | ~31 h | ~80 h |

Duraciones: medias de HowLongToBeat recogidas por webs de terceros.

## Corregir o ampliar

Si ves un error o falta algo, abre un [issue](https://github.com/adriisempere/fallout-guia/issues) o un *pull request*.

Todo el texto está en `data/fallout1.js` y `data/fallout2.js`. Cada casilla es así:

```js
{ id: "f2-klamath-matar-al-dios-rata", t: "Matar al dios rata", como: ["Paso 1", "Paso 2"] }
```

Cambia lo que quieras, menos el `id`: es lo que recuerda qué tienes marcado.

## Jugar en Linux

Hay reimplementaciones del motor que funcionan de forma nativa (necesitan los datos del juego original):

- <https://github.com/alexbatalov/fallout1-ce>
- <https://github.com/alexbatalov/fallout2-ce>

## Fuentes y créditos

- Per Jorner, *The Nearly Ultimate Fallout Guide* y *The Nearly Ultimate Fallout 2 Guide*, de donde sale la información de zonas, misiones y avisos:
  - <https://github.com/Lemmings19/fallout-1-walkthrough>
  - <https://github.com/Lemmings19/fallout-2-walkthrough>
- Para ampliar: [Steve's Guide to Fallout](https://the-spoiler.com/RPG/Interplay/fallout.6/stevefo1.htm) y el [Restoration Project](https://f2rp.bgforge.net) (contenido extra para Fallout 2, no incluido aquí).
- Tipografía [Barlow](https://github.com/jpt/barlow), con licencia OFL (`assets/fonts/LICENSE.txt`).

Los textos están escritos para esta guía; no se copian párrafos de otras.

Proyecto de un aficionado, sin relación con los propietarios de Fallout.
