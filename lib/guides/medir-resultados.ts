import type { BlogGuideData } from '../guideTypes';

const guide: BlogGuideData = {
  key: 'blog-medir-resultados-automatizacion',
  slug: 'medir-resultados-automatizacion-pymes',
  title: 'Cómo medir si una automatización funciona: línea base, indicadores y revisión a 90 días',
  seoTitle: 'Cómo medir el resultado de una automatización',
  description: 'Qué medir antes y después de automatizar un proceso, cómo tomar la línea base sin herramientas caras, qué indicadores sirven en una pyme y cuándo una automatización debe corregirse o apagarse.',
  listDesc: 'Línea base, cinco tipos de indicador, plantilla de seguimiento, errores al medir y cuándo corregir o apagar una automatización.',
  tags: ['Guía', 'Medición', 'Procesos'],
  keywords: ['medir automatización', 'indicadores automatización pyme', 'resultados automatización', 'kpi automatización procesos', 'evaluar automatización'],
  published: '2026-11-22T00:00:00+01:00',
  updated: '2026-11-22',
  answer:
    'Para saber si una automatización funciona hay que medir el mismo proceso antes y después, con los mismos criterios. Se anotan dos o tres semanas de línea base (volumen, tiempo dedicado, tiempo de respuesta y errores), se fija un objetivo concreto y se revisa a los 30 y a los 90 días. Si el indicador no mejora, se corrige el flujo o se apaga.',
  body: `## Por qué tantas automatizaciones «funcionan» y nadie sabe si sirven

Es habitual que una pyme ponga en marcha una automatización, compruebe que los mensajes salen o que los datos llegan al CRM, y dé el trabajo por terminado. Eso demuestra que el flujo **se ejecuta**, no que **mejore el negocio**. Un recordatorio puede enviarse perfectamente y no reducir ninguna ausencia; un formulario puede llegar al CRM y que nadie llame antes que la semana pasada.

Medir no exige un cuadro de mando ni herramientas de analítica. Exige tres cosas: saber cómo estaba el proceso antes, decidir qué debería cambiar y volver a mirarlo en una fecha fijada.

## Paso 1: toma la línea base antes de tocar nada

La línea base es la foto del proceso tal como funciona hoy. Sin ella, cualquier comparación posterior es una impresión. Lo más práctico es registrar **dos o tres semanas** de actividad normal, evitando periodos atípicos (vacaciones, campañas, cierres de trimestre).

Qué anotar como mínimo:

| Dato | Cómo obtenerlo sin herramientas especiales |
| --- | --- |
| Volumen | Cuántas consultas, citas, presupuestos o documentos pasan por el proceso cada semana. Suele estar en el correo, el CRM, la agenda o el historial de WhatsApp. |
| Tiempo dedicado | Minutos por caso multiplicados por el volumen. Basta con cronometrar 10-15 casos reales y hacer la media. |
| Tiempo de respuesta o de ciclo | Cuánto pasa desde que entra la consulta hasta la primera respuesta, o desde la solicitud hasta el presupuesto enviado. |
| Errores y olvidos | Casos que se quedaron sin respuesta, datos mal copiados, citas no confirmadas, presupuestos sin seguimiento. |
| Resultado de negocio | Lo que el proceso debería producir: citas asistidas, presupuestos aceptados, cobros a tiempo. |

Si una cifra no se puede obtener, anótalo también. Descubrir que nadie sabe cuántos presupuestos se envían al mes ya es un hallazgo: probablemente el primer paso no sea automatizar, sino [documentar el proceso](/blog/documentar-procesos-pyme-sin-complicarse/).

Para convertir el tiempo en dinero puedes usar la [calculadora de tareas manuales](/calculadora-tareas-manuales/), que estima horas y coste anual a partir de la frecuencia y los minutos por tarea.

## Paso 2: elige pocos indicadores y de varios tipos

Un error frecuente es medir solo lo que la herramienta enseña por defecto (mensajes enviados, ejecuciones correctas). Para saber si el cambio merece la pena conviene combinar cinco tipos de indicador, eligiendo uno o dos de cada tipo como máximo:

| Tipo | Pregunta que responde | Ejemplos |
| --- | --- | --- |
| Eficiencia | ¿Cuesta menos trabajo? | Minutos por caso, horas semanales dedicadas, casos que ya no requieren intervención |
| Velocidad | ¿Llega antes? | Tiempo hasta la primera respuesta, días desde la solicitud hasta el presupuesto |
| Calidad | ¿Hay menos errores? | Datos incompletos, duplicados, casos sin responsable, correcciones manuales |
| Resultado | ¿Mejora el negocio? | Tasa de asistencia a citas, presupuestos aceptados, cobros dentro de plazo |
| Experiencia | ¿Molesta o ayuda? | Quejas, respuestas del tipo «ya os lo dije», bajas de comunicaciones, opinión del equipo |

La experiencia es la más olvidada. Una automatización puede ahorrar tiempo y, a la vez, irritar a los clientes con mensajes repetidos o impersonales. En la guía sobre [cuándo ayudan y cuándo molestan los mensajes automáticos](/blog/mensajes-automaticos-clientes-cuando-ayudan-molestan/) hay señales concretas para detectarlo.

## Paso 3: fija el objetivo y la fecha de revisión

Antes de lanzar el flujo, escribe en una frase qué esperas que cambie y cuándo lo vas a comprobar. Por ejemplo: «Que ninguna consulta web espere más de 4 horas laborables a la primera respuesta, revisado a los 30 y a los 90 días».

Un objetivo útil cumple tres condiciones:

1. **Es comparable con la línea base**: usa la misma unidad y la misma forma de contar.
2. **Tiene una fecha**: sin fecha, la revisión no ocurre.
3. **Tiene un umbral de decisión**: qué resultado significa «seguir», «corregir» o «apagar».

## Paso 4: revisa a los 30 y a los 90 días

**A los 30 días** se comprueba sobre todo que el flujo hace lo que debe: no hay casos perdidos, los datos llegan completos y el equipo lo está usando. Es pronto para juzgar resultados de negocio, pero no para detectar fallos de diseño.

**A los 90 días** ya hay volumen suficiente para comparar con la línea base. En esta revisión conviene mirar también lo que no se esperaba: tareas nuevas que ha generado la automatización, excepciones que se resuelven a mano o personas que la evitan.

| Resultado a los 90 días | Qué hacer |
| --- | --- |
| Mejora clara y sin efectos secundarios | Mantener, documentar y pasar al [mantenimiento habitual](/blog/mantenimiento-automatizaciones-ia-pymes/). |
| Mejora parcial | Buscar el tramo que falla: datos de entrada, excepciones, mensajes o falta de responsable. |
| Sin cambios | Revisar si se automatizó el paso equivocado o si el problema estaba en el proceso y no en la ejecución. |
| Empeora algo importante | Volver al procedimiento anterior mientras se rediseña. Apagar un flujo es una decisión válida. |

## Ejemplo ilustrativo (hipotético)

> Ejemplo construido para explicar el método. Las cifras no corresponden a ningún cliente real.

Una academia recibe consultas por formulario web y WhatsApp. Durante tres semanas anota cada consulta en una hoja y obtiene esta línea base: unas 40 consultas semanales, una primera respuesta media de 26 horas y 6 consultas por semana que nadie contesta. Recepción dedica alrededor de 5 horas semanales a copiar datos al listado de interesados.

Se automatiza el registro de la consulta, una respuesta inicial con la información básica y el aviso a la persona responsable. El objetivo: primera respuesta por debajo de 4 horas laborables y ninguna consulta sin contestar.

A los 30 días la respuesta media ha bajado, pero aparecen consultas duplicadas cuando alguien escribe por los dos canales. Se corrige la regla de duplicados. A los 90 días se compara con la línea base y, además, se mira cuántas consultas acabaron en matrícula. Si el tiempo de respuesta mejora pero las matrículas no, el siguiente cuello de botella está después de la primera respuesta, en el seguimiento.

## Errores habituales al medir

- **Cambiar varias cosas a la vez.** Si a la vez se automatiza, se cambia el precio y se lanza una campaña, no sabrás qué ha producido el efecto.
- **Medir solo la herramienta.** «Se enviaron 300 recordatorios» no dice nada sobre ausencias.
- **Comparar periodos distintos.** Septiembre y agosto no son comparables en una academia ni en una clínica.
- **No contar el trabajo nuevo.** Revisar la cola de excepciones o corregir clasificaciones también es tiempo dedicado.
- **Olvidar el coste de mantener.** Licencias, consumo de IA y revisiones forman parte del resultado. La guía sobre [cuánto cuesta automatizar y cómo calcular el ROI](/blog/cuanto-cuesta-automatizar-procesos-pyme/) detalla cómo incluirlos.
- **Dar por buena la opinión sin datos**, o al revés, ignorar que el equipo no usa el sistema aunque los números parezcan correctos.

## Plantilla de seguimiento

Una hoja de cálculo con estas columnas es suficiente para la mayoría de procesos:

| Campo | Contenido |
| --- | --- |
| Proceso | Nombre corto, por ejemplo «Consultas web → primera respuesta» |
| Responsable | Persona que revisa los datos |
| Indicador | Qué se mide y cómo se cuenta |
| Línea base | Valor medio de las semanas previas y periodo medido |
| Objetivo | Valor esperado y fecha |
| Día 30 | Valor y observaciones |
| Día 90 | Valor y observaciones |
| Decisión | Mantener, corregir o apagar, con el motivo |

## Cuándo no merece la pena medir con tanto detalle

Si la tarea es pequeña, ocurre pocas veces al mes y automatizarla cuesta muy poco, una comprobación sencilla a las pocas semanas es suficiente. El método completo tiene sentido cuando el proceso toca clientes, dinero o datos sensibles, o cuando la automatización tiene un coste recurrente apreciable.

> Una automatización no está terminada cuando funciona, sino cuando se ha comprobado que mejora algo que importaba. Si no sabes qué mirar a los 90 días, todavía no está claro para qué se hizo.

Si estás decidiendo por dónde empezar, la guía sobre [cómo saber qué proceso automatizar primero](/blog/como-saber-que-proceso-automatizar-primero/) ayuda a elegir un proceso con volumen suficiente para que la medición tenga sentido. En los proyectos de [automatización de procesos](/automatizacion-procesos/) de KAIRAS, la línea base y los indicadores se acuerdan antes de implementar.`,
  faq: [
    {
      q: '¿Cuánto tiempo hay que esperar para saber si una automatización funciona?',
      a: 'A los 30 días se puede comprobar que el flujo hace lo previsto y que el equipo lo usa. Para comparar resultados con la situación anterior conviene esperar unos 90 días, o el tiempo necesario para que el proceso acumule un volumen comparable al de la línea base.',
    },
    {
      q: '¿Qué indicadores debe medir una pyme después de automatizar?',
      a: 'Uno o dos de cada tipo: eficiencia (tiempo dedicado), velocidad (tiempo de respuesta o de ciclo), calidad (errores y olvidos), resultado de negocio (citas asistidas, presupuestos aceptados, cobros) y experiencia del cliente y del equipo.',
    },
    {
      q: '¿Cómo tomo la línea base si no tengo datos?',
      a: 'Registrando dos o tres semanas de actividad normal en una hoja sencilla: cuántos casos entran, cuánto se tarda en cada uno cronometrando una muestra, cuánto pasa hasta la respuesta y qué casos se pierden o tienen errores.',
    },
    {
      q: '¿Cuándo conviene apagar una automatización?',
      a: 'Cuando a los 90 días no mejora el indicador que justificaba el proyecto y la corrección no es sencilla, o cuando empeora algo importante, como la experiencia del cliente o la calidad de los datos. Volver al procedimiento anterior mientras se rediseña es una decisión razonable.',
    },
  ],
  related: [
    { href: '/blog/cuanto-cuesta-automatizar-procesos-pyme/', label: 'Cuánto cuesta automatizar y cómo calcular el ROI' },
    { href: '/blog/mantenimiento-automatizaciones-ia-pymes/', label: 'Mantenimiento de automatizaciones' },
    { href: '/calculadora-tareas-manuales/', label: 'Calculadora de tareas manuales' },
  ],
  ctaEyebrow: '¿Quieres saber qué medir antes de automatizar un proceso?',
  ctaLabel: 'Revisar mi proceso',
};

export default guide;
