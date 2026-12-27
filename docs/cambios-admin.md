# Cambios hechos en el admin del foro

## 2026-12-14: aviso de cookies «acepta o hazte VIP»

- El aviso de cookies y Google Analytics pasan a este componente (`api-initializers/clubjapo-cookie-consent.js`), que carga el aviso común servido por Studio.
- En el componente «ClubJapo Overrides» (id 21, solo existe en el admin) se ha quitado el código antiguo del aviso (aceptar, rechazar o configurar), su botón «Cookies» y la carga de Google Analytics, para que no salgan dos avisos ni se cargue GA dos veces.

## 2026-12-27: actualización de Discourse (rebuild por SSH)

- Discourse: de 2026.12.0-latest (`b1d5c67e`) a 2027.1.0-latest (`0251c030`), con `./launcher rebuild app`. Launcher: de `aa8ac22` a `5c4749e`. Foro parado de 00:32:38 a 00:36:57 (hora de Madrid).
- Imagen: `sha256:eadd070d69f3…`. La anterior se conserva como `local_discourse/app:pre-20261227`.
- Copia previa en S3: `clubjapo-2026-12-26-232704-v2026-12-0-latest-20261210175707.tar.gz` (1,34 GB). `app.yml` no ha cambiado; hay copia en `/var/discourse/containers/app.yml.bak-20261227-actualizacion`.
- Plugin Custom Wizard: de `3e11e493` a `040d0337` (2.18.25), que ya incluye la corrección de «Nuevo tema» (paviliondev #344).
- `clubjapo-camisetas-carousel` sigue sin el PR 2 del 16-12: la carpeta `-src` del servidor no se ha actualizado.
