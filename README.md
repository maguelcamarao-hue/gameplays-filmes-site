# Gameplays Filmes — site portado do app desktop

Site estático gerado a partir do app **Gameplays Filmes 0.7.4** (NzSeries), com os **94 arquivos originais do frontend extraídos do executável sem nenhuma alteração** (HTML, CSS, JS, fontes, imagens, service worker, manifest, player HLS etc.).

O app desktop já era uma PWA/web app. O que foi adicionado são apenas arquivos de hospedagem e um proxy para o backend original (`https://series.nzapps.online`), porque o frontend chama `/api/*` e `/tmdb/*` no mesmo domínio.

- Repositório: https://github.com/maguelcamarao-hue/gameplays-filmes-site
- Publicar na Vercel: https://vercel.com/new/clone?repository-url=https://github.com/maguelcamarao-hue/gameplays-filmes-site
- Publicar na Netlify: https://app.netlify.com/start/deploy?repository=https://github.com/maguelcamarao-hue/gameplays-filmes-site

## Estrutura

```
gameplays-filmes-site/
├── public/                 # site original (94 arquivos intactos + _redirects das rotas de login)
├── server.js               # servidor Node (estático + proxy + fallback de rotas)
├── lib/proxy-core.mjs      # lógica do proxy usada pelas funções serverless
├── proxy.js                # Routing Middleware da Vercel
├── vercel.json             # config Vercel (pronta)
├── netlify.toml            # config Netlify (pronta)
├── netlify/functions/      # função proxy da Netlify
├── functions/              # Cloudflare Pages Functions (proxy /api e /tmdb)
├── Dockerfile              # para VPS / Render / Railway / Fly / etc.
└── package.json
```

## Rodar localmente

Precisa de Node.js 20+.

```bash
cd gameplays-filmes-site
npm start
# abre em http://localhost:3000
```

Variáveis opcionais:

| Variável | Padrão | Descrição |
|---|---|---|
| `PORT` | `3000` | Porta do servidor |
| `HOST` | `0.0.0.0` | Interface de escuta |
| `BACKEND_ORIGIN` | `https://series.nzapps.online` | Backend usado pelo proxy |

Testado localmente: home carrega o catálogo do TMDB, rotas `/entrar`, `/criar-conta` etc. abrem o login, service worker registra, e o POST de login passa pela validação de origem do backend.

## Publicar

### Vercel (recomendado / mais simples)

A pasta já tem `vercel.json` e `proxy.js` prontos (a Vercel usa Routing Middleware para proxiar `/api/*` e `/tmdb/*`).

```bash
cd gameplays-filmes-site
npx vercel          # faça login quando pedir; aceite as configurações detectadas
npx vercel --prod   # publicar em produção
```

Ou importe a pasta/repositório no painel da Vercel (Framework Preset: **Other**, sem build command).

### Netlify

`netlify.toml` e `netlify/functions/proxy.mjs` já estão prontos.

```bash
cd gameplays-filmes-site
npx netlify deploy --prod
```

Ou conecte o repositório no painel: publish directory `public`, functions directory `netlify/functions`, sem build command.

### Cloudflare Pages

- Build command: (vazio)
- Build output directory: `public`
- Functions: detectadas automaticamente da pasta `functions/` na raiz do projeto

### VPS / Render / Railway / Docker

Use o `server.js` (não precisa de `npm install`, zero dependências):

```bash
node server.js
```

Ou com Docker:

```bash
docker build -t gameplays-filmes .
docker run -p 3000:3000 -e BACKEND_ORIGIN=https://series.nzapps.online gameplays-filmes
```

No Render/Railway: start command `node server.js`, porta via variável `PORT` (injetada pela plataforma).

## O que o proxy faz (e por que é necessário)

O backend original valida `Origin` nas requisições (CSRF), define cookies de sessão e redireciona para o domínio dele. Em outro domínio, o site não funcionaria chamando o backend direto. O proxy, sem tocar no app:

- encaminha `/api/*` e `/tmdb/*` para `https://series.nzapps.online`;
- troca `Origin`/`Referer` para `https://series.nzapps.online` (passa na validação CSRF do backend);
- remove `Domain=` dos `Set-Cookie` (a sessão passa a valer no domínio novo);
- converte `Location` do backend em caminho relativo (mantém o usuário no site novo);
- mantém o restante das requisições, respostas e cabeçalhos intactos.

## Observações importantes

- **Arquivos do app não foram alterados.** Os 94 arquivos extraídos são idênticos byte a byte aos do executável. O único arquivo extra dentro de `public/` é `_redirects` (regras das rotas `/entrar`, `/criar-conta`, `/recuperar-senha`, `/redefinir-senha`, `/verificar-email`).
- **Recursos exclusivos do desktop** (player MPV/FFmpeg, downloads offline, atualização automática, Discord Presence) não existem no navegador, pois dependem do executável Tauri. O site usa o player web que já está embutido no próprio app.
- **Login com Google/Discord:** o callback OAuth do backend está fixado em `https://series.nzapps.online/api/auth/oauth/google/callback`. Ao usar OAuth no domínio novo, o provedor redireciona de volta para o domínio antigo. Para OAuth 100% no domínio novo é preciso ajustar o backend/Google Console (configuração externa ao site).
- **Cloudflare Turnstile:** o widget é carregado pelo app nas telas de cadastro/login. Se o captcha não aparecer no domínio novo, adicione o domínio nas configurações do widget Turnstile (e/ou no backend).
- **SEO/links:** `canonical`, Open Graph, `sitemap.xml` e `robots.txt` continuam apontando para `https://series.nzapps.online` porque o app não foi modificado.
- Se o site for publicado no próprio domínio `series.nzapps.online` (mesma origem do backend), o proxy deixa de ser obrigatório.
