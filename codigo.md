# El código

Cómo está repartido, cómo se compila y qué piezas son de otros.

- `plugin/`: el plugin que va dentro de Claude Code (JavaScript).
- `app/nucleo/`: recibe los datos, abre los plugins y lo sirve todo a la interfaz (Rust). `cargo run -p steerbar-nucleo` lo abre sin ventana, para verlo en un navegador.
- `app/ventana/`: la ventana de Windows (Rust y Tauri).
- `interfaz/`: la tarjeta. `index.html` abierto suelto trae un botón por cada estado, con datos de mentira. Cómo se ve está en `tarjeta.css` y en `skins.css`, y cómo se mueve, en `movimiento.js`.
- `plugins/`: los que vienen con Steerbar, los de ejemplo y las piezas para hacer otros.
- `pruebas/`: usan Claude Code y Codex de verdad con modelos simulados, así que no gastan tokens. Se pasan con `npm test`. La del dictado necesita el motor y el modelo: su carpeta se dice con `STEERBAR_VOZ`.

Para compilar en Windows hace falta Rust: dentro de `app`, `cargo build --release --locked -p steerbar`. `app/firmar.mjs` firma una versión para que se instale sola.

## Los plugins que vienen con Steerbar

```
node plugins/montar.mjs              los compila y los deja en plugins/listos
node plugins/montar.mjs --instalar   y además los pone en el Steerbar de este ordenador
```

Las pruebas: `cargo test` en esta carpeta y, en `pruebas`, `node repartir.mjs plugin`.

## Piezas de otros

El dictado usa el modelo Parakeet TDT 0.6B v3, de NVIDIA (licencia CC BY 4.0), y el motor sherpa-onnx (Apache 2.0) con ONNX Runtime (MIT).

Claude es de Anthropic, y ChatGPT y Codex, de OpenAI. Steerbar no es de ninguna de las dos ni tiene relación con ellas.

## Licencia

Steerbar es software libre, con la licencia [GPL 3.0](https://github.com/steerbar/steerbar/blob/main/LICENSE): puedes usarla, mirar cómo está hecha, cambiarla y compartirla. Si repartes una versión tuya, tiene que llevar la misma licencia y su código. Se ofrece tal cual, sin garantía.

Lo de la carpeta `plugins/` lleva la [MIT](https://github.com/steerbar/steerbar/blob/main/plugins/LICENSE): lo que hagas con esas piezas es tuyo y puede llevar la licencia que quieras.

El nombre Steerbar, la cara y el logo no van en ninguna de las dos: una versión tuya tiene que llamarse de otra manera.
