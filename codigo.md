# El código

Cómo está repartido, cómo se compila y qué piezas son de otros.

- `plugin/`: el plugin que va dentro de Claude Code (JavaScript).
- `app/nucleo/`: recibe los datos, abre los plugins y lo sirve todo a la interfaz (Rust). `cargo run -p minihud-nucleo` lo abre sin ventana, para verlo en un navegador.
- `app/ventana/`: la ventana de Windows (Rust y Tauri).
- `interfaz/`: la tarjeta. `index.html` abierto suelto trae un botón por cada estado, con datos de mentira. Cómo se ve está en `tarjeta.css` y en `skins.css`, y cómo se mueve, en `movimiento.js`.
- `plugins/`: los que vienen con Steerbar, los de ejemplo y las piezas para hacer otros.
- `pruebas/`: usan Claude Code y Codex de verdad con modelos simulados, así que no gastan tokens. Se pasan con `npm test`. La del dictado necesita el motor y el modelo: su carpeta se dice con `MINIHUD_VOZ`.

Para compilar en Windows hace falta Rust: dentro de `app`, `cargo build --release --locked -p minihud`. `app/firmar.mjs` firma una versión para que se instale sola.

## Los plugins que vienen con Steerbar

```
node plugins/montar.mjs              los compila y los deja en plugins/listos
node plugins/montar.mjs --instalar   y además los pone en el Steerbar de este ordenador
```

Las pruebas: `cargo test` en esta carpeta y, en `pruebas`, `node repartir.mjs plugin`.

## Piezas de otros

El dictado usa el modelo Parakeet TDT 0.6B v3, de NVIDIA (licencia CC BY 4.0), y el motor sherpa-onnx (Apache 2.0) con ONNX Runtime (MIT).
