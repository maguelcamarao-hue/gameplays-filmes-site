import{accountApi as H,adminApi as E,authApi as b,ApiError as U,notificationsApi as ve,profilesApi as nt,reportsApi as N}from"./api.js";import{openProfileEditor as ot,renderAvatarGraphic as se}from"./profiles-ui.js";import{closeDialog as y,esc as f,notify as lt,openDialog as z,setUserSession as w,state as m,toast as p}from"./state.js";const r=a=>document.getElementById(a),dt="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",ct=1e4,O={login:"/entrar",register:"/criar-conta",forgot:"/recuperar-senha",reset:"/redefinir-senha",verify:"/verificar-email"},ut=new Set(Object.values(O)),De={landing:{title:"Gameplays Filmes \u2014 Filmes, s\xE9ries e animes em um s\xF3 lugar",description:"Crie sua conta gr\xE1tis no Gameplays Filmes para assistir filmes, s\xE9ries e animes com player pr\xF3prio, perfis e progresso sincronizado.",canonical:"https://series.nzapps.online/"},login:{title:"Entrar \u2014 Gameplays Filmes",description:"Entre na sua conta Gameplays Filmes para continuar assistindo filmes, s\xE9ries e animes.",canonical:"https://series.nzapps.online/entrar"},register:{title:"Criar conta gr\xE1tis \u2014 Gameplays Filmes",description:"Crie sua conta gratuita no Gameplays Filmes e acesse filmes, s\xE9ries, animes e perfis Kids.",canonical:"https://series.nzapps.online/criar-conta"},forgot:{title:"Recuperar senha \u2014 Gameplays Filmes",description:"Recupere o acesso \xE0 sua conta Gameplays Filmes.",canonical:"https://series.nzapps.online/recuperar-senha"},reset:{title:"Redefinir senha \u2014 Gameplays Filmes",description:"Defina uma nova senha para sua conta Gameplays Filmes.",canonical:"https://series.nzapps.online/redefinir-senha"},verify:{title:"Verificar e-mail \u2014 Gameplays Filmes",description:"Confirme seu e-mail para ativar sua conta Gameplays Filmes.",canonical:"https://series.nzapps.online/verificar-email"}};function ft(a){if(typeof document>"u")return;const e=De[a]||De.landing;document.title=e.title;const i=document.querySelector?.('meta[name="description"]');i?.setAttribute&&i.setAttribute("content",e.description);const t=document.querySelector?.('link[rel="canonical"]');t?.setAttribute&&t.setAttribute("href",e.canonical)}const pt="Falha de conex\xE3o com o servidor. Verifique sua internet e tente novamente.";let Be=!1,He=!1,ge=null,F=0,A=null,he=null,be=null,ye=null,we=null,j={turnstileSiteKey:null},G=null,ke=null,Se="overview",I="open",K=null,Ue=[],Ee="all",ze=null,W=!1,P=[],Le=null,Ae=null,$e=0;const mt=6e4;function Oe(){return typeof window<"u"&&window.turnstile?Promise.resolve(window.turnstile):G||(typeof document>"u"||!document.head?Promise.resolve(null):(G=new Promise(a=>{const e=document.createElement("script");e.src=dt,e.async=!0,e.defer=!0,e.onload=()=>a(window.turnstile||null),e.onerror=()=>{G=null,a(null)},document.head.appendChild(e)}),G))}async function Fe(){return we||(we=b.security().then(a=>(j={turnstileSiteKey:(a?.turnstileSiteKey?String(a.turnstileSiteKey).trim():null)||null},j.turnstileSiteKey&&Oe(),j)).catch(()=>(j={turnstileSiteKey:null},j))),we}function J(a){const e=a?.querySelector?.("[data-turnstile-slot]");if(e&&(e._turnstileToken="",e._turnstileNeedsReset=!1,e._turnstileWidgetId!=null&&window.turnstile?.reset))try{window.turnstile.reset(e._turnstileWidgetId)}catch{}}async function xe(a,{visible:e=!1}={}){const i=await Fe();if(!i.turnstileSiteKey)return null;const t=a?.querySelector?.("[data-turnstile-slot]");if(!t)return null;t.hidden=!1;const s=await Oe();if(!s||a?.querySelector?.("[data-turnstile-slot]")!==t)return null;if(t._turnstileWidgetId==null)try{t._turnstileNeedsReset=!1,t._turnstileWidgetId=s.render(t,{sitekey:i.turnstileSiteKey,execution:"render",appearance:e?"always":"interaction-only",callback:n=>{t._turnstileToken=n||"",t._turnstileNeedsReset=!1,t._turnstileResolve?.(t._turnstileToken),t._turnstileResolve=null},"error-callback":()=>{t._turnstileToken="",t._turnstileNeedsReset=!0,t._turnstileResolve?.(null),t._turnstileResolve=null},"expired-callback":()=>{t._turnstileToken="",t._turnstileNeedsReset=!0}})}catch{return null}return{slot:t,turnstile:s}}async function re(a,{visible:e=!1}={}){const i=await xe(a,{visible:e});if(!i)return null;const{slot:t,turnstile:s}=i;return t.hidden=!1,t._turnstileToken?t._turnstileToken:new Promise(n=>{let o=!1;const l=u=>{o||(o=!0,clearTimeout(d),t._turnstileResolve===l&&(t._turnstileResolve=null),n(u||null))},d=setTimeout(()=>l(null),ct);if(t._turnstileResolve=l,t._turnstileNeedsReset&&t._turnstileWidgetId!=null&&s.reset){t._turnstileNeedsReset=!1;try{s.reset(t._turnstileWidgetId)}catch{l(null)}}})}export function getAuthViewFromPath(a=typeof window<"u"?window?.location?.pathname:""){const e=String(a||"").replace(/\/+$/,"")||"/";for(const[i,t]of Object.entries(O))if(e===t)return i;return"login"}export function getAuthRouteFromPath(a=typeof window<"u"?window?.location?.pathname:""){const e=String(a||"").replace(/\/+$/,"")||"/";if(e==="/")return"landing";for(const[i,t]of Object.entries(O))if(e===t)return i;return"landing"}export function isAuthPath(a=typeof window<"u"?window?.location?.pathname:""){const e=String(a||"").replace(/\/+$/,"")||"/";return ut.has(e)}export function initAuthHistory(){Be||typeof window>"u"||typeof window.addEventListener!="function"||(Be=!0,window.addEventListener("popstate",()=>{if(!m.user){const a=window?.location?.pathname,e=getAuthViewFromPath(a),i=getAuthRouteFromPath(a);renderAuthGate(e,{historyMode:"none",route:i})}}))}export function configureAuthCallbacks({onAuthSuccess:a,onOpenLibrary:e,onSwitchProfile:i,onManageProfiles:t}={}){A=a||null,he=e||null,be=i||null,ye=t||null}function vt(a){if(!a||!a.includes("@"))return a||"";const[e,i]=a.split("@");return`${e.slice(0,Math.min(2,e.length))}***@${i}`}function Te(a){const e=a.length>=8,i=/[A-Za-z]/.test(a),t=/\d/.test(a),s=(e?1:0)+(i?1:0)+(t?1:0)+(a.length>=12?1:0);let n="weak",o="Fraca";return s>=4?(n="strong",o="Forte"):(s>=3||e&&i&&t)&&(n="medium",o="M\xE9dia"),{hasLen:e,hasLetter:i,hasNum:t,level:n,label:o}}function Pe(a,e=!1){if(!m.oauthProviders.includes("google"))return"";const i=`
    <a class="btn btn-google" href="/api/auth/oauth/google">
      <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
        <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/>
        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/>
        <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/>
        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/>
      </svg>
      <span>${f(a)}</span>
    </a>
  `,t='<div class="auth-divider">ou</div>';return e?`${i}${t}`:`${t}${i}`}export function renderHeaderAuth(){const a=r("user-menu"),e=r("tab-library"),i=r("btn-header-login"),t=r("notif-wrap"),s=m.user,n=m.activeProfile;if(!s){a&&(a.hidden=!0),e&&(e.hidden=!0),t&&(t.hidden=!0),i&&(i.hidden=!1);const me=r("btn-admin-reports");me&&(me.hidden=!0);const B=r("user-vip-tag");B&&(B.hidden=!0);const S=r("dd-vip-badge");S&&(S.hidden=!0),ke=null;return}i&&(i.hidden=!0),t&&(t.hidden=!1),a&&(a.hidden=!1),e&&(e.hidden=!1),Lt(s);const o=!!s.isVip,l=r("user-vip-tag");l&&(l.hidden=!o);const d=r("dd-vip-badge");d&&(d.hidden=!o);const u=r("support-vip-note");u&&(u.innerHTML=o?"Seu status <strong>VIP est\xE1 ativo</strong> nesta conta!":"J\xE1 apoiou? Vincule seu Discord em <strong>Minha Conta</strong> para ativar seu VIP no site automaticamente.");const c=n?n.name:(s.name||s.email||"Conta").split(" ")[0],v=n?n.avatarId:"avatar-1",k=n&&n.avatarUrl||null,T=r("user-avatar");T&&(T.innerHTML=se(v,"avatar-sm",k));const L=r("user-short-name");L&&(L.textContent=c);const _=r("btn-user-menu");_&&_.setAttribute("aria-label",`Menu do perfil (${c})`);const C=r("user-kids-tag");C&&(C.hidden=!(n&&n.isKids));const Q=r("dd-avatar");Q&&(Q.innerHTML=se(v,"avatar-md",k));const ee=r("dd-name");ee&&(ee.textContent=c);const te=r("dd-email");te&&(te.textContent=s.email||"");const R=!!(s.emailVerifiedAt||s.email_verified_at||s.emailVerified),D=r("dd-verify-badge");D&&(D.textContent=R?"Verificado":"Pendente",D.classList.toggle("ok",R));const ae=r("btn-dd-verify");ae&&(ae.hidden=R)}function $(a){const e=r("user-dropdown"),i=r("btn-user-menu");if(!e||!i)return;const t=typeof a=="boolean"?a:e.hidden;e.hidden=!t,i.setAttribute("aria-expanded",String(t))}const M='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',gt='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/></svg>';let q=null;function ht(a,e){q?.();const t=window.navigator?.standalone===!0?window.open(a.href,"_blank"):null;t&&(e.preventDefault(),t.opener=null);const s=Date.now()+6e5;let n,o=!1,l=1200;function d(){clearTimeout(n),window.removeEventListener("focus",c),window.removeEventListener("pageshow",c),document.removeEventListener("visibilitychange",c),q===d&&(q=null)}async function u(){if(o||q!==d)return;if(m.user||Date.now()>=s)return d();if(document.visibilityState==="hidden")return;o=!0;const v=await b.me().catch(()=>null);if(o=!1,q===d){if(m.user)return d();if(v?.user){d(),w(v.user,v.providers||m.oauthProviders),closeAuthPrompt(),t&&!t.closed&&t.close(),await A?.();return}l<=4800||t&&!t.closed?(n=setTimeout(u,l),l=Math.min(l*2,1e4)):d()}}function c(){clearTimeout(n),document.visibilityState!=="hidden"&&(l=1200,u())}q=d,window.addEventListener("focus",c),window.addEventListener("pageshow",c),document.addEventListener("visibilitychange",c),t&&(n=setTimeout(u,l))}function _e(a){if(typeof window>"u")return;const e=typeof window.__TAURI__?.core?.invoke=="function",i=window.navigator?.standalone===!0||window.matchMedia?.("(display-mode: standalone)").matches;!e&&!i||a.querySelectorAll?.('a[href*="/api/auth/oauth/google"]')?.forEach?.(t=>{t.addEventListener("click",async s=>{if(!e)return ht(t,s);if(s.preventDefault(),t.getAttribute?.("aria-disabled")==="true")return;const n=t.innerHTML;t.setAttribute?.("aria-disabled","true"),t.classList?.add?.("is-loading"),t.textContent="Abrindo navegador...";try{const o=await window.__TAURI__.core.invoke("start_google_oauth");if(o?.error){h(a,o.error,"error");return}if(o?.code){const l=await fetch("/api/auth/oauth/desktop-exchange",{method:"POST",headers:{"Content-Type":"application/json"},credentials:"same-origin",body:JSON.stringify({code:o.code})}),d=await l.json().catch(()=>null);if(!l.ok){h(a,d?.message||"N\xE3o foi poss\xEDvel concluir o login com Google.","error");return}if(d?.user)w(d.user,d.providers||m.oauthProviders);else{const u=await b.me().catch(()=>null);u?.user&&w(u.user,u.providers||m.oauthProviders)}if(!m.user){h(a,"N\xE3o foi poss\xEDvel carregar os dados da sua conta.","error");return}closeAuthPrompt(),A?await A():window.location&&(window.location.href="/")}}catch(o){const l=typeof o=="string"?o:o?.message||"Erro ao autenticar com Google.";h(a,l,"error")}finally{t.innerHTML=n,t.removeAttribute?.("aria-disabled"),t.classList?.remove?.("is-loading")}})})}function Ce(a){a.querySelectorAll("[data-toggle-input]").forEach(e=>{e.addEventListener("click",()=>{const i=a.querySelector(`#${e.dataset.toggleInput}`);if(!i)return;const t=i.type==="password";i.type=t?"text":"password",e.innerHTML=t?gt:M,e.setAttribute("aria-label",t?"Ocultar senha":"Mostrar senha"),e.setAttribute("aria-pressed",String(t))})})}function Ne(a){(a.querySelectorAll?.("[data-caps-hint]")||[]).forEach(i=>{const t=i.dataset?.capsHint,s=t?a.querySelector(`#${t}`):null;if(!s)return;const n=o=>{const l=!!o?.getModifierState?.("CapsLock");i.hidden=!l};s.addEventListener("keydown",n),s.addEventListener("keyup",n),s.addEventListener("blur",()=>{i.hidden=!0})})}function g(a,e,i){const t=a.querySelector(`#${e}`),s=a.querySelector(`#${e}-error`);i?(s&&(s.textContent=i,s.hidden=!1),t&&(t.setAttribute?.("aria-invalid","true"),t.classList?.add?.("is-invalid"))):(s&&(s.textContent="",s.hidden=!0),t&&(t.removeAttribute?.("aria-invalid"),t.classList?.remove?.("is-invalid")))}function ne(a,e=[]){const i=a.querySelector("[data-auth-banner]");i&&(i.textContent="",i.hidden=!0),e.forEach(t=>g(a,t,""))}function oe(a,e=[]){e.forEach(i=>{const t=a.querySelector(`#${i}`);t&&t.addEventListener("input",()=>g(a,i,""))})}function le(a){return/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(a)}function Z(a,e,i={}){const t=String(e?.message||""),s=String(e?.code||"").toLowerCase(),n=t.toLowerCase();return i.email&&(s.includes("email")||n.includes("e-mail")||n.includes("email")||n.includes("descart")||n.includes("alias"))?(g(a,i.email,t),i.email):i.password&&(s.includes("password")||s.includes("credentials")||n.includes("senha")||n.includes("password"))?(g(a,i.password,t),i.password):i.name&&(s.includes("name")||n.includes("nome"))?(g(a,i.name,t),i.name):i.token&&(s.includes("token")||s.includes("otp")||n.includes("c\xF3digo")||n.includes("token"))?(g(a,i.token,t),i.token):null}function je(){return`
    <div class="pw-help pw-reqs" data-pw-help>
      <span class="pw-req" data-pw-req="len"><span class="pw-dot" aria-hidden="true"></span> M\xEDnimo de 8 caracteres</span>
      <span class="pw-req" data-pw-req="letter"><span class="pw-dot" aria-hidden="true"></span> Pelo menos 1 letra</span>
      <span class="pw-req" data-pw-req="num"><span class="pw-dot" aria-hidden="true"></span> Pelo menos 1 n\xFAmero</span>
    </div>
  `}function Ge(a,e){const i=a.querySelector(`#${e}`),t=a.querySelector("[data-pw-help]");if(!i||!t)return;const s=t.querySelector?.('[data-pw-req="len"]'),n=t.querySelector?.('[data-pw-req="letter"]'),o=t.querySelector?.('[data-pw-req="num"]');i.addEventListener("input",()=>{const l=Te(i.value);t.classList.toggle("ok",!!(l.hasLen&&l.hasLetter&&l.hasNum)),s?.classList?.toggle("ok",!!l.hasLen),n?.classList?.toggle("ok",!!l.hasLetter),o?.classList?.toggle("ok",!!l.hasNum)})}function Ke(a,e,i){const t=a.querySelector(`#${e}`),s=a.querySelector(`#${i}`);if(!t||!s)return;const n=()=>{if(s.value&&t.value!==s.value)g(a,i,"As senhas n\xE3o coincidem.");else{const o=a.querySelector(`[data-field-error="${i}"]`);o&&o.textContent==="As senhas n\xE3o coincidem."&&g(a,i,"")}};s.addEventListener("input",n),t.addEventListener("input",n)}function X(a,e="Ocorreu um erro. Tente novamente."){return a instanceof U?a.message||e:a instanceof TypeError||a?.name==="TypeError"||/failed to fetch|network|load failed|fetch failed/i.test(String(a?.message||""))?pt:a?.message||e}function x(a,e,i={}){const t=a.querySelector?.("[data-turnstile-slot]");if(t?._turnstileWidgetId!=null&&window.turnstile?.remove){try{window.turnstile.remove(t._turnstileWidgetId)}catch{}t._turnstileWidgetId=null}const s=a.id==="auth-gate-card",n=i.route||e;s&&(r("auth-gate")?.setAttribute?.("data-auth-route",n),ft(n));const o=i.historyMode??"push";if(s&&o!=="none"&&typeof window<"u"&&!(n==="landing"&&o==="replace")){const d=O[e]||O.login;o==="replace"?window.history?.replaceState?.({authView:e},"",d):o==="push"&&window.location?.pathname!==d&&window.history?.pushState?.({authView:e},"",d)}a.classList.remove("auth-view-enter"),a.offsetWidth,a.classList.add("auth-view-enter");const l=`
  <div class="auth-value" aria-label="Sua conta Gameplays Filmes">
    <p class="auth-value-title">Filmes, s\xE9ries e animes em um s\xF3 lugar.</p>
    <ul class="auth-value-list">
      <li>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
        Continue de onde parou em qualquer dispositivo
      </li>
      <li>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
        Perfis para toda a fam\xEDlia, incluindo Kids
      </li>
      <li>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
        Minha Lista e trailers sem sair da p\xE1gina
      </li>
    </ul>
  </div>
`;if(e==="login"){a.innerHTML=`
      <p class="auth-eyebrow">Sua conta</p>
      <h2 class="modal-title" id="auth-modal-title">Entrar no Gameplays Filmes</h2>
      ${l}
      <div class="banner-alert error" data-auth-banner hidden></div>
      ${Pe("Continuar com Google",!0)}
      <form class="form-stack" id="form-login" novalidate>
        <div class="form-field">
          <label for="login-email">E-mail</label>
          <input id="login-email" type="email" autocomplete="email" aria-describedby="login-email-error" required>
          <p class="field-error" id="login-email-error" data-field-error="login-email" hidden role="alert"></p>
        </div>
        <div class="form-field">
          <label for="login-pw">Senha</label>
          <div class="input-password-wrap">
            <input id="login-pw" type="password" autocomplete="current-password" aria-describedby="login-pw-error" required>
            <button type="button" class="btn-toggle-vis" data-toggle-input="login-pw" aria-label="Mostrar senha" aria-pressed="false">${M}</button>
          </div>
          <p class="caps-hint" id="login-pw-caps" data-caps-hint="login-pw" hidden role="status" aria-live="polite">Caps Lock ativado</p>
          <p class="field-error" id="login-pw-error" data-field-error="login-pw" hidden role="alert"></p>
        </div>
        <div class="auth-row-between">
          <label class="checkbox-label"><input type="checkbox" id="login-remember" checked> Manter conectado</label>
          <button type="button" class="link-inline" id="go-forgot">Esqueci minha senha</button>
        </div>
        <div class="turnstile-slot" data-turnstile-slot hidden></div>
        <button type="submit" class="btn btn-primary" id="btn-login-submit">Entrar</button>
      </form>
      <p class="auth-footer-switch">Ainda n\xE3o tem conta? <button type="button" class="link-inline auth-switch-cta" id="go-register" aria-label="Criar conta gratuita">Criar conta</button></p>
    `,a._loginNeedsTurnstile=!1,Fe(),Ce(a),Ne(a),_e(a),oe(a,["login-email","login-pw"]),a.querySelector("#go-forgot").addEventListener("click",()=>x(a,"forgot")),a.querySelector("#go-register").addEventListener("click",()=>x(a,"register")),a.querySelector("#form-login").addEventListener("submit",d=>bt(d,a));return}if(e==="register"){a.innerHTML=`
      <p class="auth-eyebrow">Primeira sess\xE3o</p>
      <h2 class="modal-title" id="auth-modal-title">Criar conta gr\xE1tis</h2>
      ${l}
      <div class="banner-alert error" data-auth-banner hidden></div>
      ${Pe("Cadastrar com Google",!0)}
      <form class="form-stack" id="form-register" novalidate>
        <div class="form-field">
          <label for="reg-name">Nome</label>
          <input id="reg-name" type="text" autocomplete="name" aria-describedby="reg-name-error" required>
          <p class="field-error" id="reg-name-error" data-field-error="reg-name" hidden role="alert"></p>
        </div>
        <div class="form-field">
          <label for="reg-email">E-mail</label>
          <input id="reg-email" type="email" autocomplete="email" aria-describedby="reg-email-error" required>
          <p class="field-error" id="reg-email-error" data-field-error="reg-email" hidden role="alert"></p>
        </div>
        <div class="form-field">
          <label for="reg-pw">Senha</label>
          <div class="input-password-wrap">
            <input id="reg-pw" type="password" minlength="8" autocomplete="new-password" aria-describedby="reg-pw-error" required>
            <button type="button" class="btn-toggle-vis" data-toggle-input="reg-pw" aria-label="Mostrar senha" aria-pressed="false">${M}</button>
          </div>
          <p class="caps-hint" id="reg-pw-caps" data-caps-hint="reg-pw" hidden role="status" aria-live="polite">Caps Lock ativado</p>
          ${je()}
          <p class="field-error" id="reg-pw-error" data-field-error="reg-pw" hidden role="alert"></p>
        </div>
        <div class="form-field">
          <label for="reg-pw2">Confirmar senha</label>
          <div class="input-password-wrap">
            <input id="reg-pw2" type="password" minlength="8" autocomplete="new-password" aria-describedby="reg-pw2-error" required>
            <button type="button" class="btn-toggle-vis" data-toggle-input="reg-pw2" aria-label="Mostrar senha" aria-pressed="false">${M}</button>
          </div>
          <p class="caps-hint" id="reg-pw2-caps" data-caps-hint="reg-pw2" hidden role="status" aria-live="polite">Caps Lock ativado</p>
          <p class="field-error" id="reg-pw2-error" data-field-error="reg-pw2" hidden role="alert"></p>
        </div>
        <div class="turnstile-slot" data-turnstile-slot hidden></div>
        <button type="submit" class="btn btn-primary" id="btn-reg-submit">Criar conta</button>
      </form>
      <p class="auth-footer-switch">J\xE1 tem conta? <button type="button" class="link-inline" id="go-login">Entrar</button></p>
    `,xe(a,{visible:!0}),Ce(a),Ne(a),_e(a),Ge(a,"reg-pw"),oe(a,["reg-name","reg-email","reg-pw","reg-pw2"]),Ke(a,"reg-pw","reg-pw2"),a.querySelector("#go-login").addEventListener("click",()=>x(a,"login")),a.querySelector("#form-register").addEventListener("submit",d=>yt(d,a));return}if(e==="verify"){const d=vt(i.email||m.user?.email||"");a.innerHTML=`
      <div class="verify-icon-wrap" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
        </svg>
      </div>
      <h2 class="modal-title" id="auth-modal-title">Verificar e-mail</h2>
      <p class="modal-desc">${d?`Enviamos uma confirma\xE7\xE3o para <b>${f(d)}</b>. Informe o c\xF3digo de verifica\xE7\xE3o abaixo.`:"Informe o c\xF3digo de verifica\xE7\xE3o recebido no seu e-mail."}</p>
      <div class="banner-alert error" data-auth-banner hidden></div>
      <form class="form-stack" id="form-verify" novalidate>
        <div class="form-field">
          <label for="verify-token">C\xF3digo de verifica\xE7\xE3o</label>
          <input id="verify-token" class="input-otp" type="text" value="${f(i.token||"")}" required placeholder="000000">
        </div>
        <button type="submit" class="btn btn-primary" id="btn-verify-submit">Confirmar c\xF3digo</button>
      </form>
      <div class="auth-row-between" style="margin-top:16px">
        <button type="button" class="link-inline" id="btn-resend-verify">Reenviar c\xF3digo</button>
        ${m.user?'<button type="button" class="link-inline" id="btn-logout-verify">Usar outro e-mail</button>':'<button type="button" class="link-inline" id="btn-use-other-email">Usar outro e-mail</button>'}
      </div>
    `,a.querySelector("#form-verify").addEventListener("submit",v=>wt(v,a)),a.querySelector("#btn-resend-verify").addEventListener("click",()=>kt(a));const u=a.querySelector("#btn-logout-verify");u&&u.addEventListener("click",async()=>{try{await b.logout()}catch{}w(null)});const c=a.querySelector("#btn-use-other-email");c&&c.addEventListener("click",async()=>{try{await b.logout()}catch{}w(null),x(a,"login")});return}if(e==="forgot"){a.innerHTML=`
      <h2 class="modal-title" id="auth-modal-title">Recuperar senha</h2>
      <p class="modal-desc">Informe seu e-mail para receber as instru\xE7\xF5es de redefini\xE7\xE3o.</p>
      <div class="banner-alert" data-auth-banner hidden></div>
      <form class="form-stack" id="form-forgot" novalidate>
        <div class="form-field">
          <label for="forgot-email">E-mail</label>
          <input id="forgot-email" type="email" autocomplete="email" aria-describedby="forgot-email-error" required>
          <p class="field-error" id="forgot-email-error" data-field-error="forgot-email" hidden role="alert"></p>
        </div>
        <div class="turnstile-slot" data-turnstile-slot hidden></div>
        <button type="submit" class="btn btn-primary" id="btn-forgot-submit">Enviar instru\xE7\xF5es</button>
      </form>
      <p class="auth-footer-switch">
        <button type="button" class="link-inline" id="go-reset-token">J\xE1 tenho um token</button> \xB7
        <button type="button" class="link-inline" id="go-login">Voltar para Entrar</button>
      </p>
    `,xe(a,{visible:!0}),oe(a,["forgot-email"]),a.querySelector("#go-login").addEventListener("click",()=>x(a,"login")),a.querySelector("#go-reset-token").addEventListener("click",()=>x(a,"reset")),a.querySelector("#form-forgot").addEventListener("submit",d=>St(d,a));return}e==="reset"&&(a.innerHTML=`
      <h2 class="modal-title" id="auth-modal-title">Redefinir senha</h2>
      <p class="modal-desc">Informe o c\xF3digo recebido e escolha uma nova senha segura.</p>
      <div class="banner-alert" data-auth-banner hidden></div>
      <form class="form-stack" id="form-reset" novalidate>
        <div class="form-field">
          <label for="reset-token">C\xF3digo de recupera\xE7\xE3o</label>
          <input id="reset-token" type="text" value="${f(i.token||"")}" aria-describedby="reset-token-error" required placeholder="C\xF3digo recebido por e-mail">
          <p class="field-error" id="reset-token-error" data-field-error="reset-token" hidden role="alert"></p>
        </div>
        <div class="form-field">
          <label for="reset-pw">Nova senha</label>
          <div class="input-password-wrap">
            <input id="reset-pw" type="password" minlength="8" autocomplete="new-password" aria-describedby="reset-pw-error" required>
            <button type="button" class="btn-toggle-vis" data-toggle-input="reset-pw" aria-label="Mostrar senha" aria-pressed="false">${M}</button>
          </div>
          <p class="caps-hint" id="reset-pw-caps" data-caps-hint="reset-pw" hidden role="status" aria-live="polite">Caps Lock ativado</p>
          ${je()}
          <p class="field-error" id="reset-pw-error" data-field-error="reset-pw" hidden role="alert"></p>
        </div>
        <div class="form-field">
          <label for="reset-pw2">Confirmar nova senha</label>
          <div class="input-password-wrap">
            <input id="reset-pw2" type="password" minlength="8" autocomplete="new-password" aria-describedby="reset-pw2-error" required>
            <button type="button" class="btn-toggle-vis" data-toggle-input="reset-pw2" aria-label="Mostrar senha" aria-pressed="false">${M}</button>
          </div>
          <p class="caps-hint" id="reset-pw2-caps" data-caps-hint="reset-pw2" hidden role="status" aria-live="polite">Caps Lock ativado</p>
          <p class="field-error" id="reset-pw2-error" data-field-error="reset-pw2" hidden role="alert"></p>
        </div>
        <button type="submit" class="btn btn-primary" id="btn-reset-submit">Salvar nova senha</button>
      </form>
      <p class="auth-footer-switch"><button type="button" class="link-inline" id="go-login">Ir para Entrar</button></p>
    `,Ce(a),Ne(a),Ge(a,"reset-pw"),oe(a,["reset-token","reset-pw","reset-pw2"]),Ke(a,"reset-pw","reset-pw2"),a.querySelector("#go-login").addEventListener("click",()=>x(a,"login")),a.querySelector("#form-reset").addEventListener("submit",d=>Et(d,a)))}export async function loadAuthShowcasePosters(){if(He||typeof fetch!="function")return;const a=r("auth-preview-posters");if(!(!a||!a.querySelectorAll)){He=!0;try{const e=await fetch("/tmdb/trending/all/week?language=pt-BR");if(!e?.ok)return;const i=await e.json(),t=(Array.isArray(i?.results)?i.results:[]).filter(n=>n?.poster_path).slice(0,6);if(!t.length)return;const s=[...a.querySelectorAll(".auth-preview-slot")];t.forEach((n,o)=>{const l=s[o];if(!l)return;const d=f(n.title||n.name||"");l.innerHTML=`<img src="https://image.tmdb.org/t/p/w342${f(n.poster_path)}" alt="${d}" loading="lazy">`})}catch{}}}export function renderAuthGate(a="login",e={}){const i=r("auth-gate-card");i&&(x(i,a,e),loadAuthShowcasePosters())}export function openAuthPrompt(a="login",{message:e="",route:i=null,historyMode:t="push"}={}){const s=r("auth-gate"),n=t==="replace"&&s&&!s.hidden&&s.getAttribute?.("data-auth-route")===(i||a);s&&(s.hidden=!1,s.classList?.add("is-modal"));const o=r("btn-close-auth-gate");if(o&&(o.hidden=!1),!n)renderAuthGate(a,{historyMode:t,route:i||a});else if(a==="login"||a==="register"){const l=r("auth-gate-card"),d=l?.querySelector(".btn-google");!d&&m.oauthProviders.includes("google")?(l?.querySelector("form")?.insertAdjacentHTML("beforebegin",Pe(a==="login"?"Continuar com Google":"Cadastrar com Google",!0)),l&&_e(l)):d&&!m.oauthProviders.includes("google")&&(d.remove(),l.querySelector(".auth-divider")?.remove())}if(e){const l=r("auth-gate-card");l&&h(l,e,"info")}}export function closeAuthPrompt(){q?.();const a=r("auth-gate");a&&(a.hidden=!0,a.classList?.remove("is-modal"));const e=r("btn-close-auth-gate");e&&(e.hidden=!0),typeof window<"u"&&isAuthPath(window.location?.pathname)&&window.history?.replaceState?.({},"","/")}export function openAuthModal(a="verify",e={}){if(!m.user){openAuthPrompt(a,e);return}const i=r("auth-modal-body");i&&(x(i,a,e),z(r("auth-modal")))}function h(a,e,i="error"){const t=a.querySelector("[data-auth-banner]");t&&(t.className=`banner-alert ${i}`,t.textContent=e,t.hidden=!1)}async function bt(a,e){a.preventDefault(),ne(e,["login-email","login-pw"]);const i=e.querySelector("#login-email").value.trim(),t=e.querySelector("#login-pw").value;let s=!1;if(i?le(i)||(g(e,"login-email","Informe um e-mail v\xE1lido."),s=!0):(g(e,"login-email","Informe seu e-mail."),s=!0),t||(g(e,"login-pw","Informe sua senha."),s=!0),s){h(e,"Preencha e-mail e senha.");return}const n=e.querySelector("#btn-login-submit");n.disabled=!0,n.textContent="Entrando\u2026";try{const o=e._loginNeedsTurnstile?await re(e,{visible:!0}):null,l=await b.login({email:i,password:t,...o?{turnstileToken:o}:{}});w(l.user),A&&await A()}catch(o){if(o instanceof U&&o.status===403&&o.code==="turnstile_required"){e._loginNeedsTurnstile=!0,J(e);const l=await re(e,{visible:!0});if(l)try{const d=await b.login({email:i,password:t,turnstileToken:l});w(d.user),A&&await A();return}catch(d){J(e),Z(e,d,{email:"login-email",password:"login-pw"}),h(e,d.message);return}h(e,o.message||"Confirme a verifica\xE7\xE3o de seguran\xE7a para continuar.")}else{e._loginNeedsTurnstile&&J(e);const l=o instanceof U&&o.status===401?"E-mail ou senha incorretos.":X(o,"N\xE3o foi poss\xEDvel entrar.");o instanceof U&&o.status===401?g(e,"login-pw",l):Z(e,o,{email:"login-email",password:"login-pw"}),h(e,l)}}finally{n.disabled=!1,n.textContent="Entrar"}}async function yt(a,e){a.preventDefault(),ne(e,["reg-name","reg-email","reg-pw","reg-pw2"]);const i=e.querySelector("#reg-name").value.trim(),t=e.querySelector("#reg-email").value.trim(),s=e.querySelector("#reg-pw").value,n=e.querySelector("#reg-pw2").value;let o=!1;i||(g(e,"reg-name","Informe seu nome."),o=!0),t?le(t)||(g(e,"reg-email","Informe um e-mail v\xE1lido."),o=!0):(g(e,"reg-email","Informe seu e-mail."),o=!0);const l=Te(s);if((!l.hasLen||!l.hasLetter||!l.hasNum)&&(g(e,"reg-pw","A senha deve ter no m\xEDnimo 8 caracteres, com letra e n\xFAmero."),o=!0),s!==n&&(g(e,"reg-pw2","As senhas n\xE3o coincidem."),o=!0),o){h(e,s!==n&&i&&le(t)&&l.hasLen&&l.hasLetter&&l.hasNum?"As senhas n\xE3o coincidem.":"Preencha nome, e-mail v\xE1lido e senha com no m\xEDnimo 8 caracteres, letra e n\xFAmero.");return}const d=e.querySelector("#btn-reg-submit");d.disabled=!0,d.textContent="Criando conta\u2026";try{const u=await re(e),c=await b.register({name:i,email:t,password:s,...u?{turnstileToken:u}:{}});w(c.user),p("Conta criada! Digite o c\xF3digo enviado para seu e-mail.","success")}catch(u){J(e),Z(e,u,{name:"reg-name",email:"reg-email",password:"reg-pw"}),h(e,X(u,"N\xE3o foi poss\xEDvel criar a conta."))}finally{d.disabled=!1,d.textContent="Criar conta"}}async function wt(a,e){a.preventDefault();const i=e.querySelector("#verify-token").value.trim();if(!i){h(e,"Informe o c\xF3digo ou token de verifica\xE7\xE3o.");return}const t=e.querySelector("#btn-verify-submit"),s=t.textContent;t.disabled=!0,t.textContent="Verificando\u2026";try{await b.verifyEmail(i),m.user&&(m.user.emailVerifiedAt=new Date().toISOString(),renderHeaderAuth()),p("E-mail verificado com sucesso!","success"),e.id==="auth-gate-card"?m.user&&A?await A():x(e,"login"):y(r("auth-modal"))}catch(n){h(e,X(n,"C\xF3digo inv\xE1lido ou expirado."))}finally{t.disabled=!1,t.textContent=s||"Confirmar c\xF3digo"}}async function kt(a){if(F>0)return;const e=a.querySelector("#btn-resend-verify");try{await b.resendVerification(),p("Novo e-mail de verifica\xE7\xE3o enviado.","info"),F=60,e.disabled=!0,clearInterval(ge),ge=setInterval(()=>{F-=1,F<=0?(clearInterval(ge),e.disabled=!1,e.textContent="Reenviar c\xF3digo"):e.textContent=`Reenviar em ${F}s`},1e3)}catch(i){h(a,i.message)}}async function St(a,e){a.preventDefault(),ne(e,["forgot-email"]);const i=e.querySelector("#forgot-email").value.trim();if(!i){g(e,"forgot-email","Informe seu e-mail."),h(e,"Informe seu e-mail.");return}if(!le(i)){g(e,"forgot-email","Informe um e-mail v\xE1lido."),h(e,"Informe um e-mail v\xE1lido.");return}const t=e.querySelector("#btn-forgot-submit"),s=t.textContent;t.disabled=!0,t.textContent="Enviando\u2026";try{const n=await re(e);await b.forgotPassword(i,n),h(e,"Se existir uma conta com este e-mail, enviaremos as instru\xE7\xF5es em instantes.","info")}catch(n){J(e),Z(e,n,{email:"forgot-email"}),h(e,X(n,"N\xE3o foi poss\xEDvel enviar as instru\xE7\xF5es."))}finally{t.disabled=!1,t.textContent=s||"Enviar instru\xE7\xF5es"}}async function Et(a,e){a.preventDefault(),ne(e,["reset-token","reset-pw","reset-pw2"]);const i=e.querySelector("#reset-token").value.trim(),t=e.querySelector("#reset-pw").value,s=e.querySelector("#reset-pw2").value;let n=!1;i||(g(e,"reset-token","Informe o c\xF3digo de recupera\xE7\xE3o."),n=!0);const o=Te(t);if((!o.hasLen||!o.hasLetter||!o.hasNum)&&(g(e,"reset-pw","A senha deve ter no m\xEDnimo 8 caracteres, com letra e n\xFAmero."),n=!0),t!==s&&(g(e,"reset-pw2","As senhas n\xE3o coincidem."),n=!0),n){h(e,t!==s&&i&&o.hasLen&&o.hasLetter&&o.hasNum?"As senhas n\xE3o coincidem.":"Token obrigat\xF3rio e senha com no m\xEDnimo 8 caracteres, letra e n\xFAmero.");return}const l=e.querySelector("#btn-reset-submit"),d=l.textContent;l.disabled=!0,l.textContent="Salvando\u2026";try{await b.resetPassword({token:i,newPassword:t}),h(e,"Senha redefinida com sucesso! Voc\xEA j\xE1 pode entrar.","success")}catch(u){Z(e,u,{token:"reset-token",password:"reset-pw"});let c=X(u,"N\xE3o foi poss\xEDvel redefinir a senha.");u instanceof U&&/token|código|inválid|expirad/i.test(`${u.code||""} ${u.message||""}`)&&(c=`${c} Solicite um novo c\xF3digo em "Esqueci minha senha".`),h(e,c)}finally{l.disabled=!1,l.textContent=d||"Salvar nova senha"}}export function openAccountModal(a="profile"){if(!m.user){openAuthPrompt("login",{message:"Entre na sua conta gr\xE1tis para acessar Minha Conta."});return}We(a);const e=r("account-modal-body")?.querySelector("input:not([readonly]), button");z(r("account-modal"),document.activeElement,{initialFocus:e||null})}function We(a){document.querySelectorAll(".acc-tab").forEach(i=>{i.classList.toggle("on",i.dataset.accView===a)});const e=r("account-modal-body");e&&(e.scrollTop=0),Y(a)}const Je="nzs_ui_prefs",qe=[{id:"red",label:"Vermelho NZ",hex:"#ff4058",muted:"rgba(255, 48, 75, 0.15)"},{id:"mint",label:"Menta",hex:"#60e7bf",muted:"rgba(96, 231, 191, 0.15)"},{id:"crimson",label:"Carmesim",hex:"#e51937",muted:"rgba(229, 25, 55, 0.15)"},{id:"blue",label:"Azul",hex:"#3b82f6",muted:"rgba(59, 130, 246, 0.15)"},{id:"purple",label:"Roxo",hex:"#8b5cf6",muted:"rgba(139, 92, 246, 0.15)"},{id:"emerald",label:"Esmeralda",hex:"#10b981",muted:"rgba(16, 185, 129, 0.15)"},{id:"amber",label:"\xC2mbar",hex:"#f59e0b",muted:"rgba(245, 158, 11, 0.15)"}];export function getUiPrefs(){const a={accentColor:"#ff4058",uiScale:"1",autoplayNext:!0,preferredAudio:"dubbed",discordPresence:!0,desktopPlayer:"builtin"};try{const e=typeof localStorage<"u"?localStorage.getItem(Je):null;return e?{...a,...JSON.parse(e)}:a}catch{return a}}export function applyUiPrefs(a=getUiPrefs()){const e=typeof document<"u"?document.documentElement?.style:null;if(!e||typeof e.setProperty!="function")return;const i=qe.find(s=>s.hex===a.accentColor)||qe[0];e.setProperty("--brand-crimson",i.hex),e.setProperty("--brand-accent",i.hex),e.setProperty("--brand-accent-muted",i.muted),e.setProperty("--accent-highlight",i.hex);const t=Number(a.uiScale);Number.isFinite(t)&&t>.8&&t<1.3&&t!==1?e.fontSize=`${Math.round(16*t*100)/100}px`:e.fontSize=""}export function saveUiPrefs(a){const e={...getUiPrefs(),...a};try{typeof localStorage<"u"&&localStorage.setItem(Je,JSON.stringify(e))}catch{}return applyUiPrefs(e),e}async function Y(a){const e=r("account-modal-body"),i=m.user;if(!(!i||!e)){if(a==="profile"){const t=!!(i.emailVerifiedAt||i.email_verified_at||i.emailVerified),s=i.discordId?`
        <div class="discord-link-card">
          <div class="discord-link-head">
            <div class="discord-link-title">
              <span>Discord vinculado: <strong>@${f(i.discordUsername||i.discordId)}</strong></span>
            </div>
            <div>
              ${i.isVip?'<span class="vip-mini-tag">VIP</span> <span class="discord-link-desc">Apoiador VIP ativo</span>':'<span class="discord-link-desc">Sem cargo VIP no servidor</span>'}
            </div>
          </div>
          <div class="admin-report-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-discord-sync">Sincronizar VIP</button>
            <button type="button" class="btn btn-danger-ghost btn-sm" id="btn-discord-unlink">Desvincular</button>
          </div>
        </div>
      `:`
        <div class="discord-link-card">
          <div class="discord-link-head">
            <div class="discord-link-title">Discord &amp; VIP</div>
            <a href="/api/auth/discord/link" class="discord-btn" id="btn-discord-link">Vincular Discord</a>
          </div>
          <p class="discord-link-desc">Vincule sua conta do Discord para sincronizar automaticamente seu cargo VIP do servidor.</p>
        </div>
      `,n=m.activeProfile,o=n?`
        <h3 class="acc-section-title">Perfil ativo</h3>
        <form class="form-stack" id="form-active-profile">
          <div class="dropdown-profile-row" style="margin-bottom:8px">
            <span class="avatar avatar-md-wrap" aria-hidden="true">${se(n.avatarId||"avatar-1","avatar-md",n.avatarUrl||null)}</span>
            <div class="dropdown-profile-meta">
              <div class="dropdown-name">${f(n.name||"Perfil")}</div>
              <div class="dropdown-email">${n.isKids?"Perfil Kids ativo":"Perfil padr\xE3o"}</div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-edit-active-profile" style="margin-left:auto">Alterar foto / avatar</button>
          </div>
          <div class="form-field">
            <label for="acc-profile-name">Nome do perfil</label>
            <input id="acc-profile-name" type="text" maxlength="40" value="${f(n.name||"")}" required>
          </div>
          <div><button type="submit" class="btn btn-primary btn-sm">Salvar perfil</button></div>
        </form>
        <div class="acc-divider"></div>
      `:"";e.innerHTML=`
      <div class="banner-alert" id="acc-banner" hidden></div>
      ${o}
      <h3 class="acc-section-title">Conta</h3>
      <form class="form-stack" id="form-profile">
        <div class="form-field">
          <label for="acc-name">Nome da conta</label>
          <input id="acc-name" type="text" value="${f(i.name||"")}" required>
        </div>
        <div class="form-field">
          <label for="acc-email">E-mail <span class="badge-verify ${t?"ok":""}">${t?"Verificado":"Pendente"}</span></label>
          <input id="acc-email" type="email" value="${f(i.email||"")}" readonly>
        </div>
        <div><button type="submit" class="btn btn-primary btn-sm">Salvar altera\xE7\xF5es</button></div>
      </form>
      <div class="acc-divider"></div>
      <h3 class="acc-section-title">Discord &amp; Apoiador VIP</h3>
      ${s}
      <div class="acc-divider"></div>
      <h3 class="acc-section-title">Seguran\xE7a (Senha)</h3>
      <form class="form-stack" id="form-password">
        <div class="form-field">
          <label for="acc-cur-pw">Senha atual (deixe vazio se entrou via login social)</label>
          <input id="acc-cur-pw" type="password" autocomplete="current-password">
        </div>
        <div class="form-field">
          <label for="acc-new-pw">Nova senha</label>
          <input id="acc-new-pw" type="password" autocomplete="new-password" required placeholder="M\xEDnimo 8 caracteres">
        </div>
        <div><button type="submit" class="btn btn-secondary btn-sm">Atualizar senha</button></div>
      </form>
    `,e.querySelector("#btn-discord-sync")?.addEventListener("click",async l=>{const d=l.currentTarget;d.disabled=!0;try{const u=await b.syncDiscordVip(),c=u?.user?u.user:{...m.user,isVip:!!u?.isVip};w(c),u?.synced===!1?p("N\xE3o foi poss\xEDvel consultar o Discord agora. Tente novamente.","error"):p(c.isVip?"VIP sincronizado com sucesso!":"Sincronizado: sem cargo VIP no servidor.","info"),Y("profile")}catch(u){p(u.message||"Erro ao sincronizar VIP.","error"),d.disabled=!1}}),e.querySelector("#btn-discord-unlink")?.addEventListener("click",async l=>{const d=l.currentTarget;d.disabled=!0;try{const u=await b.unlinkDiscord(),c=u?.user?u.user:{...m.user,discordId:null,discordUsername:null,isVip:!!u?.isVip};w(c),p("Discord desvinculado.","info"),Y("profile")}catch(u){p(u.message||"Erro ao desvincular Discord.","error"),d.disabled=!1}}),e.querySelector("#btn-edit-active-profile")?.addEventListener("click",()=>{if(!m.activeProfile)return;const l=m.activeProfile;y(r("account-modal")),ot(l)}),e.querySelector("#form-active-profile")?.addEventListener("submit",async l=>{l.preventDefault();const d=m.activeProfile,u=r("acc-profile-name")?.value.trim();if(!(!d||!u))try{const v=(await nt.update(d.id,{name:u}))?.profile||{...d,name:u};m.activeProfile=v,Array.isArray(m.profiles)&&(m.profiles=m.profiles.map(k=>k.id===v.id?v:k)),lt("profile"),p("Perfil atualizado.","success"),Y("profile")}catch(c){p(c.message||"Erro ao atualizar perfil.","error")}}),e.querySelector("#form-profile").addEventListener("submit",async l=>{l.preventDefault();const d=r("acc-name").value.trim();if(d)try{const u=await H.updateProfile({name:d});w(u.user),p("Dados da conta atualizados.","success")}catch(u){p(u.message,"error")}}),e.querySelector("#form-password").addEventListener("submit",async l=>{l.preventDefault();const d=r("acc-cur-pw").value||void 0,u=r("acc-new-pw").value;if(u.length<8){p("Nova senha deve ter pelo menos 8 caracteres.","error");return}try{await H.updatePassword({currentPassword:d,newPassword:u}),r("acc-cur-pw").value="",r("acc-new-pw").value="",p("Senha atualizada com sucesso.","success")}catch(c){p(c.message,"error")}});return}if(a==="sessions"){e.innerHTML=`
      <div class="auth-row-between" style="margin-bottom:16px">
        <h3 class="acc-section-title" style="margin:0">Sess\xF5es Ativas</h3>
        <button type="button" class="btn btn-danger-ghost btn-sm" id="btn-logout-all">Sair de todos os dispositivos</button>
      </div>
      <div class="session-list" id="session-list"><p class="modal-desc">Carregando sess\xF5es\u2026</p></div>
    `;const t=async()=>{const s=r("session-list");try{const o=(await H.getSessions()).sessions||[];if(!o.length){s.innerHTML='<p class="modal-desc">Nenhuma sess\xE3o encontrada.</p>';return}s.innerHTML=o.map(l=>{const d=!!(l.isCurrent??l.is_current),u=l.userAgent||l.user_agent||"Navegador desconhecido",c=l.ipPrefix||l.ip_prefix||"",v=l.lastSeenAt||l.last_seen_at,k=v?new Date(v).toLocaleString("pt-BR"):"Agora";return`
              <div class="session-item">
                <div>
                  <div class="session-info-title">
                    <span>${f(u)}</span>
                    ${d?'<span class="badge-current">Sess\xE3o atual</span>':""}
                  </div>
                  <div class="session-info-meta">${c?`${f(c)} \xB7 `:""}\xDAltima atividade: ${f(k)}</div>
                </div>
                ${d?"":`<button type="button" class="btn btn-ghost btn-sm" data-revoke-session="${f(l.id)}">Encerrar</button>`}
              </div>
            `}).join("")}catch(n){s.innerHTML=`<p class="field-error">${f(n.message)}</p>`}};e.querySelector("#btn-logout-all").addEventListener("click",async()=>{try{await b.logoutAll(),p("Todas as sess\xF5es foram encerradas.","success"),w(null),y(r("account-modal"))}catch(s){p(s.message,"error")}}),e.querySelector("#session-list").addEventListener("click",async s=>{const n=s.target.closest("[data-revoke-session]");if(n)try{await H.revokeSession(n.dataset.revokeSession),p("Sess\xE3o encerrada.","info"),t()}catch(o){p(o.message,"error")}}),t();return}if(a==="personalization"){const t=getUiPrefs(),s=typeof window<"u"&&!!window.__TAURI__?.core?.invoke,n=[{value:"0.94",label:"Compacta (0.94x)"},{value:"1",label:"Padr\xE3o (1x)"},{value:"1.06",label:"Confort\xE1vel (1.06x)"}];e.innerHTML=`
      <h3 class="acc-section-title">Personaliza\xE7\xE3o</h3>
      <div class="pref-stack">
        <div class="pref-group">
          <h4 class="pref-group-title">Cor de destaque</h4>
          <p class="pref-group-desc">Aplique sua cor favorita aos detalhes e destaques da interface.</p>
          <div class="pref-swatches" role="group" aria-label="Cor de destaque">
            ${qe.map(o=>`<button type="button" class="pref-swatch ${t.accentColor===o.hex?"is-active":""}" data-pref-accent="${o.hex}"><span class="pref-swatch-dot" style="background:${o.hex}"></span><span>${o.label}</span></button>`).join("")}
          </div>
        </div>

        <div class="pref-group">
          <h4 class="pref-group-title">Escala da interface</h4>
          <p class="pref-group-desc">Ajuste o tamanho geral dos textos e controles.</p>
          <div class="pref-scale-group" role="group" aria-label="Escala da interface">
            ${n.map(o=>`<button type="button" class="pref-scale-btn ${String(t.uiScale)===o.value?"is-active":""}" data-pref-scale="${o.value}">${o.label}</button>`).join("")}
          </div>
        </div>

        <div class="pref-group">
          <h4 class="pref-group-title">Reprodu\xE7\xE3o</h4>
          <label class="pref-toggle-row" for="pref-autoplay-next">
            <span>Pr\xF3ximo epis\xF3dio autom\xE1tico</span>
            <input type="checkbox" id="pref-autoplay-next" ${t.autoplayNext!==!1?"checked":""}>
          </label>
          <div class="form-field" style="margin-top:6px">
            <label for="pref-audio-lang">\xC1udio preferido</label>
            <select id="pref-audio-lang" class="filter-select">
              <option value="dubbed" ${t.preferredAudio!=="original"?"selected":""}>Dublado PT-BR</option>
              <option value="original" ${t.preferredAudio==="original"?"selected":""}>Original / Legendado</option>
            </select>
          </div>
        </div>

        ${s?`
          <div class="pref-group">
            <h4 class="pref-group-title">Desktop</h4>
            <label class="pref-toggle-row" for="pref-discord-presence">
              <span>Discord Rich Presence</span>
              <input type="checkbox" id="pref-discord-presence" ${t.discordPresence!==!1?"checked":""}>
            </label>
            <div class="form-field" style="margin-top:8px">
              <label for="pref-desktop-player">Player padr\xE3o no Desktop</label>
              <select id="pref-desktop-player" class="filter-select">
                <option value="builtin" ${t.desktopPlayer!=="mpv"?"selected":""}>Player integrado (Gameplays Filmes)</option>
                <option value="mpv" ${t.desktopPlayer==="mpv"?"selected":""}>MPV externo</option>
              </select>
            </div>
          </div>
        `:""}
      </div>
    `,e.querySelectorAll("[data-pref-accent]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.prefAccent;saveUiPrefs({accentColor:l}),e.querySelectorAll("[data-pref-accent]").forEach(d=>d.classList.toggle("is-active",d.dataset.prefAccent===l))})}),e.querySelectorAll("[data-pref-scale]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.prefScale;saveUiPrefs({uiScale:l}),e.querySelectorAll("[data-pref-scale]").forEach(d=>d.classList.toggle("is-active",d.dataset.prefScale===l))})}),e.querySelector("#pref-autoplay-next")?.addEventListener("change",o=>{saveUiPrefs({autoplayNext:!!o.target.checked})}),e.querySelector("#pref-audio-lang")?.addEventListener("change",o=>{saveUiPrefs({preferredAudio:o.target.value==="original"?"original":"dubbed"})}),e.querySelector("#pref-desktop-player")?.addEventListener("change",o=>{saveUiPrefs({desktopPlayer:o.target.value==="mpv"?"mpv":"builtin"})}),e.querySelector("#pref-discord-presence")?.addEventListener("change",o=>{const l=!!o.target.checked;saveUiPrefs({discordPresence:l});const d=window.__TAURI__?.core?.invoke;typeof d=="function"&&(l?d("set_discord_presence",{details:"Navegando no Gameplays Filmes",stateText:"Cat\xE1logo de filmes, s\xE9ries e animes",largeImage:null,elapsedSeconds:null,durationSeconds:null}).catch(()=>{}):d("clear_discord_presence").catch(()=>{}))});return}if(a==="danger"){e.innerHTML=`
      <div class="danger-zone">
        <h3 class="acc-section-title" style="color:var(--status-danger)">Excluir minha conta</h3>
        <p class="modal-desc">
          Esta a\xE7\xE3o \xE9 <b>permanente e irrevers\xEDvel</b>. Todos os perfis, favoritos, hist\xF3rico, listas e sess\xF5es ser\xE3o removidos definitivamente.
        </p>
        <form class="form-stack" id="form-delete-account">
          <div class="form-field">
            <label for="del-confirm-text">Digite <b>EXCLUIR</b> para confirmar</label>
            <input id="del-confirm-text" type="text" autocomplete="off" placeholder="EXCLUIR" required>
          </div>
          <div class="form-field">
            <label for="del-password">Sua senha (necess\xE1ria se sua conta usa senha)</label>
            <input id="del-password" type="password" autocomplete="current-password" placeholder="Senha atual">
          </div>
          <div>
            <button type="submit" class="btn btn-danger" id="btn-del-submit" disabled>Excluir permanentemente</button>
          </div>
        </form>
      </div>
    `;const t=e.querySelector("#del-confirm-text"),s=e.querySelector("#btn-del-submit");t.addEventListener("input",()=>{s.disabled=t.value.trim()!=="EXCLUIR"}),e.querySelector("#form-delete-account").addEventListener("submit",async n=>{if(n.preventDefault(),t.value.trim()==="EXCLUIR"){s.disabled=!0;try{await H.deleteAccount({confirmText:"EXCLUIR",password:r("del-password").value||void 0}),w(null),y(r("account-modal")),p("Conta exclu\xEDda permanentemente.","info")}catch(o){p(o.message,"error"),s.disabled=!1}}})}}}export function initAuthUi(){applyUiPrefs(getUiPrefs()),r("btn-close-auth").addEventListener("click",()=>y(r("auth-modal"))),r("btn-close-account").addEventListener("click",()=>y(r("account-modal"))),r("btn-header-login")?.addEventListener("click",()=>openAuthPrompt("login")),r("btn-close-auth-gate")?.addEventListener("click",()=>closeAuthPrompt()),r("auth-gate")?.addEventListener("click",e=>{const i=r("auth-gate");i&&i.classList?.contains("is-modal")&&!m.user&&(e.target.id==="auth-gate"||e.target.classList?.contains("auth-gate-inner"))&&closeAuthPrompt()}),r("auth-modal").addEventListener("click",e=>{e.target.id==="auth-modal"&&y(r("auth-modal"))}),r("account-modal").addEventListener("click",e=>{e.target.id==="account-modal"&&y(r("account-modal"))}),r("btn-user-menu").addEventListener("click",()=>$()),document.addEventListener("click",e=>{const i=r("user-menu");i&&!i.hidden&&!i.contains(e.target)&&$(!1);const t=r("notif-wrap"),s=r("notif-popover");s&&!s.hidden&&t&&!t.contains(e.target)&&de(!1)}),document.addEventListener("keydown",e=>{if(e.key==="Escape"){const i=r("notif-popover");i&&!i.hidden&&de(!1);const t=r("auth-gate");t&&!t.hidden&&t.classList?.contains("is-modal")&&!m.user&&closeAuthPrompt()}}),r("support-fab")?.addEventListener("click",()=>{const e=r("support-vip-note");e&&(e.innerHTML=m.user?.isVip?"Seu status <strong>VIP est\xE1 ativo</strong> nesta conta!":"J\xE1 apoiou? Vincule seu Discord para ativar seu VIP no site automaticamente.");const i=r("support-open-account");i&&(m.user?.isVip?i.hidden=!0:m.user?.discordId?(i.hidden=!1,i.textContent="Sincronizar VIP"):(i.hidden=!1,i.textContent="Vincular Discord"));const t=r("support-modal");t&&z(t)}),r("support-open-account")?.addEventListener("click",async()=>{if(!m.user){y(r("support-modal")),openAuthModal("login");return}if(!m.user.discordId){y(r("support-modal")),typeof window<"u"&&window.location?.assign&&window.location.assign("/api/auth/discord/link");return}const e=r("support-open-account");e&&(e.disabled=!0);try{const i=await b.syncDiscordVip(),t=i?.user?i.user:{...m.user,isVip:!!i?.isVip};w(t),i?.synced===!1?p("N\xE3o foi poss\xEDvel consultar o Discord agora. Tente novamente.","error"):p(t.isVip?"VIP sincronizado com sucesso!":"Sincronizado: sem cargo VIP no servidor.","info"),t.isVip&&y(r("support-modal"))}catch(i){p(i.message||"Erro ao sincronizar VIP.","error")}finally{e&&(e.disabled=!1)}}),r("support-modal-close")?.addEventListener("click",()=>y(r("support-modal"))),r("support-modal")?.addEventListener("click",e=>{e.target.id==="support-modal"&&y(r("support-modal"))}),r("btn-notif-bell")?.addEventListener("click",e=>{e.stopPropagation?.(),de()}),r("notif-mark-read")?.addEventListener("click",()=>{tt(),Ie(),de(!1)}),r("showcase-go-register")?.addEventListener("click",()=>{renderAuthGate("register",{historyMode:"push"}),r("auth-gate-card")?.querySelector?.("#reg-name, input")?.focus?.()}),r("showcase-go-login")?.addEventListener("click",()=>{renderAuthGate("login",{historyMode:"push"}),r("auth-gate-card")?.querySelector?.("#login-email, input")?.focus?.()});const a={terms:{title:"Termos de Uso",body:"<p>O Gameplays Filmes oferece acesso gratuito para organiza\xE7\xE3o de cat\xE1logo, perfis e reprodu\xE7\xE3o via fontes p\xFAblicas integradas. Use a plataforma de forma respons\xE1vel e respeite os limites de uso da sua conta.</p>"},privacy:{title:"Privacidade",body:"<p>Seus dados de conta (e-mail, perfis e hist\xF3rico) s\xE3o usados apenas para autenticar sua sess\xE3o e sincronizar seu progresso entre dispositivos. N\xE3o vendemos nem compartilhamos seus dados com terceiros.</p>"},help:{title:"Ajuda e Acesso",body:'<dl class="legal-faq"><dt>Esqueci a senha. E agora?</dt><dd>Escolha \u201CRecuperar senha\u201D e informe o e-mail da sua conta. Use o c\xF3digo recebido para definir outra senha.</dd><dt>O c\xF3digo n\xE3o chegou?</dt><dd>Confira o endere\xE7o informado e procure tamb\xE9m na pasta de spam.</dd><dt>Preciso de cart\xE3o?</dt><dd>N\xE3o. Criar uma conta \xE9 gr\xE1tis.</dd></dl>'}};document.querySelectorAll?.("[data-legal]")?.forEach?.(e=>{e.addEventListener("click",i=>{i.preventDefault();const t=a[e.dataset.legal]||a.help,s=r("legal-modal"),n=r("legal-modal-title"),o=r("legal-modal-body");n&&(n.textContent=t.title),o&&(o.innerHTML=t.body);const l=r("legal-recover");l&&(l.hidden=e.dataset.legal!=="help"),s&&z(s,e)})}),r("legal-modal-close")?.addEventListener("click",()=>y(r("legal-modal"))),r("legal-modal-action")?.addEventListener("click",()=>y(r("legal-modal"))),r("legal-recover")?.addEventListener("click",()=>{renderAuthGate("forgot",{historyMode:"push"}),y(r("legal-modal"),{returnFocus:r("forgot-email")})}),r("legal-modal")?.addEventListener("keydown",e=>{e.key==="Escape"&&(e.stopPropagation(),y(r("legal-modal")))}),r("legal-modal")?.addEventListener("click",e=>{e.target.id==="legal-modal"&&y(r("legal-modal"))}),initAuthHistory(),$e=Date.now(),V(),typeof window<"u"&&window.addEventListener?.("focus",()=>{V()}),typeof document<"u"&&document.addEventListener?.("visibilitychange",()=>{document.visibilityState==="visible"&&(m.user&&V(),_t())}),clearInterval(Ae),Ae=setInterval(()=>{m.user&&(typeof document>"u"||document.visibilityState==="visible")&&V()},3e4),Ae?.unref?.(),r("user-dropdown").addEventListener("click",async e=>{const i=e.target.closest("[data-account-tab]");if(i){$(!1),openAccountModal(i.dataset.accountTab);return}const t=e.target.closest("button");if(t){if(t.id==="btn-dd-verify")$(!1),openAuthModal("verify");else if(t.id==="btn-dd-switch-profile")$(!1),be&&be();else if(t.id==="btn-dd-manage-profiles")$(!1),ye&&ye();else if(t.id==="btn-dd-library")$(!1),he&&he();else if(t.id==="btn-admin-reports")$(!1),openAdminReportsModal("overview");else if(t.id==="btn-logout"){$(!1);try{await b.logout()}catch{}w(null)}else if(t.id==="btn-dd-logout-all"){$(!1);try{await b.logoutAll(),w(null),p("Voc\xEA saiu de todos os dispositivos.","info")}catch(s){p(s.message||"N\xE3o foi poss\xEDvel encerrar as sess\xF5es.","error")}}}}),document.querySelectorAll(".acc-tab").forEach(e=>{e.addEventListener("click",()=>We(e.dataset.accView))}),r("admin-reports-close")?.addEventListener("click",()=>y(r("admin-reports-modal"))),r("admin-reports-modal")?.addEventListener("click",e=>{e.target.id==="admin-reports-modal"&&y(r("admin-reports-modal"))}),r("admin-refresh-btn")?.addEventListener("click",async()=>{const e=r("admin-refresh-btn");if(!(!e||e.disabled)){e.disabled=!0,e.classList?.add("is-spinning");try{Se==="system"&&(K=null),await fe(Se)}finally{e.classList?.remove("is-spinning"),e.disabled=!1}}}),r("admin-go-reports")?.addEventListener("click",()=>{fe("reports")}),r("admin-overview-reports")?.addEventListener("click",async e=>{const i=e.target.closest?.("[data-admin-quick-resolve]");if(!i||i.disabled)return;const t=i.dataset.adminQuickResolve;if(t){i.disabled=!0;try{await N.adminSetStatus(t,"resolved"),p("Den\xFAncia marcada como resolvida.","success"),await Ve()}catch(s){p(s.message||"Erro ao resolver den\xFAncia.","error"),i.disabled=!1}}});for(const e of["admin-nav-overview","admin-nav-reports","admin-nav-users","admin-nav-system","admin-nav-notifications","admin-nav-ads"])r(e)?.addEventListener("click",i=>{const t=i.currentTarget.dataset?.adminSection||"overview";fe(t)});r("admin-ads-form")?.addEventListener("submit",async e=>{e.preventDefault();const i=r("admin-ads-save"),t=!!r("admin-ads-enabled")?.checked,s=r("admin-ads-vast-url")?.value?.trim()||"",n=Math.max(0,Math.min(30,Number(r("admin-ads-skip")?.value)||0)),o=!!r("admin-ads-fallback")?.checked;i&&(i.disabled=!0);try{await E.saveAds({enabled:t,vastUrl:s,skipAfterSeconds:n,fallbackVipCard:o}),p("Configura\xE7\xF5es de an\xFAncios salvas!","success")}catch(l){p(l.message||"Erro ao salvar configura\xE7\xF5es de an\xFAncios.","error")}finally{i&&(i.disabled=!1)}}),r("admin-notif-form")?.addEventListener("submit",async e=>{e.preventDefault();const i=r("admin-notif-title"),t=r("admin-notif-kind"),s=r("admin-notif-message"),n=r("admin-notif-send"),o=i?.value?.trim()||"",l=t?.value||"info",d=s?.value?.trim()||"";if(!(!o||!d)){n&&(n.disabled=!0);try{await E.sendNotification({title:o,kind:l,message:d}),p("Notifica\xE7\xE3o enviada para todos!","success"),i&&(i.value=""),s&&(s.value=""),t&&(t.value="info"),await Promise.all([Re(),V()])}catch(u){p(u.message||"Erro ao enviar notifica\xE7\xE3o.","error")}finally{n&&(n.disabled=!1)}}}),r("admin-notif-history")?.addEventListener("click",async e=>{const i=e.target.closest?.("[data-admin-delete-notif]");if(!i||i.disabled)return;const t=i.dataset.adminDeleteNotif;if(t){i.disabled=!0;try{await E.deleteNotification(t),p("Notifica\xE7\xE3o exclu\xEDda.","info"),await Promise.all([Re(),V()])}catch(s){p(s.message||"Erro ao excluir notifica\xE7\xE3o.","error"),i.disabled=!1}}});for(const e of["admin-filter-open","admin-filter-resolved","admin-filter-all"])r(e)?.addEventListener("click",i=>{const t=i.currentTarget.dataset?.status||"open";pe(t)});document.querySelectorAll?.("[data-user-filter]").forEach(e=>{e.addEventListener("click",()=>{Ee=e.dataset.userFilter||"all",document.querySelectorAll?.("[data-user-filter]").forEach(i=>{i.classList?.toggle("is-active",i===e)}),rt()})}),r("admin-reports-list")?.addEventListener("click",async e=>{const i=e.target.closest?.("[data-admin-delete-report]");if(i&&!i.disabled){const o=i.dataset.adminDeleteReport;if(!o||typeof confirm=="function"&&!confirm("Excluir esta den\xFAncia permanentemente?"))return;i.disabled=!0;try{await E.deleteReport(o),p("Den\xFAncia exclu\xEDda.","info"),await pe(I),I==="resolved"&&it()}catch(l){p(l.message||"Erro ao excluir den\xFAncia.","error"),i.disabled=!1}return}const t=e.target.closest?.("[data-admin-report-id]");if(!t||t.disabled)return;const s=t.dataset.adminReportId,n=t.dataset.nextStatus;if(!(!s||!n)){t.disabled=!0;try{await N.adminSetStatus(s,n),p(n==="resolved"?"Den\xFAncia marcada como resolvida.":"Den\xFAncia reaberta.","success"),await pe(I),I==="resolved"&&it()}catch(o){p(o.message||"Erro ao atualizar den\xFAncia.","error"),t.disabled=!1}}}),r("admin-user-search")?.addEventListener("input",e=>{const i=e.target.value||"";clearTimeout(ze),ze=setTimeout(()=>{ue(i.trim())},300)}),r("admin-users-list")?.addEventListener("click",async e=>{const i=e.target.closest?.("[data-admin-user-action]");if(i&&!i.disabled){const s=i.dataset.adminUserId,n=i.dataset.adminUserAction;if(!s||!n)return;i.disabled=!0;try{await E.userAction(s,n),p(n==="verify_email"?"E-mail verificado.":n==="grant_vip"?"VIP concedido ao usu\xE1rio.":n==="revoke_vip"?"VIP removido do usu\xE1rio.":n==="sync_discord_vip"?"VIP sincronizado com o Discord.":"Sess\xF5es do usu\xE1rio encerradas.","success"),await ue(r("admin-user-search")?.value?.trim()||"")}catch(o){p(o.message||"Erro na a\xE7\xE3o do usu\xE1rio.","error"),i.disabled=!1}return}const t=e.target.closest?.("[data-admin-delete-user]");if(t&&!t.disabled){const s=t.dataset.adminDeleteUser,n=t.dataset.adminDeleteEmail||"este usu\xE1rio";if(!s||typeof confirm=="function"&&!confirm(`Excluir permanentemente a conta de ${n}?`))return;t.disabled=!0;try{await E.deleteUser(s),p("Conta exclu\xEDda permanentemente.","info"),await ue(r("admin-user-search")?.value?.trim()||"")}catch(o){p(o.message||"Erro ao excluir usu\xE1rio.","error"),t.disabled=!1}}}),r("admin-btn-test-alert")?.addEventListener("click",async()=>{const e=r("admin-btn-test-alert"),i=r("admin-test-status");if(e){e.disabled=!0,i&&(i.textContent="Enviando alerta de teste\u2026",i.hidden=!1);try{const t=await E.testAlert(),n=[`E-mail: ${t?.emailSent?"enviado":"n\xE3o configurado/falhou"}`,`Discord: ${t?.discordSent?"enviado":"n\xE3o configurado/falhou"}`].join(" \xB7 ");i&&(i.textContent=n,i.hidden=!1),p("Teste de alerta conclu\xEDdo.","info")}catch(t){const s=t.message||"Falha ao enviar alerta de teste.";i&&(i.textContent=s,i.hidden=!1),p(s,"error")}finally{e.disabled=!1}}})}const Ze={broken_video:"V\xEDdeo n\xE3o carrega / tela preta",wrong_episode:"Epis\xF3dio ou filme errado",audio_sync:"\xC1udio ou legenda dessincronizado",buffering:"Travando muito",subtitle:"Legenda faltando ou errada",other:"Outro problema"};function Xe(){if(!(typeof location>"u"||typeof window>"u"))try{const a=new URLSearchParams(location.search);if(a.get("admin")==="reports"){a.delete("admin");const e=a.toString();window.history?.replaceState?.(null,"",window.location.pathname+(e?`?${e}`:""))}}catch{}}async function Lt(a){if(!a||!N?.adminStatus)return;const e=a.id||a.email||"user",i=r("btn-admin-reports");if(ke===e){W&&i&&!i.hidden&&(W=!1,Xe(),openAdminReportsModal("reports"));return}ke=e;try{const s=!!(await N.adminStatus())?.isAdmin;i&&(i.hidden=!s);const n=W||typeof location<"u"&&new URLSearchParams(location.search).get("admin")==="reports";s&&n&&(W=!1,Xe(),openAdminReportsModal("reports"))}catch{i&&(i.hidden=!0)}}function At(a){const e=[["admin-filter-open","open"],["admin-filter-resolved","resolved"],["admin-filter-all","all"]];for(const[i,t]of e){const s=r(i);if(!s)continue;const n=t===a;s.classList?.toggle("is-active",n),s.setAttribute?.("aria-selected",String(n))}}function $t(a){const e=r("admin-reports-list"),i=r("admin-reports-empty");if(e){if(!Array.isArray(a)||!a.length){e.innerHTML="",i&&(i.hidden=!1);return}i&&(i.hidden=!0),e.innerHTML=a.map(t=>{const s=t.title?f(t.title):`TMDB #${f(t.tmdbId||t.tmdb_id||"")}`,n=t.season&&t.episode?` <span class="admin-report-ep">T${f(t.season)}\xB7E${f(t.episode)}</span>`:"",o=Ze[t.reason]||t.reason||"Outro problema",l=t.status==="resolved"?"resolved":"open",d=l==="resolved"?"admin-badge--resolved":"admin-badge--open",u=l==="resolved"?"Resolvida":"Aberta",c=l==="resolved"?"open":"resolved",v=l==="resolved"?"Reabrir":"Marcar como resolvido",k=t.createdAt||t.created_at,T=k?new Date(k).toLocaleString("pt-BR"):"",L=t.sourceLabel||t.source_label||"",_=t.reporterEmail||t.reporter_email||"",C=t.details||"";return`
        <article class="admin-report-card">
          <div class="admin-report-head">
            <div class="admin-report-title">${s}${n}</div>
            <span class="admin-badge ${d}">${u}</span>
          </div>
          <div class="admin-report-meta">
            <span><strong>Motivo:</strong> ${f(o)}</span>
            ${L?`<span><strong>Fonte:</strong> ${f(L)}</span>`:""}
            ${_?`<span><strong>Usu\xE1rio:</strong> ${f(_)}</span>`:""}
            ${T?`<span><strong>Data:</strong> ${f(T)}</span>`:""}
          </div>
          ${C?`<p class="admin-report-details">${f(C)}</p>`:""}
          <div class="admin-report-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-admin-report-id="${f(t.id)}" data-next-status="${c}">${v}</button>
            <button type="button" class="btn btn-danger-ghost btn-sm" data-admin-delete-report="${f(t.id)}">Excluir</button>
          </div>
        </article>
      `}).join("")}}const Ye="nzseries_notif_seen_at",Qe={info:"Aviso",new:"Novidade",update:"Atualiza\xE7\xE3o",alert:"Alerta"};function et(){try{return typeof localStorage<"u"?localStorage.getItem(Ye):null}catch{return null}}function xt(a){try{typeof localStorage<"u"&&a&&localStorage.setItem(Ye,String(a))}catch{}}function Tt(a,e){const i=a?.createdAt||a?.created_at;return i?e?Date.parse(i)>Date.parse(e):!0:!1}function Pt(){const a=r("notif-dot");if(!a)return;const e=et(),i=Le||P[0]?.createdAt||P[0]?.created_at||null,t=!!(i&&(!e||Date.parse(i)>Date.parse(e)));a.hidden=!t}function tt(){const a=Le||P[0]?.createdAt||P[0]?.created_at||new Date().toISOString();xt(a);const e=r("notif-dot");e&&(e.hidden=!0)}function Ie(){const a=r("notif-list"),e=r("notif-empty");if(!a)return;if(!P.length){a.innerHTML="",e&&(e.hidden=!1);return}e&&(e.hidden=!0);const i=et();a.innerHTML=P.map(t=>{const s=["info","new","update","alert"].includes(t.kind)?t.kind:"info",n=Qe[s]||"Aviso",o=Tt(t,i),l=Me(t.createdAt||t.created_at);return`
        <article class="notif-item${o?" is-unread":""}">
          <div class="notif-item-head">
            <span class="notif-kind-pill is-${s}" data-kind="${s}">${f(n)}</span>
            <span class="notif-item-time">${f(l)}</span>
          </div>
          <div class="notif-item-title">${f(t.title||"")}</div>
          <div class="notif-item-msg">${f(t.message||"")}</div>
        </article>`}).join("")}function de(a){const e=r("notif-popover"),i=r("btn-notif-bell");if(!e)return;const t=typeof a=="boolean"?a:e.hidden;e.hidden=!t,i?.setAttribute("aria-expanded",String(t)),t&&(Ie(),tt())}async function _t(){if(!m.user?.discordId||!b?.me)return;const a=Date.now();if(!(a-$e<=mt)){$e=a;try{const e=!!m.user.isVip,t=(await b.me())?.user;if(!t)return;const s=!!t.isVip;if(s!==e||t.discordUsername!==m.user.discordUsername){w(t),renderHeaderAuth();const n=r("account-modal");n&&!n.hidden&&(document.querySelector?.(".acc-tab.on")?.dataset?.accView||"profile")==="profile"&&Y("profile"),!e&&s&&p("Apoiador VIP ativado!","success")}}catch{}}}async function V(){if(ve?.list)try{const a=await ve.list();P=Array.isArray(a?.notifications)?a.notifications:[],Le=a?.latestAt||P[0]?.createdAt||P[0]?.created_at||null,Pt();const e=r("notif-popover");e&&!e.hidden&&Ie()}catch{}}const at={overview:{title:"Vis\xE3o Geral",desc:"Vis\xE3o geral da plataforma e modera\xE7\xE3o"},reports:{title:"Den\xFAncias",desc:"Den\xFAncias de reprodu\xE7\xE3o e modera\xE7\xE3o"},users:{title:"Usu\xE1rios",desc:"Gerenciamento de contas e sess\xF5es"},system:{title:"Sistema",desc:"Status das integra\xE7\xF5es e alertas"},notifications:{title:"Notifica\xE7\xF5es",desc:"Envie avisos globais em tempo real para o sininho de todos os usu\xE1rios"},ads:{title:"An\xFAncios",desc:"Configure o pre-roll VAST no in\xEDcio de cada epis\xF3dio (VIPs s\xE3o isentos)"}};function ce(a){const e=r("admin-reports-badge");if(!e)return;const i=Math.max(0,Number(a)||0);e.textContent=String(i),e.hidden=i<=0}async function it(){if(E?.overview)try{const a=await E.overview();K=a,ce(a?.reports?.open??0)}catch{}}function Ct(a,e){const i=String(a||"").trim();if(i){const s=i.split(/\s+/).filter(Boolean);return s.length>=2?`${s[0][0]}${s[s.length-1][0]}`.toUpperCase():s[0].slice(0,2).toUpperCase()}const t=String(e||"").trim();return t?t.slice(0,2).toUpperCase():"U"}function Me(a){if(!a)return"Sem atividade";const e=new Date(a).getTime();if(Number.isNaN(e))return"Sem atividade";const i=Math.max(0,Date.now()-e),t=Math.floor(i/6e4);if(t<1)return"agora";if(t<60)return`h\xE1 ${t} min`;const s=Math.floor(t/60);return s<24?`h\xE1 ${s} h`:new Date(e).toLocaleDateString("pt-BR")}function Nt(a){const e=r("admin-overview-reports");if(!e)return;const i=Array.isArray(a)?a.slice(0,5):[];if(!i.length){e.innerHTML='<p class="modal-desc">Nenhuma den\xFAncia em aberto.</p>';return}e.innerHTML=i.map(t=>{const s=t.title?f(t.title):`TMDB #${f(t.tmdbId||t.tmdb_id||"")}`,n=t.season&&t.episode?` \xB7 T${f(t.season)}E${f(t.episode)}`:"",o=Ze[t.reason]||t.reason||"Outro problema";return`
        <div class="admin-top-item">
          <div class="admin-top-item-row">
            <span class="admin-top-item-title">${s}${n}</span>
            <button type="button" class="btn btn-secondary btn-sm" data-admin-quick-resolve="${f(t.id)}">Resolver</button>
          </div>
          <div class="admin-integration-desc">${f(o)}</div>
        </div>`}).join("")}function qt(a,e=null){const i=r("admin-kpi-grid"),t=r("admin-top-titles");if(ce(a?.reports?.open??0),i){const s=a?.users||{},n=a?.profiles||{},o=a?.sessions||{},l=a?.reports||{},d=a?.activity||{},u=[{label:"Usu\xE1rios",value:s.total??0,sub:`${s.verified??0} verificados \xB7 +${s.last7d??0} (7d)`},{label:"Perfis",value:n.total??0,sub:`${n.kids??0} Kids`},{label:"Sess\xF5es ativas",value:o.active??0,sub:"Tokens v\xE1lidos agora"},{label:"Den\xFAncias",value:l.open??0,sub:`${l.open??0} abertas \xB7 ${l.resolved??0} resolvidas`},{label:"Reprodu\xE7\xF5es",value:d.watches??0,sub:"Hist\xF3rico total"},{label:"Favoritos / Listas",value:`${d.favorites??0} / ${d.lists??0}`,sub:"Itens salvos e listas"}];if(a?.telemetry){const c=a.telemetry,v=c.sources||{},k=c.ads||{},T=Number(v.attempts??c.playbackAttempts??0),L=Number(v.started??c.sourceStarted??c.source_started??0),_=Number(v.recovered??c.sourceRecovered??0),C=Number(v.failures??Number(c.sourceError??c.source_playback_error??0)+Number(c.sourceResolveError??c.source_resolve_error??0)),Q=v.startRate!=null&&Number.isFinite(Number(v.startRate))?Math.round(Number(v.startRate)*(Number(v.startRate)<=1?100:1)):T>0?Math.round(L/T*100):L>0?100:0,ee=((Number(v.ttffMedianMs)||0)/1e3).toFixed(1),te=((Number(v.ttffP95Ms)||0)/1e3).toFixed(1),R=Number(k.completed??c.adCompleted??c.ad_completed??0)+Number(k.skipped??c.adSkipped??c.ad_skipped??0),D=Number(k.timeouts??c.adTimeout??c.ad_timeout??0),ae=Number(k.failures??Number(c.adVastError??c.ad_vast_error??0)+Number(c.adMediaError??c.ad_media_error??0)),B=(Array.isArray(c.byProvider)?c.byProvider:c.byProvider&&typeof c.byProvider=="object"?Object.entries(c.byProvider).map(([S,ie])=>({provider:S,...ie||{}})):[]).filter(S=>Number(S.failures??S.errors??0)>0).sort((S,ie)=>Number(ie.failures??ie.errors??0)-Number(S.failures??S.errors??0)).slice(0,2).map(S=>`${S.provider||"desconhecido"}: ${Number(S.failures??S.errors??0)}`).join(", ");u.push({label:"Player & In\xEDcio (24h)",value:`${Q}% (${L}/${T||L})`,sub:`${_} recupera\xE7\xF5es \xB7 ${C} falhas${B?` \xB7 ${B}`:""}`}),u.push({label:"TTFF & An\xFAncios (24h)",value:`${ee}s / ${te}s`,sub:`Mediana/p95 \xB7 ${R} ads ok \xB7 ${D} timeouts \xB7 ${ae} falhas`})}i.innerHTML=u.map(c=>`
        <div class="admin-kpi-card">
          <div class="admin-kpi-label">${f(c.label)}</div>
          <div class="admin-kpi-val">${f(c.value)}</div>
          <div class="admin-kpi-label">${f(c.sub)}</div>
        </div>`).join("")}if(t){const s=Array.isArray(a?.topTitles)?a.topTitles:[];if(!s.length)t.innerHTML='<p class="modal-desc">Nenhuma reprodu\xE7\xE3o registrada ainda.</p>';else{const n=Math.max(1,Number(s[0]?.views)||1);t.innerHTML=s.map((o,l)=>{const d=Number(o.views)||0,u=Math.max(4,Math.min(100,Math.round(d/n*100))),c=o.mediaType==="tv"?"S\xE9rie":"Filme";return`
          <div class="admin-top-item">
            <div class="admin-top-item-row">
              <span class="admin-top-item-title">#${l+1} \xB7 ${f(o.title||`TMDB #${o.tmdbId}`)} (${c})</span>
              <span class="admin-top-item-count">${f(d)} views</span>
            </div>
            <div class="admin-top-bar-track">
              <div class="admin-top-bar-fill" style="width: ${u}%"></div>
            </div>
          </div>`}).join("")}}e!==null&&Nt(e)}function st(a){const e=r("admin-integrations-grid");if(!e)return;const i=[{label:"TMDB",desc:"Cat\xE1logo, buscas e metadados",ok:!!a?.tmdb},{label:"Resend (E-mail)",desc:"Verifica\xE7\xE3o, recupera\xE7\xE3o e alertas",ok:!!a?.email},{label:"Discord Webhook",desc:"Notifica\xE7\xF5es de novas den\xFAncias",ok:!!a?.discord},{label:"Discord OAuth2",desc:"V\xEDnculo e sync VIP",ok:!!a?.discordOAuth},{label:"Google OAuth",desc:"Login social com conta Google",ok:!!a?.googleOAuth},{label:"Turnstile",desc:"Prote\xE7\xE3o anti-bot no login e cadastro",ok:!!a?.turnstile},{label:"HLS Worker",desc:"Proxy de streaming e legendas",ok:!!a?.hlsProxy}];e.innerHTML=i.map(t=>`
      <div class="admin-integration-card">
        <div class="admin-integration-left">
          <span class="${t.ok?"admin-dot-ok":"admin-dot-off"}" aria-hidden="true"></span>
          <div>
            <div class="admin-integration-name">${f(t.label)}</div>
            <div class="admin-integration-desc">${f(t.desc)}</div>
          </div>
        </div>
        <span class="admin-status-badge ${t.ok?"admin-badge--active":"admin-badge--inactive"}">${t.ok?"Ativo":"Inativo"}</span>
      </div>`).join("")}async function Ve(){const a=r("admin-kpi-grid");a&&(a.innerHTML='<p class="modal-desc">Carregando m\xE9tricas\u2026</p>');try{const[e,i]=await Promise.all([E.overview(),N?.adminList?N.adminList("open").catch(()=>({reports:[]})):Promise.resolve({reports:[]})]);K=e,qt(e,i?.reports||[]),st(e?.integrations||{})}catch(e){a&&(a.innerHTML=""),p(e.message||"Erro ao carregar vis\xE3o geral.","error")}}function rt(){const a=Ue.filter(e=>Ee==="verified"?!!e.emailVerified:Ee==="pending"?!e.emailVerified:!0);It(a)}function It(a){const e=r("admin-users-list"),i=r("admin-users-empty");if(!e)return;if(!Array.isArray(a)||!a.length){e.innerHTML="",i&&(i.hidden=!1);return}i&&(i.hidden=!0);const t=m.user?.id||"";e.innerHTML=a.map(s=>{const n=!!(t&&s.id===t),o=Me(s.lastSeenAt),l=Ct(s.name,s.email);return`
        <article class="admin-user-card">
          <div class="admin-user-main">
            <span class="admin-user-avatar" aria-hidden="true">${s.avatarId||s.avatarUrl?se(s.avatarId||"avatar-1","",s.avatarUrl||null):f(l)}</span>
            <div class="admin-user-info">
              <div class="admin-user-name">${f(s.name||"Sem nome")}</div>
              <div class="admin-user-email">${f(s.email)}</div>
              <div class="admin-report-meta">
                <span><strong>Perfis:</strong> ${f(s.profilesCount??0)}</span>
                <span><strong>Sess\xF5es:</strong> ${f(s.activeSessionsCount??0)}</span>
                <span><strong>\xDAltimo acesso:</strong> ${f(o)}</span>
                ${s.discordUsername?`<span><strong>Discord:</strong> @${f(s.discordUsername)}</span>`:""}
              </div>
            </div>
          </div>
          <div class="admin-user-meta">
            <div class="admin-user-badges">
              <span class="admin-badge ${s.emailVerified?"admin-badge--resolved":"admin-badge--open"}">${s.emailVerified?"Verificado":"Pendente"}</span>
              <span class="admin-badge">${s.hasPassword?"Senha":"Google"}</span>
              ${s.hasParentalPin?'<span class="admin-badge">PIN Kids</span>':""}
              ${s.isVip?'<span class="admin-badge admin-badge--vip">VIP</span>':""}
              ${s.isAdmin?'<span class="admin-badge admin-badge--admin">Admin</span>':""}
            </div>
            <div class="admin-report-actions">
              ${s.emailVerified?"":`<button type="button" class="btn btn-secondary btn-sm" data-admin-user-id="${f(s.id)}" data-admin-user-action="verify_email">Verificar e-mail</button>`}
              <button type="button" class="btn btn-secondary btn-sm" data-admin-user-id="${f(s.id)}" data-admin-user-action="${s.isVip?"revoke_vip":"grant_vip"}">${s.isVip?"Remover VIP":"Dar VIP"}</button>
              ${s.discordId?`<button type="button" class="btn btn-secondary btn-sm" data-admin-user-id="${f(s.id)}" data-admin-user-action="sync_discord_vip">Sync Discord</button>`:""}
              <button type="button" class="btn btn-secondary btn-sm" data-admin-user-id="${f(s.id)}" data-admin-user-action="revoke_sessions">Derrubar sess\xF5es</button>
              ${n?"":`<button type="button" class="btn btn-danger-ghost btn-sm" data-admin-delete-user="${f(s.id)}" data-admin-delete-email="${f(s.email)}">Excluir</button>`}
            </div>
          </div>
        </article>
      `}).join("")}async function ue(a=""){const e=r("admin-users-list"),i=r("admin-users-empty");i&&(i.hidden=!0),e&&(e.innerHTML='<p class="modal-desc">Carregando usu\xE1rios\u2026</p>');try{const t=await E.users(a);Ue=Array.isArray(t?.users)?t.users:[],rt()}catch(t){e&&(e.innerHTML=""),p(t.message||"Erro ao carregar usu\xE1rios.","error")}}async function Re(){const a=r("admin-notif-history"),e=r("admin-notif-empty");e&&(e.hidden=!0),a&&(a.innerHTML='<p class="modal-desc">Carregando hist\xF3rico\u2026</p>');try{const i=await ve.list(),t=Array.isArray(i?.notifications)?i.notifications:[];if(!a)return;if(!t.length){a.innerHTML="",e&&(e.hidden=!1);return}e&&(e.hidden=!0),a.innerHTML=t.map(s=>{const n=["info","new","update","alert"].includes(s.kind)?s.kind:"info",o=Qe[n]||"Aviso",l=Me(s.createdAt||s.created_at);return`
          <article class="admin-notif-history-card">
            <div class="notif-item-head">
              <span class="notif-kind-pill is-${n}" data-kind="${n}">${f(o)}</span>
              <span class="notif-item-time">${f(l)}</span>
            </div>
            <div class="notif-item-title">${f(s.title||"")}</div>
            <div class="notif-item-msg">${f(s.message||"")}</div>
            <div class="admin-report-actions">
              <button type="button" class="btn btn-danger-ghost btn-sm" data-admin-delete-notif="${f(s.id)}">Excluir</button>
            </div>
          </article>`}).join("")}catch(i){a&&(a.innerHTML=""),p(i.message||"Erro ao carregar hist\xF3rico de notifica\xE7\xF5es.","error")}}async function Mt(){try{const a=await E.getAds(),e=a?.ads||a||{},i=r("admin-ads-enabled"),t=r("admin-ads-vast-url"),s=r("admin-ads-skip"),n=r("admin-ads-fallback");i&&(i.checked=!!e?.enabled),t&&(t.value=e?.vastUrl||""),s&&(s.value=String(e?.skipAfterSeconds??5)),n&&(n.checked=!!e?.fallbackVipCard)}catch(a){p(a.message||"Erro ao carregar configura\xE7\xF5es de an\xFAncios.","error")}}async function fe(a="overview"){Se=a;const e=at[a]||at.overview,i=r("admin-reports-title"),t=r("admin-subhead-desc");i&&(i.textContent=e.title),t&&(t.textContent=e.desc);const s=["overview","reports","users","notifications","ads","system"];for(const n of s){const o=r(`admin-nav-${n}`),l=r(`admin-sec-${n}`),d=n===a;o&&(o.classList?.toggle("is-active",d),o.setAttribute?.("aria-selected",String(d))),l&&(l.hidden=!d)}a==="overview"?await Ve():a==="reports"?await pe(I||"open"):a==="users"?await ue(r("admin-user-search")?.value?.trim()||""):a==="system"?K?st(K.integrations||{}):await Ve():a==="notifications"?await Re():a==="ads"&&await Mt()}async function pe(a="open"){I=a,At(a);const e=r("admin-reports-list"),i=r("admin-reports-empty");i&&(i.hidden=!0),e&&(e.innerHTML='<p class="modal-desc">Carregando den\xFAncias\u2026</p>');try{const s=(await N.adminList(a))?.reports||[];a==="open"?ce(s.length):a==="all"&&ce(s.filter(n=>n.status!=="resolved").length),$t(s)}catch(t){e&&(e.innerHTML=""),p(t.message||"N\xE3o foi poss\xEDvel carregar as den\xFAncias.","error")}}export async function openAdminReportsModal(a="overview"){const e=r("admin-reports-modal");e&&(z(e),await fe(a))}export function checkUrlAuthParams(){const a=new URLSearchParams(location.search),e=a.get("verify_token"),i=a.get("reset_token"),t=a.get("auth_error")||a.get("oauth_error"),s=a.get("discord_linked"),n=a.get("discord_error");return a.get("admin")==="reports"&&(W=!0),(e||i||t||s||n)&&window.history.replaceState(null,"",window.location.pathname),s==="1"?p("Discord vinculado com sucesso!","success"):n&&p(n==="already_linked"?"Este Discord j\xE1 est\xE1 vinculado a outra conta.":"N\xE3o foi poss\xEDvel vincular o Discord.","error"),e?(m.user?openAuthModal("verify",{token:e}):renderAuthGate("verify",{token:e}),!0):i?(renderAuthGate("reset",{token:i}),!0):(t&&p("N\xE3o foi poss\xEDvel concluir o login com Google.","error"),!1)}
