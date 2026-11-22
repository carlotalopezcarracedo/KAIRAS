// Unifica el bloque técnico del <head> en todas las páginas HTML del sitio:
//   1. <meta charset> como primer elemento (debe estar en los primeros 1024 bytes).
//   2. Consent Mode v2 con valores por defecto denegados, ANTES de cualquier etiqueta de Google.
//      La CMP de Google solo actualiza el consentimiento de quien ve su mensaje (EEE, Reino Unido
//      y Suiza); fuera de esas regiones se mantienen estos valores por defecto.
//   3. Cola de la API de Google Privacy & messaging (googlefc.callbackQueue) y gestor de los
//      botones «Gestionar cookies» ([data-consent-manage]) que reabren el mensaje de consentimiento.
//   4. Cuenta de AdSense (meta) + código oficial de AdSense, async en el <head>. Ese mismo código
//      carga la CMP de Google y muestra el mensaje publicado en Privacidad y mensajes: no hace
//      falta ninguna otra etiqueta. Sin bloques de anuncio: no pinta nada ni mueve el diseño.
//   5. Google Tag Manager diferido (tras load en tiempo ocioso o primera interacción).
//
// Uso: node scripts/sync-head-tags.mjs          -> reescribe los archivos
//      node scripts/sync-head-tags.mjs --check  -> solo comprueba (sale con 1 si hay diferencias)
//
// Es idempotente: elimina las variantes antiguas de estos bloques (incluido CookieYes, retirado
// en noviembre de 2026) y vuelve a insertar el canónico.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CHECK = process.argv.includes('--check');
const EXCLUDED_DIRS = new Set(['.git', '.claude', '.codex', '.vercel', 'node_modules', 'dist', 'kairas-seo-architect']);

export const ADSENSE_CLIENT = 'ca-pub-6463295591692105';
const GTM_ID = 'GTM-NN5GPLSV';

export const HEAD_BLOCK = `<!-- kairas:head-tags:start (generado por scripts/sync-head-tags.mjs; no editar a mano) -->
    <meta charset="utf-8" />
    <script>
    // Consent Mode v2: todo denegado por defecto. La CMP de Google (Privacidad y mensajes de
    // AdSense) envía la actualización cuando la persona decide en su mensaje.
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
      wait_for_update: 500
    });
    gtag('set', 'ads_data_redaction', true);
    // API de Google Privacy & messaging: cola de llamadas segura antes de que cargue la CMP.
    window.googlefc = window.googlefc || {};
    window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
    // Botones «Gestionar cookies»: reabren el mensaje de consentimiento de Google
    // (googlefc.showRevocationMessage). Si la CMP no llega a cargar, se explica qué hacer.
    (function(w,d){
      var MSG='No se ha podido abrir el panel de privacidad. Si usas un bloqueador de anuncios o de scripts, desactívalo para kairas.es y vuelve a intentarlo, o borra las cookies de este sitio desde tu navegador.';
      var MSG_HIDDEN='El panel de privacidad no está disponible en este momento. Para retirar tu consentimiento, borra las cookies de kairas.es desde tu navegador o escríbenos a carlota.kairas@gmail.com.';
      function notice(btn,text){
        var id=btn.getAttribute('aria-describedby'),el=id&&d.getElementById(id);
        if(!el){
          el=d.createElement('p');el.id='consent-status-'+Math.random().toString(36).slice(2,8);
          el.setAttribute('role','status');
          el.style.cssText='margin:.5rem 0 0;font-size:.75rem;line-height:1.5;color:#C7B2FF;max-width:22rem';
          btn.insertAdjacentElement('afterend',el);btn.setAttribute('aria-describedby',el.id);
        }
        el.textContent=text;
      }
      d.addEventListener('click',function(e){
        var btn=e.target&&e.target.closest?e.target.closest('[data-consent-manage]'):null;
        if(!btn)return;
        e.preventDefault();
        var done=false;btn.setAttribute('aria-busy','true');
        var timer=setTimeout(function(){if(done)return;done=true;btn.removeAttribute('aria-busy');notice(btn,MSG);},5000);
        w.googlefc.callbackQueue.push(function(){
          if(done)return;done=true;clearTimeout(timer);btn.removeAttribute('aria-busy');
          try{w.googlefc.showRevocationMessage();}catch(err){notice(btn,MSG);return;}
          // Si Google no llega a mostrar el mensaje (displayStatus distinto de «visible»), explicarlo.
          setTimeout(function(){
            try{w.__tcfapi('ping',2.2,function(p){if(!p||p.displayStatus!=='visible')notice(btn,MSG_HIDDEN);});}catch(err){notice(btn,MSG_HIDDEN);}
          },3000);
        });
      });
    })(window,document);
    </script>
    <meta name="google-adsense-account" content="${ADSENSE_CLIENT}" />
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}" crossorigin="anonymous"></script>
    <script>
    // Google Tag Manager (GA4) en Consent Mode BÁSICO: solo se carga cuando la persona ha concedido
    // analytics_storage en la CMP de Google. Sin consentimiento no se envía ninguna petición de medición.
    // Además se difiere: tras load (en tiempo ocioso) o en la primera interacción.
    (function(w,d){
      var loaded=false,granted=false,ready=false;w.dataLayer=w.dataLayer||[];
      function loadGtm(){
        if(loaded||!granted||!ready)return;loaded=true;
        w.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
        var j=d.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';d.head.appendChild(j);
      }
      function grant(){granted=true;loadGtm();}
      function markReady(){ready=true;loadGtm();}
      // 1) API oficial de la CMP: valores de Consent Mode calculados por Google (1 = GRANTED).
      function checkCmp(){
        try{
          var v=w.googlefc.getGoogleConsentModeValues();
          var GRANTED=(w.googlefc.ConsentModePurposeStatusEnum||{}).GRANTED||1;
          if(v&&v.analyticsStoragePurposeConsentStatus===GRANTED)grant();
        }catch(e){}
      }
      w.googlefc.callbackQueue.push({'CONSENT_MODE_DATA_READY':checkCmp});
      // Volver a comprobar cuando la persona decide o cambia su decisión en el mensaje.
      w.googlefc.callbackQueue.push({'CONSENT_API_READY':function(){
        try{w.__tcfapi('addEventListener',2.2,function(tc,ok){
          if(ok&&tc&&(tc.eventStatus==='useractioncomplete'||tc.eventStatus==='tcloaded'))w.googlefc.callbackQueue.push({'CONSENT_MODE_DATA_READY':checkCmp});
        });}catch(e){}
      }});
      // 2) Respaldo: actualización de Consent Mode enviada a la capa de datos.
      function fromDataLayer(a){if(a&&a[0]==='consent'&&a[1]==='update'&&a[2]&&a[2].analytics_storage==='granted')grant();}
      for(var i=0;i<w.dataLayer.length;i++)fromDataLayer(w.dataLayer[i]);
      var push=w.dataLayer.push;
      w.dataLayer.push=function(){for(var k=0;k<arguments.length;k++)fromDataLayer(arguments[k]);return push.apply(w.dataLayer,arguments);};
      ['pointerdown','keydown','scroll','touchstart'].forEach(function(e){w.addEventListener(e,markReady,{once:true,passive:true});});
      w.addEventListener('load',function(){(w.requestIdleCallback||function(cb){setTimeout(cb,1500);})(markReady,{timeout:3000});});
    })(window,document);
    </script>
    <!-- kairas:head-tags:end -->`;

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory() && EXCLUDED_DIRS.has(entry.name)) return [];
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return walk(full);
    return entry.isFile() && entry.name === 'index.html' ? [full] : [];
  });
}

