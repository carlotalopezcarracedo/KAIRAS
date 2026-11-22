# Auditoría de preparación para Google AdSense — kairas.es

- **Fecha:** 22 de noviembre de 2026
- **Alcance:** repositorio local (rama `main`, commit base `0deee9e`) y versión pública de https://kairas.es consultada el 22/11/2026.
- **Motivo:** solicitud rechazada en AdSense por **«Contenido de poco valor»**, con `ads.txt` **«No se encuentra»**.

> La aprobación depende exclusivamente de Google. Este informe documenta qué se ha corregido y qué queda pendiente; ninguna de estas medidas garantiza la aceptación.

**Leyenda de fuentes:** **[REPO]** comprobado en el código · **[PROD]** comprobado en producción · **[BUILD]** comprobado en el build local (`dist/`) · **[SUPUESTO]** no verificable desde aquí.

---

## Actualización 22/11/2026: CookieYes sustituido por la CMP de Google

Se retira CookieYes (su integración TCF es de pago) y se usa solo la CMP gratuita de Google, **Privacidad y mensajes** de AdSense. El mensaje para las normativas europeas ya está publicado en el panel para `kairas.es` (TCF de IAB, en español, con «Consentir», «No consentir» y «Gestionar opciones»). Las secciones siguientes ya reflejan este cambio; donde se mencionaba CookieYes se indica que ha quedado sustituido.

### Cómo funciona ahora

```
<head>
  1. <meta charset>
  2. gtag('consent','default', todo «denied») + ads_data_redaction   ← único «default» del sitio
     window.googlefc.callbackQueue = []                               ← cola oficial de la API
     gestor de clics de [data-consent-manage] → googlefc.showRevocationMessage()
  3. <meta google-adsense-account> + adsbygoogle.js?client=ca-pub-6463295591692105 (async)
        └─ esta misma etiqueta carga la CMP de Google y muestra el mensaje publicado
  4. GTM diferido (Google tag + eventos GA4)
```

