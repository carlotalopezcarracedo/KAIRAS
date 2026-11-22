import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const CONTACT_EMAIL = 'carlota.kairas@gmail.com';

const RELATED = [
  { title: 'Automatización de procesos', href: '/automatizacion-procesos/' },
  { title: 'IA para empresas', href: '/ia-empresas/' },
  { title: 'Optimización operativa', href: '/optimizacion-operativa-pymes/' },
];

const Galicia: React.FC = () => {
  return (
    <div className="relative min-h-[100svh]">
      <div className="hidden md:block fixed inset-0 grainy-overlay z-50 pointer-events-none" />
      <div className="fixed inset-0 mesh-gradient -z-10" />
      <Navbar />

      <main id="main-content">

        {/* Hero */}
        <section className="min-h-[100svh] px-6 pt-32 pb-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyber-purple/10 blur-[130px] -z-10 rounded-full" />
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-xs font-bold tracking-[0.4em] uppercase text-cyber-purple mb-6">
              <a href="/" className="hover:text-white transition-colors">KAIRAS</a>
              <span className="mx-2 opacity-40">/</span>
              Galicia
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter uppercase leading-[0.9] mb-8">
              Automatización e IA para empresas en Galicia
            </h1>
            <p className="text-xl text-slate-400 font-light max-w-2xl mx-auto mb-12 leading-relaxed">
              KAIRAS trabaja con pymes y negocios de servicios en Galicia para reducir carga operativa, ordenar procesos y aplicar IA donde tiene sentido real. Trabajo en remoto y presencial en toda la comunidad.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contacto/" className="inline-flex items-center justify-center bg-white text-black px-10 py-5 rounded-xl font-black text-sm tracking-widest uppercase hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:scale-105 transition-all">
                Solicitar diagnóstico
              </a>
              <a href="/" className="glass-card inline-flex items-center justify-center gap-2 px-10 py-5 rounded-xl font-black text-sm tracking-widest uppercase border-white/10 hover:border-cyber-purple/50 transition-all hover:bg-white/5">
                Volver al inicio
              </a>
            </div>
          </div>
        </section>

        {/* Local context */}
        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              <div>
                <p className="text-xs font-bold tracking-[0.4em] uppercase text-cyber-purple mb-4">El contexto local</p>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter uppercase mb-8 leading-tight">
                  Por qué la automatización importa especialmente en pymes gallegas
                </h2>
                <p className="text-lg text-slate-400 font-light leading-relaxed mb-6">
                  Galicia tiene una estructura empresarial muy particular: alta proporción de autónomos y equipos pequeños en sectores de servicios. Negocios con mucho volumen operativo y pocos recursos para invertir en soluciones genéricas grandes.
                </p>
                <p className="text-lg text-slate-400 font-light leading-relaxed">
                  La automatización aquí no es una inversión en tecnología por tendencia. Es una ventaja competitiva real para negocios que necesitan trabajar con más orden, menos carga y mayor consistencia sin crecer proporcionalmente en personal.
                </p>
              </div>
              <div className="glass-card p-10 rounded-3xl border-white/10">
                <p className="text-xs font-bold tracking-[0.4em] uppercase text-slate-500 mb-6">Lo que diferencia a KAIRAS en Galicia</p>
                <div className="space-y-6">
                  {[
                    'Trabajo desde Galicia y conozco de cerca la realidad de muchas pymes de servicios: equipos pequeños, mucho trato directo y procesos que todavía dependen demasiado de personas concretas.',
                    'Trabajo en remoto y presencialmente en toda la comunidad según lo que tiene más sentido.',
                    'No vendo soluciones estándar. Cada implementación parte del negocio concreto.',
                    'El objetivo es que el sistema quede claro, documentado y usable por tu equipo, no que dependas de explicaciones constantes.',
                  ].map((text, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyber-purple mt-2 shrink-0" />
                      <p className="text-sm text-slate-300 leading-relaxed">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sectors */}
        <section className="py-32 px-6 bg-black/30">
          <div className="max-w-7xl mx-auto">
            <p className="text-xs font-bold tracking-[0.4em] uppercase text-cyber-purple mb-4">Sectores prioritarios</p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter uppercase mb-6 leading-tight max-w-3xl">
              Los sectores de servicios en Galicia que más se benefician
            </h2>
            <p className="text-lg text-slate-400 font-light mb-16 max-w-2xl leading-relaxed">
              Cualquier negocio de servicios con procesos repetitivos, atención a clientes y gestión administrativa tiene margen de mejora. Estos son los sectores donde el impacto es más directo.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: 'Clínicas y consultas',
                  desc: 'Gestión de citas, recordatorios a pacientes, seguimiento post-consulta y comunicación automatizada. ',
                },
                {
                  title: 'Inmobiliarias y gestorías',
                  desc: 'Atención a leads por WhatsApp, filtrado de consultas, generación de documentación y seguimiento de operaciones abiertas.',
                },
                {
                  title: 'Agencias y consultoras',
                  desc: 'Generación automatizada de presupuestos, seguimiento de propuestas, onboarding de nuevos clientes y reporting periódico.',
                },
                {
                  title: 'Centros de formación y coaching',
                  desc: 'Gestión de inscripciones, recordatorios de sesiones, seguimiento de alumnos y comunicaciones automatizadas.',
                },
                {
                  title: 'Comercio y hostelería',
                  desc: 'Reservas, confirmaciones, reactivación de clientes fríos, gestión de pedidos y avisos operativos al equipo.',
                },
                {
                  title: 'Profesionales independientes',
                  desc: 'Autónomos con alta carga administrativa que necesitan orden y automatización sin complejidad técnica ni grandes inversiones.',
                },
              ].map((item) => (
                <div key={item.title} className="glass-card p-8 rounded-3xl border-white/10 hover:bg-white/5 hover:-translate-y-1 transition-all">
                  <h3 className="text-base font-bold uppercase tracking-wider mb-3">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Where to start: absorbe las antiguas guías locales de Vigo, Pontevedra y «pyme gallega» */}
        <section className="py-32 px-6" aria-labelledby="galicia-empezar">
          <div className="max-w-4xl mx-auto">
            <p className="text-xs font-bold tracking-[0.4em] uppercase text-cyber-purple mb-4">Por dónde empezar</p>
            <h2 id="galicia-empezar" className="scroll-mt-32 text-4xl sm:text-5xl font-black tracking-tighter uppercase mb-8 leading-tight">
              Qué procesos suelen dar retorno antes en una pyme de servicios
            </h2>
            <div className="space-y-6 text-lg text-slate-400 font-light leading-relaxed">
              <p>
                Da igual que el negocio esté en Vigo, Pontevedra, Santiago o Lugo: el primer proceso que conviene ordenar no depende de la ciudad, sino de dónde se repite el trabajo y dónde un retraso cuesta clientes. En equipos pequeños con mucho trato directo, ese punto casi siempre está cerca de la agenda, los mensajes y el seguimiento.
              </p>
              <ol className="space-y-4 list-none pl-0">
                {[
                  ['Primera respuesta', 'Registrar y clasificar las consultas que llegan por web, WhatsApp o teléfono para que ninguna se quede sin dueño. Un cliente potencial que espera un día suele haber preguntado ya a otra empresa.'],
                  ['Agenda y recordatorios', 'Confirmar citas, visitas o sesiones sin llamadas repetidas y saber qué hacer cuando alguien no contesta. Sirve igual para una clínica, una academia o una instaladora.'],
                  ['Seguimiento de presupuestos', 'Que cada propuesta enviada tenga fecha de revisión y responsable. Muchas empresas preparan bien el presupuesto y lo pierden en el silencio posterior.'],
                  ['Documentación pendiente', 'Pedir archivos o datos que faltan con mensajes claros y trazabilidad, en lugar de perseguirlos uno a uno por correo.'],
                  ['Traspaso de datos entre herramientas', 'Si alguien copia a mano datos de WhatsApp al calendario, al CRM o a una hoja de cálculo, ese puente manual es un buen candidato: se repite, genera errores y no aporta criterio.'],
                ].map(([title, desc], i) => (
                  <li key={title} className="glass-card p-6 rounded-2xl border-white/10">
                    <span className="text-xs font-mono text-cyber-purple tracking-widest mr-3">{String(i + 1).padStart(2, '0')}</span>
                    <strong className="text-white font-bold">{title}.</strong>{' '}
                    <span className="text-base">{desc}</span>
                  </li>
                ))}
              </ol>
              <h3 className="text-2xl font-black tracking-tight uppercase text-white pt-6">Lo que no conviene automatizar primero</h3>
              <p>
                Los procesos de baja frecuencia, los que cambian cada semana y los que exigen mucha interpretación humana suelen esperar. Si un proceso es confuso cuando se hace a mano, automatizarlo solo lo vuelve confuso más rápido: primero hay que decidir quién responde, qué datos se registran y qué pasa después de cada contacto. Tampoco compensan las automatizaciones «vistosas» que no mueven ningún indicador.
              </p>
              <h3 className="text-2xl font-black tracking-tight uppercase text-white pt-6">Qué medir para saber si ha funcionado</h3>
              <ul className="list-disc pl-6 space-y-2 text-base">
                <li>Tiempo medio hasta la primera respuesta a una consulta.</li>
                <li>Porcentaje de leads o clientes con siguiente paso y responsable asignado.</li>
                <li>Presupuestos abiertos sin seguimiento programado.</li>
                <li>Horas semanales dedicadas a copiar datos entre herramientas.</li>
                <li>Citas, documentos o pagos pendientes detectados tarde.</li>
              </ul>
              <p>
                Conviene anotar estos valores antes de cambiar nada. Si después de unas semanas no mejoran, lo más probable es que se haya automatizado el tramo equivocado o que el proceso no estuviera bien definido. Para elegir con más detalle, la guía sobre{' '}
                <a href="/blog/como-saber-que-proceso-automatizar-primero/" className="text-cyber-purple underline decoration-cyber-purple/50">cómo saber qué proceso automatizar primero</a>{' '}
                resume el criterio en cuatro preguntas (frecuencia, coste del fallo, dependencia de personas y facilidad de implantación), y la{' '}
                <a href="/calculadora-tareas-manuales/" className="text-cyber-purple underline decoration-cyber-purple/50">calculadora de tareas manuales</a>{' '}
                ayuda a estimar cuántas horas al año consume cada tarea.
              </p>
            </div>
          </div>
        </section>

        {/* Presence */}
        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="text-xs font-bold tracking-[0.4em] uppercase text-cyber-purple mb-4">Presencia en Galicia</p>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter uppercase mb-8 leading-tight">
                  Remoto y presencial en toda la comunidad
                </h2>
                <p className="text-lg text-slate-400 font-light leading-relaxed mb-6">
                  La mayor parte del trabajo es en remoto: diagnóstico, diseño, implementación y seguimiento se pueden hacer con la misma calidad sin necesidad de presencia física. Para quien prefiere el trato cara a cara, trabajo con negocios en toda Galicia.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  'A Coruña',
                  'Vigo',
                  'Santiago de Compostela',
                  'Pontevedra',
                  'Ferrol',
                  'Ourense',
                  'Lugo',
                  'Toda Galicia',
                ].map((city) => (
                  <div key={city} className="glass-card p-5 rounded-2xl border-white/10 text-center hover:bg-white/5 transition-all">
                    <span className="text-sm font-bold uppercase tracking-wider text-slate-300">{city}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How KAIRAS works */}
        <section className="py-32 px-6 bg-black/30">
          <div className="max-w-7xl mx-auto">
            <p className="text-xs font-bold tracking-[0.4em] uppercase text-cyber-purple mb-4">Cómo trabajamos</p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter uppercase mb-12 leading-tight max-w-2xl">
              Un diagnóstico para entender tu negocio concreto
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { n: '01', title: 'Primera conversación', desc: 'Entendemos tu negocio, tu operativa actual y dónde está el mayor coste o fricción.' },
                { n: '02', title: 'Diagnóstico operativo', desc: 'Mapeamos los procesos, identificamos los cuellos de botella y definimos qué tiene más impacto si mejora.' },
                { n: '03', title: 'Propuesta a medida', desc: 'Sin soluciones prefabricadas. La propuesta se adapta a tu negocio, tu equipo y tus herramientas.' },
                { n: '04', title: 'Implementación y acompañamiento', desc: 'Ponemos en marcha la solución y hacemos seguimiento hasta que funciona de forma autónoma.' },
              ].map((step) => (
                <div key={step.n} className="flex flex-col gap-4">
                  <div className="w-8 h-8 rounded-full border border-cyber-purple/40 bg-cyber-purple/10 flex items-center justify-center">
                    <span className="text-[9px] font-mono text-cyber-purple tracking-widest">{step.n}</span>
                  </div>
                  <h3 className="text-base font-bold uppercase tracking-wider">{step.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related pages */}
        <section className="py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <p className="text-xs font-bold tracking-[0.4em] uppercase text-slate-500 mb-8">Explora también</p>
            <div className="grid sm:grid-cols-3 gap-4">
              {RELATED.map((page) => (
                <a key={page.href} href={page.href} className="glass-card p-6 rounded-2xl flex items-center justify-between group hover:border-cyber-purple/30 hover:bg-white/5 transition-all border-white/10">
                  <span className="text-sm font-bold uppercase tracking-wider">{page.title}</span>
                  <ArrowRight className="w-4 h-4 text-cyber-purple group-hover:translate-x-1 transition-transform shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-32 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl lg:text-6xl font-black tracking-tighter uppercase mb-8 leading-tight">
              Hablemos de tu negocio en Galicia.<br />
              <span className="text-cyber-purple italic">Y de dónde está perdiendo tiempo.</span>
            </h2>
            <p className="text-lg text-slate-400 font-light mb-12 max-w-xl mx-auto">
              Cuéntame qué tarea se repite cada semana en tu negocio y te diré si merece la pena automatizarla, por dónde empezaría y qué habría que medir.
            </p>
            <a href="/contacto/" className="inline-flex items-center justify-center gap-3 bg-white text-black px-12 py-6 rounded-xl font-black text-sm tracking-widest uppercase hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-105 transition-all">
              Solicitar diagnóstico gratuito
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </section>

      </main>

      <Footer />

      <div className="fixed bottom-6 right-6 z-[110]">
        <a href={`mailto:${CONTACT_EMAIL}`} className="w-16 h-16 bg-white text-black rounded-full shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center justify-center active:scale-95 transition-all" aria-label="Enviar email">
          <MessageCircle size={28} />
        </a>
      </div>
    </div>
  );
};

export default Galicia;
