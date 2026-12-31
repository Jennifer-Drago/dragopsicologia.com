# Drago Psicología

Nuxt 4 + Nuxt Content v3, desplegado en Cloudflare Workers.

## Comandos

### Iniciar el proyecto

```bash
pnpm install
pnpm dev
```

### Lanzar el proyecto con el runtime de Cloudflare

```bash
pnpm preview
```

### Desplegar a Cloudflare Workers

```bash
pnpm deploy
```

### Leer los logs de Cloudflare

```bash
pnpm logs
```

### Lint / typecheck

```bash
pnpm lint
pnpm typecheck
```

### Imágenes Open Graph

Las imágenes OG (`public/img/og/*.png`, 1200×630) se generan localmente con
satori y sharp a partir de `content/*.md` y se commitean al repo. Ejecuta
`pnpm og` después de cambiar títulos, hero o la plantilla de la tarjeta
(`scripts/generate-og-images.mjs`). El hook de pre-commit también las
regenera al commitear cambios en `content/*.md`.

## Primer despliegue: configuración de Cloudflare

Este proyecto usa Cloudflare Workers (no Pages) y una base de datos D1 para
el contenido en producción (Workers no tiene sistema de ficheros, así que
Nuxt Content no puede usar su SQLite local ahí).

1. Crea la base de datos D1:
   ```bash
   wrangler d1 create dragopsicologia_content
   ```
   Copia el `database_id` que te devuelve y pégalo en `wrangler.jsonc`
   (sustituye `REPLACE_WITH_D1_DATABASE_ID`).
2. Si tienes más de una cuenta de Cloudflare, añade tu `account_id` en
   `wrangler.jsonc` (o exporta `CLOUDFLARE_ACCOUNT_ID`).
3. Configura los secretos en el dashboard de Cloudflare (o con
   `wrangler secret put <NOMBRE>`): `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`,
   `NUXT_STUDIO_AUTH_GITHUB_CLIENT_ID`, `NUXT_STUDIO_AUTH_GITHUB_CLIENT_SECRET`
   y, si quieres restringir el acceso a Studio,
   `NUXT_STUDIO_AUTH_GITHUB_MODERATORS`. Nuxt Studio también acepta los nombres
   heredados `STUDIO_GITHUB_CLIENT_ID` / `STUDIO_GITHUB_CLIENT_SECRET`; usa un
   solo juego de variables.
   Los Previews no heredan los secretos de producción: configura los suyos
   con `wrangler preview base-config secret put <NOMBRE>` para nuevos
   Previews o `wrangler preview secret put <NOMBRE> --name staging` para uno
   concreto.
4. `pnpm deploy`.

### CMS — Edición de contenido

El contenido se edita en Nuxt Studio, en `/admin`, con login por GitHub. Los
cambios se commitean directamente al repo.

- Nuxt Studio: https://nuxt.studio/
- Crea la GitHub OAuth App en https://github.com/settings/developers
  (ver `.env.example` para las variables necesarias).
