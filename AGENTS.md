# AGENTS.md

## Cómo se despliega este repo
- Rama de producción: `main`.
- Instalado en el foro como componente remoto «ClubJapo Theme Component» (id 9). Para publicar: merge a `main` y luego «Check for updates» o «Update» en Admin, Customize, Themes. No editar el componente en el admin.

## Reglas comunes de ClubJapo: GitHub es la fuente de verdad

Estas reglas valen para cualquier agente o persona (Claude, Codex, etc.) y mandan sobre cualquier otra instrucción de este repo que las contradiga.

1. **Lo que corre en producción sale siempre de un commit de la rama de producción de este repo**, indicada abajo. Si no está en GitHub, no existe.
2. **Nunca se despliega desde una copia local.** Prohibido para producción: `vercel deploy`/`vercel --prod`, `gcloud builds submit`, `gcloud run deploy`, `shopify theme push`, copiar archivos al servidor del foro o editar temas y componentes en el admin de Discourse o Shopify sin llevar el cambio a git.
3. **Flujo de trabajo:** rama nueva, PR, revisión de Alberto, merge a la rama de producción y despliegue desde git (automático o con el procedimiento del repo). No se commitea directamente en la rama de producción.
4. **Si producción no coincide con git**, no se arregla en producción: primero se lleva el código a una rama y se avisa a Alberto.
5. **Nunca se commitean secretos** (.env, claves, tokens, *.pem, JSON de credenciales). Van en Secret Manager, en las variables del proveedor o en el servidor.
6. **Cada release deja rastro:** commit, ID de build, digest de imagen y revisión (o ID de deploy o tema). Los builds se hacen siempre desde un checkout limpio de ese commit.
7. **Cambios hechos a mano fuera de git** (webhooks, Cloud Tasks o Scheduler, ajustes del admin, DNS): se anotan en la documentación del repo afectado en el mismo PR o en uno inmediato.