- **No hay ninguna etiqueta adicional de la CMP.** Según la [API de Privacy & Messaging](https://developers.google.com/funding-choices/fc-api-docs), la etiqueta de AdSense ya muestra el mensaje en cuanto está publicado. El validador hace fallar el build si alguien añade una segunda etiqueta (`fundingchoicesmessages.google.com`).
- **No he implementado TCF a mano** ni he añadido scripts de terceros. `__tcfapi` lo expone la CMP de Google cuando carga.
- **Solo hay un «default» de consentimiento y ningún «update» propio.** Las actualizaciones las envía la CMP de Google (si se activa la opción del panel, ver abajo). GTM no tiene disparadores ligados a CookieYes: su Google tag se dispara en `gtm.js` y respeta Consent Mode de forma nativa. Lo he comprobado en el contenedor publicado.

### Archivos modificados en esta fase

| Archivo | Cambio |
|---|---|
| `scripts/sync-head-tags.mjs` | Fuera `cdn-cookieyes.com` y los valores `functionality_storage`/`personalization_storage` (solo los usaba CookieYes). Añadidos la cola `googlefc.callbackQueue` y el gestor accesible de «Gestionar cookies». Corregido el arranque del script para que también se pueda importar como módulo. |
| 77 páginas HTML (raíz, `blog/*`, `public/*`) | Regeneradas con el nuevo bloque: sin el script de CookieYes. |
| `index.css` | Eliminadas unas 290 líneas de estilos `.cky-*` del banner de CookieYes. |
| `components/Footer.tsx` | El botón «Gestionar cookies» usa `data-consent-manage` en lugar de `cky-banner-element`. |
| `public/{privacidad,cookies,aviso-legal,accesibilidad}/index.html` | Lo mismo en los botones de la navegación y en el de la política de cookies. |
| `public/cookies/index.html` | Tabla: `cookieyes-consent` sustituida por `FCCDCF` (técnica, 13 meses) y `FCNEC` (Google la clasifica como analítica, 365 días), según la [referencia de cookies de Google](https://business.safety.google/adscookies/). Sección 4 reescrita: mensaje de Google con «Consentir / No consentir / Gestionar opciones», estado por defecto denegado y comportamiento fuera del EEE. |
| `public/privacidad/index.html` | «CookieYes Limited» sustituido por la CMP de Google (Privacidad y mensajes, TCF de IAB). «Banner» pasa a ser «mensaje de consentimiento de Google». Incluye un enlace a la política de cookies para cambiar el consentimiento. |
| `scripts/validate-aeo-geo.mjs` | El build falla si: queda cualquier referencia a CookieYes; no hay exactamente un `consent default`; el orden no es «default → cola `googlefc` → AdSense»; o aparece una segunda etiqueta de la CMP. |

**Referencias que siguen ahí a propósito:** la expresión regular de `sync-head-tags.mjs` que borra restos antiguos de CookieYes, la comprobación del validador y dos informes de Lighthouse antiguos (`lh-post.json`, `lh-servicios.json`), que son instantáneas históricas y no se publican.

### Botón «Gestionar cookies»

- Hay uno en el pie (todas las páginas React), otro en la navegación de las cuatro páginas legales y otro grande en la sección 4 de la política de cookies.
- Al pulsarlo se mete en `googlefc.callbackQueue` una función que llama a `googlefc.showRevocationMessage()` cuando la API esté disponible. Es el uso que documenta [Google](https://support.google.com/adsense/answer/10959060?hl=es).
- Si en 5 s la CMP no ha cargado (bloqueadores, sitio todavía no servido por Google), aparece junto al botón un aviso `role="status"` explicando qué hacer. Si la CMP carga más tarde, la llamada pendiente se descarta para que el mensaje no se abra por sorpresa. Mientras espera, el botón lleva `aria-busy`.
- Cuando el sitio esté aprobado, AdSense también añadirá automáticamente su propio enlace flotante de revocación. La documentación no explica cómo ocultarlo, así que podrían convivir los dos (el del pie y el flotante de Google).

### Consent Mode v2

| Parámetro | Por defecto (web) | Quién lo actualiza |
|---|---|---|
| `ad_storage` | denied | CMP de Google, si «Habilitar el modo de consentimiento con fines publicitarios» está activo |
| `ad_user_data` | denied | Ídem |
| `ad_personalization` | denied | Ídem |
| `analytics_storage` | denied | CMP de Google, si además está activo «Habilitar el modo de consentimiento con fines analíticos» |

- La CMP de Google **solo actualiza el consentimiento de quien ve su mensaje** (EEE, Reino Unido y Suiza). [Google](https://support.google.com/adsense/answer/16053245?hl=es) indica que los valores por defecto los tiene que fijar la web. He mantenido **«denied» para todo el mundo**: es la opción más respetuosa con la privacidad y la única coherente, porque fuera de esas regiones no se pide consentimiento. La consecuencia es que las visitas de fuera del EEE no generan cookies de Analytics (solo pings sin cookies) y solo verían anuncios no personalizados o limitados. Para kairas.es, con público casi todo español, el coste es mínimo. Si alguna vez quieres otra cosa, se puede añadir un `default` por región, pero es una decisión tuya y conviene que la revise alguien de legal.
- **Sin la casilla de Consent Mode activada en el panel**, GA4 se quedaría siempre en «denied», también para quien acepta. **No he dado por hecho que esté activada.** Ver acción F.4.

### Pruebas de esta fase

| Prueba | Resultado |
|---|---|
| `npx tsc --noEmit` | OK |
| `npm run build` (incluye validación) | OK, 0 errores, 76 páginas indexables, 71 prerenderizadas |
| `npm run heads:check` | 0 páginas desincronizadas |
| Restos de CookieYes en `dist/` | 0 (la única coincidencia era `.sticky-wa`, un falso positivo) |
| Etiquetas por página (`dist/`: home, blog, cookies, servicio) | 1 AdSense, 1 `consent default`, 1 cola `googlefc`, 1 GTM |
| Local, `/cookies/`: `dataLayer[0]` | `consent default` con los 4 parámetros denegados; ningún `update` de terceros |
| Local: botón sin CMP | `aria-busy` → a los 5 s aviso `role="status"`, sin errores |
| Local: botón con la cola procesada (simulando que la CMP ha cargado) | `showRevocationMessage` se llama una vez y no aparece el aviso de error |
| Local: botón del pie React (home) | Funciona después de la hidratación |
| Consola | Sin errores del sitio (solo uno de una extensión del navegador) |
| **Producción `/?fc=alwaysshow&fctype=gdpr`** (código antiguo, tras hacer scroll) | AdSense carga y pide anuncios (`pagead/ads`), pero **no pide nada a la CMP**: `googlefc` y `__tcfapi` siguen sin definir y no aparece el mensaje. |

**No he podido probar** las opciones Consentir, No consentir y Gestionar, la reapertura real del mensaje, la navegación entre páginas con el consentimiento ya guardado, el móvil con el mensaje real ni visitas desde dentro o fuera de la UE. Localhost no recibe el mensaje y producción todavía tiene el código antiguo. Además, Google no sirvió la CMP ni siquiera con el parámetro de prueba (ver la explicación a continuación).

### Por qué el mensaje no aparece todavía en producción

Lo comprobado: el sitio está en el nivel superior (no en un iframe), la etiqueta es de la misma cuenta y `Referrer-Policy: strict-origin-when-cross-origin`, que es lo que pide la [guía de resolución de problemas](https://support.google.com/adsense/answer/14660912?hl=es). La causa más probable es que **el sitio no está aprobado**: Google indica que el enlace de revocación solo se añade a sitios aprobados y no ha servido la CMP ni con `fc=alwaysshow`. **[SUPUESTO]** También puede ser que el mensaje no tenga `kairas.es` seleccionado o que la publicación aún se esté propagando. Revísalo en el panel (F.4).

**Riesgo hasta el despliegue:** si Google empezara a servir el mensaje antes de que despliegues este cambio, la home de producción mostraría dos avisos de consentimiento (CookieYes y Google). Conviene desplegar pronto.

---

## Resumen ejecutivo

1. **La web no es «delgada» en sentido técnico.** Las 76 URLs del sitemap devuelven 200 con el contenido prerenderizado en el HTML (sin depender de JavaScript), un único H1, canonical correcto y `index, follow`. Las guías del blog tienen entre 900 y 1.450 palabras, con tablas, FAQ y autoría real. **[PROD]**
2. **Problemas confirmados que sí podían pesar en la revisión** y que se han corregido:
   - `ads.txt` inexistente (404 en producción). **[PROD]**
   - El código de AdSense solo estaba en la home y **solo se cargaba tras la primera interacción** (scroll/toque/tecla). Un rastreador que no interactúa nunca lo ejecutaba. **[REPO]**
   - Política de cookies **falsa**: afirmaba que no se usan cookies analíticas ni publicitarias, mientras la web carga Google Analytics (vía GTM), CookieYes y AdSense. **[REPO][PROD]**
   - Política de privacidad **sin las divulgaciones obligatorias de AdSense** (proveedores externos, cookies de Google, exclusión de anuncios personalizados). **[REPO]**
   - Tres artículos «locales» (Vigo, Pontevedra y «pyme gallega») que repetían el mismo consejo cambiando la ciudad: patrón de páginas puerta, con faltas de ortografía y ~560 palabras. **[PROD]**
   - Diez archivos `.md`/`.txt` para asistentes de IA incluidos en el sitemap como si fueran páginas. **[PROD]**
   - Consent Mode v2 (valores por defecto denegados) solo en la home; en el resto de páginas CookieYes y GTM se cargaban sin él. **[REPO]**
3. **Lo que no se resuelve con código:** el sitio tiene unos 4-5 meses de vida (fundación julio de 2026) y AdSense también valora «presencia constante» e «interés de los usuarios». Eso depende del tiempo, el tráfico orgánico y las menciones externas.
4. **Requiere tu intervención antes de reenviar:** activar en el panel las casillas de Consent Mode de la CMP de Google y comprobar que su mensaje se sirve en kairas.es (ver la actualización y F.4), completar el domicilio en el aviso legal, revisar los textos legales y desplegar. *(La versión anterior de este punto pedía activar el TCF en CookieYes; queda sustituida por la CMP de Google.)*

---

## A. Diagnóstico inicial

| # | Problema | Evidencia | Gravedad | Relación con AdSense | Estado |
|---|---|---|---|---|---|
| 1 | `ads.txt` no existe | `curl https://kairas.es/ads.txt` → 404 **[PROD]**; no había `public/ads.txt` **[REPO]** | Alta | Aviso explícito en el panel. Sin él, los compradores pueden no pujar. | CORREGIDO, PENDIENTE DE DESPLIEGUE |
| 2 | Código AdSense solo en 1 de 77 páginas y cargado solo tras interacción | `index.html` tenía el loader condicionado a `pointerdown/scroll/…`; resto de páginas: 0 apariciones de `adsbygoogle` **[REPO]** | Alta | Google pide el código en el `<head>` de cada página donde se mostrarán anuncios. | CORREGIDO, PENDIENTE DE DESPLIEGUE |
| 3 | Política de cookies contradice la realidad | Texto: «no instala cookies propias de análisis, publicidad ni preferencias». GTM carga GA4 `G-S5G1D3QBR5` **[PROD]** | Alta | Políticas de editores de Google: divulgación de privacidad y consentimiento UE. | CORREGIDO, PENDIENTE DE VALIDACIÓN |
| 4 | Privacidad sin divulgaciones de AdSense | Sin mención a Google, cookies de terceros ni Configuración de anuncios **[REPO]** | Alta | [Contenido obligatorio](https://support.google.com/adsense/answer/1348695?hl=es) de AdSense. | CORREGIDO, PENDIENTE DE VALIDACIÓN |
| 5 | Sin CMP certificada integrada con TCF | `typeof __tcfapi === 'undefined'` en producción **[PROD]** | Alta (para servir anuncios en EEE/UK/Suiza) | [Requisito](https://support.google.com/adsense/answer/13554116?hl=es) desde 16/01/2024. No suele bloquear la aprobación, sí la personalización de anuncios. | SUSTITUIDO: CMP de Google publicada; queda comprobar que se sirve (ver la actualización) |
| 6 | Páginas locales intercambiables | `/blog/automatizacion-empresas-vigo-…/` (2 min, ciudad sustituible, 11 faltas), Pontevedra y «pyme gallega» con el mismo esquema **[PROD]** | Media-alta | Señal típica de «contenido de poco valor» y de páginas puerta. | CORREGIDO (consolidadas con 301) |
| 7 | `.md`/`.txt` en el sitemap | 10 URLs no HTML en `sitemap.xml` (llms.txt, answers.md, okf/*…) **[PROD]** | Media | Copias en texto plano del contenido HTML: duplicados sin valor para el lector. | CORREGIDO, PENDIENTE DE DESPLIEGUE |
| 8 | Consent Mode v2 solo en la home | Bloque `gtag('consent','default',…)` ausente en 76 páginas **[REPO]** | Media | Sin valores por defecto, GTM/GA podían ejecutarse antes de la decisión. | CORREGIDO, PENDIENTE DE DESPLIEGUE |
| 9 | `<meta charset>` después de ~2,5 KB de scripts en la home | Línea 43 de `index.html` **[REPO]** | Baja | Buenas prácticas HTML (debe ir en los primeros 1024 bytes). Mitigado porque el servidor envía `charset=utf-8`. | CORREGIDO |
| 10 | Faltas de acentuación y `¿` en textos visibles | 34 correcciones en 15 archivos (p. ej. «que proceso», «envio», «sera») **[REPO]** | Media | Calidad editorial percibida. | CORREGIDO |
| 11 | `/blog/` sin GTM | 0 apariciones de `GTM-NN5GPLSV` **[REPO]** | Baja | Analítica incompleta (no afecta a AdSense). | CORREGIDO |
| 12 | Párrafos vacíos en la página de Galicia | Dos `<p>` sin texto **[REPO]** | Baja | Calidad de maquetación. | CORREGIDO |
| 13 | Faltaba un control para cambiar el consentimiento | No había enlace «Gestionar cookies» **[REPO]** | Media | Retirar el consentimiento debe ser tan fácil como darlo. | CORREGIDO |
| 14 | 2 errores de TypeScript | `useGrouping: 'always'` en la calculadora **[REPO]** | Baja | Ninguna. | CORREGIDO (sin cambio de comportamiento) |
| 15 | Páginas legales con Tailwind por CDN (`cdn.tailwindcss.com`) | `public/*/index.html` **[REPO]** | Baja | Rendimiento y aviso en consola; no afecta a AdSense. | PENDIENTE (ver acciones) |
| 16 | Aviso legal sin domicilio completo | Solo «Localidad: Pontevedra» **[REPO]** | Media | Transparencia (art. 10 LSSI-CE). | REQUIERE INTERVENCIÓN HUMANA |
| 17 | Solapamiento temático entre artículos antiguos | Varios artículos de 600-760 palabras sobre clínicas, leads y WhatsApp **[PROD]** | Media | Riesgo de canibalización y de percepción de volumen sobre profundidad. | PENDIENTE DE DECISIÓN (ver C) |
| 18 | Antigüedad e interés de usuarios | Fundación 07/2026 (JSON-LD) **[REPO]** | Media | AdSense menciona «presencia constante» e «interés de los usuarios». | NO RESOLUBLE CON CÓDIGO |

---

## B. Cambios implementados

| Archivo(s) | Cambio | Resultado |
|---|---|---|
| `public/ads.txt` (nuevo) | `google.com, pub-6463295591692105, DIRECT, f08c47fec0942fa0`. El ID coincide con el `ca-pub` ya presente en la web y con el panel de AdSense. | Copiado a `dist/ads.txt` en el build. **[BUILD]** |
| `vercel.json` | Cabeceras para `/ads.txt` (`text/plain; charset=utf-8`, caché 1 h). `X-Robots-Tag: noindex, follow` para `llms.txt`, `llms-full.txt`, `answers.md`, `respuestas.md`, `pricing.md` y `/okf/*` (siguen siendo accesibles para asistentes de IA). Redirecciones 301 de los 3 artículos consolidados. | JSON válido. Las cabeceras solo se pueden comprobar en Vercel. |
| `scripts/sync-head-tags.mjs` (nuevo) + 77 HTML | Bloque común e idempotente al principio del `<head>`: `meta charset` → Consent Mode v2 denegado por defecto → CookieYes (síncrono, para que la CMP exista antes que AdSense) → `google-adsense-account` → `adsbygoogle.js` async oficial → GTM diferido. Excluye las redirecciones por meta refresh. | `npm run heads:check` → 0 desincronizadas. **[REPO]** | *(Actualizado: CookieYes ya no está en el bloque; ver la actualización.)*
| `package.json` | Scripts `heads` y `heads:check`. | — |
| `scripts/validate-aeo-geo.mjs` | El build ahora falla si: falta `ads.txt` o su línea de Google, aparece el ID de ejemplo, `charset` queda fuera de los primeros 1024 bytes, no hay exactamente un script de AdSense por página, el orden consentimiento → CMP → AdSense se rompe o el sitemap incluye `.md/.txt`. | 0 errores. **[BUILD]** |
| `scripts/generate-sitemap.mjs` | Sin entradas `.md/.txt`; fuera los 3 artículos consolidados; añadida la guía nueva. | 76 URLs, todas HTML. **[BUILD]** |
| `public/privacidad/index.html` | Secciones 2-9 reescritas: datos reales, finalidades y bases jurídicas, **sección específica de publicidad de Google** con las divulgaciones de AdSense, enlaces a Configuración de anuncios y youronlinechoices, proveedores reales (Vercel, FormSubmit, Google, WhatsApp; CookieYes se sustituyó después por la CMP de Google), transferencias internacionales. | Pendiente de revisión jurídica. |
| `public/cookies/index.html` | Secciones 2-7 reescritas: tabla con las cookies de la CMP, GA4 y AdSense (CookieYes sustituido por la CMP de Google), explicación del Consent Mode, botón «Cambiar mis preferencias de cookies». | Pendiente de contrastar con el escáner de CookieYes. |
| `public/{privacidad,cookies,aviso-legal,accesibilidad}/index.html` | Botón «Gestionar cookies» en la navegación. Se eliminó el BOM inicial. | — |
| `components/Footer.tsx` | Botón «Gestionar cookies» (ahora `data-consent-manage`, que reabre el mensaje de la CMP de Google). | Visible en el pie. **[BUILD]** |
| `pages/Galicia.tsx` | Sección nueva «Qué procesos suelen dar retorno antes» (5 procesos, qué no automatizar primero y qué medir), con lo útil de los 3 artículos locales. Fuera los `<p>` vacíos; texto en la llamada a la acción final. | ~520 → ~1.000 palabras útiles. |
| `blog/automatizacion-empresas-vigo-pymes-servicios/`, `…-pontevedra-…/`, `…-galicia-procesos-retorno/`, `pages/BlogPostAutomatizacion{Vigo,Pontevedra,GaliciaRetorno}.tsx` | **Eliminados** y redirigidos con 301 a `/automatizacion-empresas-galicia/` (Vercel y `_redirects`). Referencias limpiadas en `Blog.tsx`, `entry.tsx`, `vite.config.ts`, `SobreCarlota.tsx` y `blog/index.html`. | 0 enlaces internos rotos (3.563 comprobados). **[BUILD]** |
| `lib/guides/medir-resultados.ts` + `blog/medir-resultados-automatizacion-pymes/` (nuevos) | Guía «Cómo medir si una automatización funciona»: línea base, cinco tipos de indicador, revisión a 30/90 días, ejemplo **marcado como hipotético**, errores, plantilla y cuándo no merece la pena. Cubría un hueco real (las guías existentes estiman el ROI antes o vigilan fallos, pero no evalúan el resultado). Enlazada desde las guías de ROI y mantenimiento. | Prerenderizada, 4 tablas, FAQ con schema. **[BUILD]** |
| 15 archivos `pages/*.tsx`, `faq/index.html`, `blog/index.html` | 34 correcciones de acentos y signos (`qué`, `cómo`, `envío`, `será`, `Guías prácticas`…). | — |
| `pages/CalculadoraTareasManuales.tsx` | Tipado de `Intl.NumberFormat` para que `tsc` pase; el comportamiento no cambia. | `tsc --noEmit` sin errores. |

**Decisión técnica que conviene conocer:** antes, AdSense se cargaba solo tras la primera interacción para no penalizar el primer renderizado en móvil. Ahora se carga `async` en el `<head>` (la forma oficial) (CookieYes ya no se carga; ahora la CMP la sirve la propia etiqueta de AdSense). Hay un pequeño coste de rendimiento: se recomienda medir LCP e INP con PageSpeed Insights después del despliegue.

---

## C. Auditoría editorial

### Inventario y clasificación (76 URLs indexables tras los cambios)

| Grupo | URLs | Valoración | Clasificación |
|---|---|---|---|
| Home | `/` | Propuesta clara, FAQ, ~1.350 palabras prerenderizadas. | Mantener |
| Servicios | `/servicios/`, `/automatizacion-procesos/`, `/automatizacion-whatsapp-empresas/`, `/crm-pymes-seguimiento-clientes/`, `/automatizacion-clinicas/`, `/ia-empresas/`, `/optimizacion-operativa-pymes/`, `/centros-estetica/` | 560-1.180 palabras; explican el servicio con criterio. Comerciales, pero no vacías. | Mantener |
| Galicia | `/automatizacion-empresas-galicia/` | Era la más débil (~520 palabras, párrafos vacíos). Ampliada con contenido práctico. | Mejorada |
| Institucionales | `/sobre-carlota/`, `/prensa/`, `/contacto/`, `/faq/` | Autoría real, apariciones verificables (Faro de Vigo, Radio Estrada), contacto con email, teléfono y formulario. | Mantener |
| Herramienta | `/calculadora-tareas-manuales/` | Recurso útil y funcional que explica su método de cálculo. | Mantener |
| Guías (31) | `lib/guides/*` | 900-1.450 palabras, respuesta directa, tablas, FAQ, fuentes oficiales, fecha de publicación y revisión, autora. Es el núcleo de valor del sitio. | Mantener (+1 nueva) |
| Artículos antiguos (25) | `pages/BlogPost*.tsx` | 600-1.000 palabras, más genéricos que las guías y algunos con solapamiento. Corregidas las faltas. | Mejorar (ver abajo) |
| Legales | `/privacidad/`, `/cookies/`, `/aviso-legal/`, `/accesibilidad/` | Privacidad y cookies reescritas. Al aviso legal le falta el domicilio. | Mejoradas / pendientes de validación |
| Consolidadas | Vigo, Pontevedra, «pyme gallega» | Contenido intercambiable entre ciudades. | Consolidadas con 301 |

### Solapamientos detectados (no consolidados: requieren tu decisión)

No los he fusionado porque pueden tener posiciones o enlaces externos que solo se ven en Search Console. Propuesta, por orden de prioridad:

1. **Clínicas:** `reducir-ausencias-clinicas-recordatorios-automaticos`, `confirmacion-citas-whatsapp-clinicas` y `seguimiento-pacientes-clinicas-antes-despues-cita` tratan el mismo ciclo. Candidatos a fusionarse en una sola guía en el formato de `lib/guides`.
2. **Leads:** `seguimiento-leads-pymes-cuando-insistir`, `reactivar-leads-frios-sin-perseguir` y `por-que-las-pymes-pierden-clientes-antes-de-firmar` se solapan parcialmente con `automatizar-presupuestos-seguimiento-pymes`.
3. **WhatsApp + CRM:** `conectar-whatsapp-crm-sin-crear-mas-trabajo` (~750 palabras) es el artículo natural para los «errores habituales al conectar WhatsApp y un CRM», que pediste explícitamente. Merece una reescritura a formato guía.

Antes de fusionar nada, mira en Search Console → Rendimiento → Páginas qué URL de cada grupo recibe impresiones y conserva esa como destino.

### Temas solicitados frente a la cobertura actual

| Tema | Dónde está cubierto | Estado |
|---|---|---|
| Detectar qué procesos automatizar | `/blog/como-saber-que-proceso-automatizar-primero/`, `/blog/tareas-manuales-que-frenan-tu-negocio/` | Cubierto |
| Calcular el coste de tareas repetitivas | `/calculadora-tareas-manuales/`, `/blog/cuanto-cuesta-automatizar-procesos-pyme/` | Cubierto |
| Errores al conectar WhatsApp y CRM | `/blog/conectar-whatsapp-crm-sin-crear-mas-trabajo/` | Mejorable (artículo corto) |
| Seguimiento comercial en una pyme | `/crm-pymes-seguimiento-clientes/`, `/blog/seguimiento-leads-…/`, `/blog/crm-no-falla-falla-el-proceso/` | Cubierto, con solapamiento |
| Cuándo usar IA y cuándo no | `/blog/ia-para-pymes-cuando-tiene-sentido/`, `/blog/tipos-automatizacion-empresa-reglas-ia-rpa/` | Cubierto |
| Preparar la empresa antes de automatizar | `/blog/preparar-datos-empresa-automatizar-ia/`, `/blog/documentar-procesos-pyme-sin-complicarse/` | Cubierto |
| **Medir el resultado de una automatización** | `/blog/medir-resultados-automatizacion-pymes/` | **Nuevo** |
| Riesgos de automatizar procesos mal definidos | `/blog/errores-automatizar-empresa-primera-vez/`, `/blog/crm-no-falla-falla-el-proceso/` | Cubierto |

### Lo que más valor aportaría y solo puedes aportar tú

Google pide «valor único sustancial». Lo que más diferencia a KAIRAS de cualquier otro blog de automatización es la **experiencia propia verificable**, y eso no se puede redactar sin tus datos:

- **Casos reales anonimizados** (sector, problema, qué se hizo, qué se midió antes y después), con permiso del cliente. Hoy no hay ninguno publicado, y es correcto no inventarlos.
- Observaciones de primera mano en las guías («en los diagnósticos que hemos hecho, el problema más repetido es…»), solo si son ciertas.
- Una página de metodología con plantillas reales de diagnóstico, si las tienes.

No he añadido testimonios, resultados, clientes ni cifras.

---

## D. Auditoría técnica

| Área | Estado | Detalle |
|---|---|---|
| Rastreo e indexación | VERIFICADO **[PROD]** | `robots.txt` permite todo y declara el sitemap. Sin `noindex` indebidos (solo `/gracias/`). `www` → 308 → raíz. 404 real para rutas inexistentes. Todas las páginas prerenderizadas: el contenido no depende de JavaScript. |
| Canonicals | VERIFICADO **[BUILD]** | Autorreferentes, sin duplicados (el validador lo comprueba). |
| Sitemap | CORREGIDO **[BUILD]** | 76 URLs HTML con `lastmod` real. Sin `.md/.txt` ni URLs redirigidas. |
| Redirecciones | CORREGIDO **[REPO]** | Tres 301 nuevas en `vercel.json` y `_redirects`. Las 51 anteriores siguen intactas. |
| Enlaces internos | VERIFICADO **[BUILD]** | 3.563 enlaces comprobados, 0 rotos. |
| Datos estructurados | VERIFICADO **[BUILD]** | Organization, Person, WebSite y BreadcrumbList en todas; BlogPosting + FAQPage en las guías. JSON-LD parseable. |
| `ads.txt` | CORREGIDO, PENDIENTE DE DESPLIEGUE | Formato válido, ID real. En producción sigue en 404 hasta desplegar. |
| Verificación de propiedad | VERIFICADO **[PROD]** | Meta `google-adsense-account` en la home (el panel muestra el check en verde). Ahora está en todas las páginas, junto al script oficial. |
| Scripts de AdSense | CORREGIDO **[BUILD]** | Exactamente 1 por página, async, sin bloques de anuncios ni Auto ads activados desde el código. No hay cambios de diseño (CLS) porque no se reserva ni pinta ningún espacio. |
| Consentimiento | PENDIENTE DE VALIDACIÓN EN PRODUCCIÓN | Consent Mode v2 con todo denegado por defecto en todas las páginas, antes de AdSense y GTM. La CMP es la de Google (Privacidad y mensajes, TCF de IAB), servida por la etiqueta de AdSense. En producción todavía no se ha visto servir (ver la actualización). |
| CSP | VERIFICADO **[PROD]** | No hay `Content-Security-Policy` que bloquee AdSense (cabeceras: HSTS, nosniff y Referrer-Policy). |
| Rendimiento | PENDIENTE DE VALIDACIÓN | No se ha medido Core Web Vitals tras el cambio. Hay que vigilar el impacto de AdSense en el `<head>`. |
| Accesibilidad | VERIFICADO (básico) **[BUILD]** | Un H1 por página, enlace para saltar al contenido, botones reales (`<button>`) para gestionar cookies, `<caption>` y `scope` en la tabla de cookies, sin scroll horizontal en las páginas probadas. No se ha hecho una auditoría completa con lector de pantalla. |
| Consola | VERIFICADO **[BUILD]** | Sin errores propios del sitio en las páginas probadas (el único error venía de una extensión del navegador). |

---

## E. Validación

| Prueba | Resultado |
|---|---|
| `npx tsc --noEmit` | OK (antes fallaba con 2 errores, ya existentes). |
| `npm run build` (sync de guías → AEO → llms → sitemap → Vite → prerender → validación) | OK, **0 errores**: 76 páginas indexables, 71 prerenderizadas, 56 entradas de blog renderizadas, 3.563 enlaces internos, 3 redirecciones heredadas. |
| `npm run heads:check` | OK, 0 páginas desincronizadas. |
| `dist/ads.txt` | Contenido correcto. |
| Navegador (vista previa local): guía nueva, Galicia, cookies | Renderizado correcto, `dataLayer[0]` = consentimiento por defecto denegado, AdSense cargado, sin overflow horizontal, botón «Gestionar cookies» visible. |
| Linter | **No existe** en el proyecto (no hay ESLint configurado). |
| Tests automatizados | **No existen** en el proyecto. |
| Cabeceras de Vercel (`X-Robots-Tag`, redirecciones 301) | **No probadas**: `vite preview` no aplica `vercel.json`. Hay que comprobarlas después del despliegue. |
| Mensaje de la CMP de Google en localhost | **No aparece** (es lo esperado: Google solo lo sirve en el dominio del sitio). No es un fallo definitivo. |
| Core Web Vitals | **No medidos.** |

Nota de entorno: en Windows, `npm run build` desde una ruta con la unidad en minúscula (`c:\…`) falla en Vite con `No matching HTML proxy module`. Desde `C:\…` (PowerShell) funciona. No es un error del proyecto.

---

## F. Acciones manuales

### 1. Identificador de editor
Ya está integrado: `pub-6463295591692105` (tomado del panel de AdSense, coincide con el `ca-pub` que ya tenía la web). No hay nada que aportar.

### 2. Desplegar
1. Revisa el diff y haz commit en una rama.
2. Despliega en Vercel (producción).
3. Si el workflow de GitHub Pages (`.github/workflows/deploy-pages.yml`) ya no sirve para nada, plantéate desactivarlo: hoy el dominio lo sirve Vercel y el workflow publica una segunda copia que no aplica `vercel.json`.

### 3. Comprobar en producción (después del despliegue)
```bash
curl -sI https://kairas.es/ads.txt                 # 200, text/plain, sin redirección
curl -s  https://kairas.es/ads.txt                 # google.com, pub-6463295591692105, DIRECT, f08c47fec0942fa0
curl -sI https://kairas.es/llms.txt | grep -i x-robots   # noindex, follow
curl -sI https://kairas.es/blog/automatizacion-empresas-vigo-pymes-servicios/   # 308 → /automatizacion-empresas-galicia/
curl -s  https://kairas.es/sitemap.xml | grep -c "<loc>"  # 76
```
- En una ventana de incógnito: el banner aparece, «Rechazar todo» funciona y «Gestionar cookies» del pie lo vuelve a abrir.
- PageSpeed Insights de la home y de una guía en móvil: compara LCP e INP con los valores anteriores.
- En AdSense → Sitios → kairas.es, el estado de `ads.txt` puede tardar desde unos días hasta varias semanas en pasar a «Autorizado».

### 4. CMP de Google y Consent Mode (panel de AdSense → Privacidad y mensajes)
1. **Mensaje de normativas europeas:** comprueba que `kairas.es` está entre los sitios seleccionados y que el estado es «Publicado».
2. **Consent Mode:** en la configuración de ese mensaje, activa **«Habilitar el modo de consentimiento con fines publicitarios»** y, después, **«Habilitar el modo de consentimiento con fines analíticos»** (esta solo aparece cuando la primera está marcada). Sin la segunda, GA4 se queda siempre en «denied», también para quien consiente. [Ayuda de Google](https://support.google.com/adsense/answer/16053245?hl=es).
3. **Socios publicitarios (GDPR ad partners):** revisa la lista de proveedores. Cuantos más incluyas, más largo será el mensaje que verá el visitante.
4. Deja «Maximizar la cobertura de los mensajes» en el valor por defecto, salvo que tengas motivos para cambiarlo.
5. **No vuelvas a instalar CookieYes ni ninguna otra CMP.** Dos CMP a la vez rompen el TCF.
6. Cancela o deja caducar la suscripción de CookieYes, y en su panel desvincula el dominio para que no siga escaneando.
7. Si después del despliegue `?fc=alwaysshow&fctype=gdpr` sigue sin mostrar el mensaje, mira [Solución de problemas](https://support.google.com/adsense/answer/14660912?hl=es) y, si todo está bien, asume que Google lo servirá cuando apruebe el sitio.

#### Comprobaciones en producción tras el despliegue (ventana de incógnito, sin bloqueadores)
- [ ] `https://kairas.es/?fc=alwaysshow&fctype=gdpr` muestra el mensaje de Google en español con Consentir, No consentir y Gestionar opciones, en escritorio y en móvil.
- [ ] Ya no aparece el banner ni el icono flotante de CookieYes.
- [ ] Consola: `typeof __tcfapi` → `"function"`; `googlefc.callbackQueue.push({CONSENT_DATA_READY: () => __tcfapi('getTCData', 2.2, d => console.log(d.gdprApplies, d.tcString))})` devuelve `true` y una cadena.
- [ ] **No consentir:** `dataLayer` no incluye `consent update` con `granted`. En la pestaña Red, `google-analytics.com/g/collect` lleva `gcs=G100`. Las cookies `_ga`, `__gads` y `__gpi` no se crean.
- [ ] **Consentir:** aparece `consent update` con `granted` (si activaste las casillas del punto 2); `gcs=G111`; se crea `_ga`.
- [ ] **Gestionar opciones:** desmarca un propósito, guarda y comprueba que la decisión se refleja en `dataLayer` y en `getTCData`.
- [ ] **Gestionar cookies** (pie y `/cookies/`) reabre el mensaje, y cambiar la decisión funciona.
- [ ] Navega entre 3-4 páginas: el mensaje no vuelve a aparecer (la decisión se guarda en `FCCDCF`).
- [ ] Desde fuera de la UE (VPN): no aparece mensaje y la web funciona; el consentimiento se queda en «denied».
- [ ] En la vista en tiempo real de GA4 siguen entrando las visitas que consienten.

### 5. Datos legales (revisión humana)
- **Aviso legal:** añadir el **domicilio** completo del titular (art. 10 LSSI-CE). Ahora solo aparece la localidad. No lo he inventado.
- Si KAIRAS se constituye como sociedad, actualizar titular, NIF y datos registrales en el aviso legal, la privacidad y el JSON-LD.
- Que una persona con formación jurídica revise `/privacidad/` y `/cookies/`. Son textos adaptados a lo que la web hace realmente, pero no tienen validación jurídica.
- Confirmar que FormSubmit es el proveedor del formulario en producción y que el buzón receptor es Gmail.

### 6. Información de pagos
En AdSense → Pagos: completa el perfil de pagos (nombre o razón social, dirección, datos fiscales). Debe coincidir con el titular del aviso legal. Esto lo tienes que hacer tú directamente en AdSense.

### 7. Antes de volver a solicitar la revisión
1. Espera a que Google vuelva a rastrear el sitio tras el despliegue: envía el sitemap en Search Console y pide la indexación de la home, la página de Galicia y la guía nueva.
2. En Search Console → Indexación de páginas, comprueba que no hay errores y que las URLs consolidadas aparecen como redirecciones.
3. Idealmente, aborda antes al menos uno de los solapamientos del apartado C (clínicas o WhatsApp + CRM) y publica algún caso real si tienes permiso.
4. Después, en AdSense marca «Confirmo que he resuelto los problemas» y pulsa **Solicitar revisión**.

### 8. Mejoras opcionales
- Pasar las páginas legales de Tailwind por CDN al CSS compilado del proyecto (rendimiento y aviso de consola).
- Añadir ESLint y algún test de humo de rutas.

---

## G. Evaluación final

| Área | Estado |
|---|---|
| `ads.txt` | CORREGIDO, PENDIENTE DE DESPLIEGUE |
| Verificación de propiedad | VERIFICADO |
| Código de AdSense en todas las páginas | CORREGIDO, PENDIENTE DE DESPLIEGUE |
| Consent Mode v2 en todas las páginas | CORREGIDO, PENDIENTE DE DESPLIEGUE |
| CMP con TCF (Google Privacidad y mensajes) | CORREGIDO, PENDIENTE DE DESPLIEGUE; servicio del mensaje PENDIENTE DE VALIDACIÓN |
| Casillas de Consent Mode en el panel | REQUIERE INTERVENCIÓN HUMANA |
| Botón «Gestionar cookies» (googlefc) | CORREGIDO, PENDIENTE DE DESPLIEGUE |
| Política de privacidad (divulgaciones de AdSense) | CORREGIDO, PENDIENTE DE VALIDACIÓN |
| Política de cookies | CORREGIDO, PENDIENTE DE VALIDACIÓN |
| Aviso legal (domicilio) | REQUIERE INTERVENCIÓN HUMANA |
| Información de pagos | REQUIERE INTERVENCIÓN HUMANA |
| Páginas puerta locales | CORREGIDO, PENDIENTE DE DESPLIEGUE |
| Sitemap y archivos para LLMs | CORREGIDO, PENDIENTE DE DESPLIEGUE |
| Indexabilidad, canonicals, enlaces internos, datos estructurados | VERIFICADO |
| Calidad ortográfica | CORREGIDO, PENDIENTE DE DESPLIEGUE |
| Contenido nuevo (guía de medición) | CORREGIDO, PENDIENTE DE DESPLIEGUE |
| Solapamientos del blog antiguo | PENDIENTE DE VALIDACIÓN (tu decisión con datos de Search Console) |
| Casos reales y experiencia propia | REQUIERE INTERVENCIÓN HUMANA |
| Core Web Vitals tras el cambio | PENDIENTE DE VALIDACIÓN |
| Antigüedad y tráfico del sitio | BLOQUEADO (depende del tiempo, no del código) |

### Conclusión

Una vez desplegados los cambios, la web corrige todas las causas verificables que se encontraron desde el código: `ads.txt` correcto, el código oficial presente en todas las páginas, políticas que describen lo que hace realmente la web e incluyen las divulgaciones que pide AdSense, consentimiento por defecto denegado en todo el sitio y desaparición de las páginas locales intercambiables. El contenido de fondo (31 guías prerenderizadas con autoría real, herramienta propia y páginas de servicio extensas) ya era sólido y se ha conservado.

Antes de volver a solicitar la revisión, faltan cosas que solo puedes hacer tú: activar las casillas de Consent Mode de la CMP de Google, completar el domicilio y los pagos, desplegar y comprobar en producción que el mensaje de Google se sirve. El motivo «contenido de poco valor» también puede deberse a que KAIRAS es una web comercial de servicios todavía joven, con poco tráfico. Si Google vuelve a rechazarla con esta base, lo que más puede cambiar el resultado son los casos y la experiencia propia verificable, no más páginas.

Por último, mostrar anuncios de terceros en una web cuyo objetivo es captar clientes B2B puede llevar visitas a otras empresas, incluida la competencia. Si se aprueba, conviene limitar los anuncios al blog y bloquear categorías y competidores desde el Centro de revisión de anuncios.
