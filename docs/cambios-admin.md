# Cambios hechos en el admin del foro

## 2026-12-14: aviso de cookies «acepta o hazte VIP»

- El aviso de cookies y Google Analytics pasan a este componente (`api-initializers/clubjapo-cookie-consent.js`), que carga el aviso común servido por Studio.
- En el componente «ClubJapo Overrides» (id 21, solo existe en el admin) se ha quitado el código antiguo del aviso (aceptar, rechazar o configurar), su botón «Cookies» y la carga de Google Analytics, para que no salgan dos avisos ni se cargue GA dos veces.