// Las redirecciones por meta refresh no son páginas reales: no llevan etiquetas.
export function isRedirectStub(html) {
  return /<meta\s+http-equiv=["']refresh["']/i.test(html);
}

export function applyHeadBlock(html) {
  let out = html
    // bloque canónico previo
    .replace(/[ \t]*<!-- kairas:head-tags:start[\s\S]*?kairas:head-tags:end -->\s*/g, '')
    // variantes antiguas
    .replace(/[ \t]*<script\b[^>]*id=["']cookieyes["'][^>]*><\/script>\s*/gi, '')
    .replace(/[ \t]*<meta\s+name=["']google-adsense-account["'][^>]*>\s*/gi, '')
    .replace(/[ \t]*<meta\s+charset=["']?[\w-]+["']?\s*\/?>\s*/gi, '')
    .replace(/[ \t]*<!-- Google Tag Manager \(diferido[\s\S]*?-->\s*/gi, '')
    .replace(/[ \t]*<!-- Terceros diferidos[\s\S]*?-->\s*/gi, '')
    .replace(/[ \t]*<!-- End Google Tag Manager -->\s*/gi, '')
    // GTM <noscript>: sin JavaScript no se puede pedir consentimiento, así que no se carga GTM.
    .replace(/[ \t]*<!-- Google Tag Manager \(noscript\) -->[ \t]*\r?\n?/gi, '')
    .replace(/[ \t]*<noscript>\s*<iframe[^>]*googletagmanager\.com\/ns\.html[\s\S]*?<\/noscript>[ \t]*\r?\n?/gi, '')
    .replace(/[ \t]*<!-- End Google Tag Manager \(noscript\) -->[ \t]*\r?\n?/gi, '')
    .replace(/[ \t]*<script>(?:(?!<\/script>)[\s\S])*?(?:GTM-NN5GPLSV|gtag\('consent'|adsbygoogle)(?:(?!<\/script>)[\s\S])*?<\/script>\s*/gi, '');
  // Quitar BOM para que <meta charset> sea realmente lo primero.
  out = out.replace(/^﻿/, '');
  // Respetar el fin de línea del archivo (el optimizador AEO deja CRLF) para que --check sea estable.
  const eol = /\r\n/.test(out) ? '\r\n' : '\n';
  const block = `<head>\n    ${HEAD_BLOCK}\n    `.replace(/\r?\n/g, eol);
  return out.replace(/<head>\s*/i, () => block);
}

if (process.argv[1]?.endsWith('sync-head-tags.mjs')) {
  const files = [...walk(ROOT), ...walk(path.join(ROOT, 'public'))].filter((f, i, a) => a.indexOf(f) === i);
  let changed = 0;
  let skipped = 0;
  for (const file of files) {
    const html = fs.readFileSync(file, 'utf8');
    if (isRedirectStub(html) || !/<head>/i.test(html)) {
      skipped += 1;
      continue;
    }
    const next = applyHeadBlock(html);
    if (next !== html) {
      changed += 1;
      if (CHECK) console.error(`Head tags out of sync: ${path.relative(ROOT, file)}`);
      else fs.writeFileSync(file, next);
    }
  }
  console.log(JSON.stringify({ pages: files.length - skipped, skipped, [CHECK ? 'outOfSync' : 'updated']: changed }));
  if (CHECK && changed > 0) process.exit(1);
}
