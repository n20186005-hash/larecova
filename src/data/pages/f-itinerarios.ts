import type { ContentPage } from './types';
import { SRC, SRC_EN } from './sources';

export const pagesItinerarios: ContentPage[] = [
  {
    slug: 'itinerario-1-hora',
    enSlug: 'one-hour-itinerary',
    group: 'F',
    priority: 'P1',
    keyword: 'la recova visita una hora',
    keywordEn: 'la recova one hour visit',
    related: ['horarios', 'que-comprar', 'comida-tipica', 'plaza-de-armas'],
    es: {
      title: 'La Recova en una hora: qué hacer | La Recova La Serena',
      description:
        'Visitar La Recova en una hora: orden para comprar, comer algo y ver el mercado sin prisas. Puntos clave, con la información práctica verificada enlazada.',
      h1: 'La Recova en una hora',
      intro:
        'Si solo tienes una hora, La Recova se recorre con un orden sencillo: entra, mira los puestos, elige una compra o un bocado y sal. Esta página ordena esos pasos y enlaza los datos prácticos que necesitas confirmar antes, porque esta guía no publica horarios ni precios sin verificar.',
      sections: [
        {
          heading: 'Antes de entrar: lo práctico',
          paragraphs: [
            'Revisa el horario del día y cómo llegar. Si vienes en auto, ten resuelto dónde estacionar legalmente antes de acercarte al mercado.',
            'Con esos dos puntos claros, la hora dentro rinde mucho más.'
          ],
          bullets: [
            'Confirma el horario del día.',
            'Resuelve cómo llegar y dónde estacionar.',
            'Define un punto de salida.'
          ],
          note: 'Horarios y aparcamiento: consulta las páginas de información práctica.'
        },
        {
          heading: 'Minuto a minuto, sin rigidez',
          paragraphs: [
            'Empieza por un recorrido rápido de los pasillos para hacerte una idea de la oferta. Después vuelve al puesto que te haya interesado.',
            'Reserva la parte final para comer algo o comprar dulces y papaya, y deja un margen para pagar y salir.'
          ],
          bullets: [
            'Recorrido rápido de pasillos.',
            'Vuelve al puesto que te interese.',
            'Cierra con una comida o una compra dulce.'
          ],
          note: 'Orden orientativo: ajústalo a lo que esté abierto ese día.'
        },
        {
          heading: 'Qué ver aunque vayas rápido',
          paragraphs: [
            'Además de los puestos, mira el edificio y el entorno: el mercado se sitúa en el centro histórico, junto a puntos que citan las fuentes regionales.',
            'Si te sobra algo de tiempo, la Plaza de Armas está a distancia a pie.'
          ],
          bullets: [
            'El edificio y sus pasillos.',
            'El entorno del centro histórico.',
            'La Plaza de Armas, si queda tiempo.'
          ]
        },
        {
          heading: 'Qué confirmar antes de ir',
          paragraphs: [
            'Confirma horario, forma de llegar y si el día tiene alguna condición especial. Esta guía no garantiza que un puesto concreto esté abierto.'
          ],
          note: 'Guía independiente y no oficial.'
        }
      ],
      faq: [
        { q: '¿Se puede visitar La Recova en una hora?', a: 'Sí, con un orden sencillo: recorrido rápido de pasillos, una compra o un bocado y salida. Confirma antes el horario del día.' },
        { q: '¿Qué debería priorizar si voy con prisa?', a: 'Recorre los pasillos primero y luego vuelve al puesto que te interese. Deja el final para comer o comprar algo dulce.' },
        { q: '¿Da tiempo a ver algo más en una hora?', a: 'Con la hora justa, el mercado basta. Si te sobra tiempo, la Plaza de Armas está a distancia a pie en el centro histórico.' },
        { q: '¿Necesito reservar?', a: 'Esta guía no verifica sistema de reservas para el mercado. Confirma con cada local si quieres comer sentado.' }
      ],
      sources: [SRC.turismoLaSerena, SRC.sernaturVida, SRC.maps]
    },
    en: {
      title: 'La Recova in one hour: what to do | La Recova La Serena',
      description:
        'Visiting La Recova in one hour: an order to shop, eat something and see the market without rushing. Key points, with the practical information linked.',
      h1: 'La Recova in one hour',
      intro:
        'If you only have an hour, La Recova is covered with a simple order: go in, look at the stalls, pick a purchase or a bite and leave. This page sets out those steps and links the practical data you need to check first, because this guide publishes no unverified hours or prices.',
      sections: [
        {
          heading: 'Before you go in: the practical part',
          paragraphs: [
            'Check the day’s hours and how to get there. If you come by car, sort out where to park legally before approaching the market.',
            'With those two points clear, the hour inside goes much further.'
          ],
          bullets: [
            'Confirm the day’s hours.',
            'Sort out how to get there and where to park.',
            'Set an exit point.'
          ],
          note: 'Hours and parking: see the practical information pages.'
        },
        {
          heading: 'Minute by minute, without rigidity',
          paragraphs: [
            'Start with a quick walk of the aisles to get a sense of the offer. Then return to the stall that caught your eye.',
            'Save the final part to eat something or buy sweets and papaya, and leave a margin to pay and step out.'
          ],
          bullets: [
            'A quick walk of the aisles.',
            'Return to the stall you like.',
            'Finish with a meal or a sweet purchase.'
          ],
          note: 'A suggested order: adjust it to what is open that day.'
        },
        {
          heading: 'What to see even if you go fast',
          paragraphs: [
            'Besides the stalls, look at the building and its surroundings: the market sits in the historic centre, next to points that regional sources mention.',
            'If you have time left, the Plaza de Armas is within walking distance.'
          ],
          bullets: [
            'The building and its aisles.',
            'The surroundings of the historic centre.',
            'The Plaza de Armas, if time allows.'
          ]
        },
        {
          heading: 'What to check before you go',
          paragraphs: [
            'Confirm hours, how to get there and whether the day has any special condition. This guide does not guarantee that a specific stall is open.'
          ],
          note: 'Independent, non-official guide.'
        }
      ],
      faq: [
        { q: 'Can I visit La Recova in one hour?', a: 'Yes, with a simple order: a quick walk of the aisles, a purchase or a bite, and out. Confirm the day’s hours first.' },
        { q: 'What should I prioritise if I am in a hurry?', a: 'Walk the aisles first, then return to the stall that interests you. Leave the end for eating or buying something sweet.' },
        { q: 'Is there time to see anything else in an hour?', a: 'With just the hour, the market is enough. If you have time left, the Plaza de Armas is within walking distance in the historic centre.' },
        { q: 'Do I need a reservation?', a: 'This guide verifies no booking system for the market. Check with each venue if you want to eat seated.' }
      ],
      sources: [SRC_EN.turismoLaSerena, SRC_EN.sernaturVida, SRC_EN.maps]
    }
  },
  {
    slug: 'itinerario-medio-dia',
    enSlug: 'half-day-itinerary',
    group: 'F',
    priority: 'P1',
    keyword: 'medio día en la serena centro',
    keywordEn: 'half day in la serena centre',
    related: ['que-ver-cerca', 'restaurantes', 'plaza-de-armas', 'museo-arqueologico', 'como-llegar'],
    es: {
      title: 'Medio día en el centro de La Serena desde La Recova | La Recova La Serena',
      description:
        'Medio día en el centro de La Serena partiendo de La Recova: mercado, almuerzo y un punto histórico como la Plaza de Armas o el museo. Qué confirmar antes.',
      h1: 'Medio día en el centro de La Serena desde La Recova',
      intro:
        'Con medio día puedes combinar La Recova con el resto del centro histórico: comprar y almorzar en el mercado, y luego caminar hasta un punto como la Plaza de Armas o el Museo Arqueológico. Esta página ordena ese medio día y enlaza lo práctico, sin fijar horarios ni precios que no estén verificados.',
      sections: [
        {
          heading: 'Estructura del medio día',
          paragraphs: [
            'Reserva la primera parte para La Recova: compras, artesanía y almuerzo. Deja la segunda para un punto del centro a pie.',
            'Con dos bloques claros, el medio día no se desordena aunque algo tarde más de lo previsto.'
          ],
          bullets: [
            'Bloque 1: mercado, compras y almuerzo.',
            'Bloque 2: un punto del centro a pie.',
            'Margen para imprevistos.'
          ],
          note: 'Orden orientativo; ajústalo a los horarios que confirmes.'
        },
        {
          heading: 'Qué incluir en el segundo bloque',
          paragraphs: [
            'La Plaza de Armas es una parada abierta y sencilla. El Museo Arqueológico, en Cordovéz esquina Cienfuegos, es la opción de interior, útil si cambia el tiempo.',
            'Elige uno o dos, no todos: el valor del medio día está en no correr.'
          ],
          bullets: [
            'Plaza de Armas, parada abierta.',
            'Museo Arqueológico, opción de interior.',
            'Uno o dos puntos como máximo.'
          ],
          note: 'Puntos citados por fuentes regionales de turismo.'
        },
        {
          heading: 'Comer y moverse',
          paragraphs: [
            'El mercado reúne restaurantes orientados al visitante, según las fuentes regionales. Revisa la página de restaurantes para elegir según lo que busques.',
            'Para moverte, caminar es lo natural dentro del centro; si vienes de lejos, resuelve el transporte antes de salir.'
          ],
          bullets: [
            'Restaurantes dentro del mercado.',
            'Caminar dentro del centro.',
            'Transporte resuelto si vienes de lejos.'
          ]
        },
        {
          heading: 'Qué confirmar antes de ir',
          paragraphs: [
            'Confirma horarios del mercado y de los puntos del centro, y cómo llegar. Esta guía no verifica tarifas de entrada de ningún punto.'
          ],
          note: 'Guía independiente y no oficial.'
        }
      ],
      faq: [
        { q: '¿Qué se puede hacer en medio día en La Serena?', a: 'Combinar La Recova con un punto del centro: compras y almuerzo en el mercado, y luego la Plaza de Armas o el Museo Arqueológico a pie.' },
        { q: '¿Cuántos puntos del centro caben en medio día?', a: 'Uno o dos como máximo, además del mercado. El valor está en no correr, así que ajusta según el tiempo que dediques a cada uno.' },
        { q: '¿Dónde se come en el plan?', a: 'El mercado reúne restaurantes orientados al visitante según las fuentes regionales. Revisa la página de restaurantes antes de elegir.' },
        { q: '¿Necesito auto para este plan?', a: 'Dentro del centro, caminar es lo natural. Si vienes de lejos, resuelve el transporte antes de salir; esta guía no verifica líneas ni paradas.' }
      ],
      sources: [SRC.sernaturVida, SRC.turismoLaSerena, SRC.chileTravel]
    },
    en: {
      title: 'Half a day in the centre of La Serena from La Recova | La Recova La Serena',
      description:
        'Half a day in the centre of La Serena starting from La Recova: market, lunch and a historic point such as the Plaza de Armas or the museum. What to check first.',
      h1: 'Half a day in the centre of La Serena from La Recova',
      intro:
        'With half a day you can pair La Recova with the rest of the historic centre: shop and have lunch at the market, then walk to a point such as the Plaza de Armas or the archaeological museum. This page orders that half day and links the practical side, without setting unverified hours or prices.',
      sections: [
        {
          heading: 'The shape of the half day',
          paragraphs: [
            'Save the first part for La Recova: shopping, crafts and lunch. Leave the second for a point in the centre on foot.',
            'With two clear blocks, the half day does not fall apart even if something takes longer than expected.'
          ],
          bullets: [
            'Block 1: market, shopping and lunch.',
            'Block 2: one point in the centre on foot.',
            'A margin for the unexpected.'
          ],
          note: 'A suggested order; adjust it to the hours you confirm.'
        },
        {
          heading: 'What to include in the second block',
          paragraphs: [
            'The Plaza de Armas is an open, simple stop. The archaeological museum, at Cordovéz esquina Cienfuegos, is the indoor option, useful if the weather turns.',
            'Choose one or two, not all: the value of half a day is in not rushing.'
          ],
          bullets: [
            'Plaza de Armas, an open stop.',
            'The archaeological museum, the indoor option.',
            'One or two points at most.'
          ],
          note: 'Points mentioned by regional tourism sources.'
        },
        {
          heading: 'Eating and getting around',
          paragraphs: [
            'The market gathers visitor restaurants, according to regional sources. Check the restaurants page to choose by what you want.',
            'To get around, walking is the natural choice inside the centre; if you come from far, sort out transport before setting off.'
          ],
          bullets: [
            'Restaurants inside the market.',
            'Walking inside the centre.',
            'Transport sorted if you come from far.'
          ]
        },
        {
          heading: 'What to check before you go',
          paragraphs: [
            'Confirm the hours of the market and of the central points, and how to get there. This guide verifies no entry fees for any point.'
          ],
          note: 'Independent, non-official guide.'
        }
      ],
      faq: [
        { q: 'What can I do in half a day in La Serena?', a: 'Pair La Recova with a point in the centre: shopping and lunch at the market, then the Plaza de Armas or the archaeological museum on foot.' },
        { q: 'How many central points fit in half a day?', a: 'One or two at most, in addition to the market. The value is in not rushing, so adjust by the time you give each one.' },
        { q: 'Where do you eat in this plan?', a: 'The market gathers visitor restaurants according to regional sources. Check the restaurants page before choosing.' },
        { q: 'Do I need a car for this plan?', a: 'Inside the centre, walking is the natural choice. If you come from far, sort out transport before setting off; this guide verifies no lines or stops.' }
      ],
      sources: [SRC_EN.sernaturVida, SRC_EN.turismoLaSerena, SRC_EN.chileTravel]
    }
  },
  {
    slug: 'itinerario-un-dia',
    enSlug: 'full-day-itinerary',
    group: 'F',
    priority: 'P1',
    keyword: 'un día en la serena desde la recova',
    keywordEn: 'one day in la serena from la recova',
    related: ['centro-historico', 'que-ver-cerca', 'restaurantes', 'como-llegar', 'itinerario-medio-dia'],
    es: {
      title: 'Un día en La Serena desde La Recova | La Recova La Serena',
      description:
        'Un día en La Serena partiendo de La Recova: mañana en el mercado y el centro histórico, tarde con más margen. Estructura del día y qué confirmar antes.',
      h1: 'Un día en La Serena desde La Recova',
      intro:
        'Un día completo permite empezar en La Recova y extender la visita al centro histórico y a otro punto de la ciudad, con margen para comer y descansar. Esta página propone una estructura de día con el mercado como base, sin fijar rutas ni horarios que no estén verificados.',
      sections: [
        {
          heading: 'Cómo repartir el día',
          paragraphs: [
            'Usa la mañana para el mercado y el centro histórico, cuando el paseo a pie es más cómodo. Deja la tarde para un segundo bloque, con menos desplazamiento.',
            'Construye el día alrededor de La Recova, no como una parada suelta más.'
          ],
          bullets: [
            'Mañana: mercado y centro histórico.',
            'Tarde: un segundo bloque con margen.',
            'El mercado como base del día.'
          ],
          note: 'Estructura orientativa; ajústala a los horarios que confirmes.'
        },
        {
          heading: 'El bloque del centro histórico',
          paragraphs: [
            'Si te quedas en el centro, caben la Plaza de Armas, el Museo Arqueológico y los templos que cita el portal regional de turismo.',
            'Confirma el horario de cada uno: no todos abren el mismo día ni a la misma hora.'
          ],
          bullets: [
            'Plaza de Armas.',
            'Museo Arqueológico.',
            'Iglesias citadas por fuentes regionales.'
          ],
          note: 'Puntos citados por fuentes de turismo regionales.'
        },
        {
          heading: 'Si sales del centro',
          paragraphs: [
            'Para un día completo puedes sumar otro sector de la ciudad, pero eso exige resolver el transporte. Esta guía no verifica líneas de bus ni paradas.',
            'Si no quieres complicarte con desplazamientos, profundiza en el propio centro en lugar de ampliar el radio.'
          ],
          bullets: [
            'Ampliar el radio exige transporte resuelto.',
            'Sin desplazamientos, profundiza en el centro.',
            'Esta guía no verifica líneas ni paradas.'
          ]
        },
        {
          heading: 'Qué confirmar antes de ir',
          paragraphs: [
            'Confirma horarios, forma de llegar y si algún punto abre ese día. Reserva tiempo para comer y descansar, no solo para visitar.'
          ],
          note: 'Guía independiente y no oficial.'
        }
      ],
      faq: [
        { q: '¿Cómo organizo un día completo en La Serena desde La Recova?', a: 'Mañana en el mercado y el centro histórico, y tarde con un segundo bloque y más margen. El mercado funciona como base del día.' },
        { q: '¿Qué veo en el centro histórico?', a: 'La Plaza de Armas, el Museo Arqueológico y los templos citados por el portal regional de turismo. Confirma el horario de cada uno antes de ir.' },
        { q: '¿Necesito ir a otros sectores de la ciudad?', a: 'No es obligatorio. Si no quieres resolver transporte, puedes profundizar en el propio centro en lugar de ampliar el radio.' },
        { q: '¿Esta guía incluye rutas de bus?', a: 'No. Esta guía no verifica líneas ni paradas; confirma tu transporte con el operador o una app antes de viajar.' }
      ],
      sources: [SRC.chileTravel, SRC.sernaturVida, SRC.sernaturPatrimonio, SRC.turismoLaSerena]
    },
    en: {
      title: 'A day in La Serena from La Recova | La Recova La Serena',
      description:
        'A day in La Serena starting from La Recova: morning at the market and the historic centre, afternoon with more room. The shape of the day and what to check first.',
      h1: 'A day in La Serena from La Recova',
      intro:
        'A full day lets you start at La Recova and extend the visit to the historic centre and another point of the city, with room to eat and rest. This page suggests a shape for the day with the market as its base, without setting unverified routes or hours.',
      sections: [
        {
          heading: 'How to split the day',
          paragraphs: [
            'Use the morning for the market and the historic centre, when the walk is more comfortable. Leave the afternoon for a second block with less moving around.',
            'Build the day around La Recova, not as one more stop along the way.'
          ],
          bullets: [
            'Morning: market and historic centre.',
            'Afternoon: a second block with room.',
            'The market as the base of the day.'
          ],
          note: 'A suggested shape; adjust it to the hours you confirm.'
        },
        {
          heading: 'The historic-centre block',
          paragraphs: [
            'If you stay in the centre, the Plaza de Armas, the archaeological museum and the churches that the regional tourism portal mentions all fit.',
            'Confirm each one’s hours: they do not all open on the same day or at the same time.'
          ],
          bullets: [
            'Plaza de Armas.',
            'The archaeological museum.',
            'Churches mentioned by regional sources.'
          ],
          note: 'Points mentioned by regional tourism sources.'
        },
        {
          heading: 'If you leave the centre',
          paragraphs: [
            'For a full day you can add another part of the city, but that requires sorting out transport. This guide verifies no bus lines or stops.',
            'If you would rather avoid the moving around, go deeper into the centre instead of widening the radius.'
          ],
          bullets: [
            'Widening the radius needs transport sorted.',
            'With no moving around, go deeper into the centre.',
            'This guide verifies no lines or stops.'
          ]
        },
        {
          heading: 'What to check before you go',
          paragraphs: [
            'Confirm hours, how to get there and whether any point opens that day. Leave time to eat and rest, not only to visit.'
          ],
          note: 'Independent, non-official guide.'
        }
      ],
      faq: [
        { q: 'How do I plan a full day in La Serena from La Recova?', a: 'Morning at the market and the historic centre, and an afternoon with a second block and more room. The market works as the base of the day.' },
        { q: 'What do I see in the historic centre?', a: 'The Plaza de Armas, the archaeological museum and the churches mentioned by the regional tourism portal. Confirm each one’s hours before going.' },
        { q: 'Do I need to go to other parts of the city?', a: 'Not necessarily. If you would rather not sort out transport, you can go deeper into the centre instead of widening the radius.' },
        { q: 'Does this guide include bus routes?', a: 'No. This guide verifies no lines or stops; confirm your transport with the operator or an app before travelling.' }
      ],
      sources: [SRC_EN.chileTravel, SRC_EN.sernaturVida, SRC_EN.sernaturPatrimonio, SRC_EN.turismoLaSerena]
    }
  },
  {
    slug: 'visita-en-familia',
    enSlug: 'family-visit',
    group: 'F',
    priority: 'P2',
    keyword: 'la recova con niños',
    keywordEn: 'la recova with kids',
    related: ['comer-con-ninos', 'accesibilidad', 'que-comprar', 'museo-arqueologico'],
    es: {
      title: 'La Recova con niños: cómo organizar la visita | La Recova La Serena',
      description:
        'Visitar La Recova con niños: menos caminata, paradas para comer y descanso, y un plan B de interior. Qué tener en cuenta y qué confirmar antes de ir.',
      h1: 'La Recova con niños',
      intro:
        'Con niños, la clave en La Recova es reducir la caminata y tener resueltas las paradas de comida y descanso. El mercado reúne restaurantes y puestos de dulces, según las fuentes regionales, y está en el centro histórico, cerca de un museo para cambiar de plan. Esta guía no verifica zonas de juego ni servicios infantiles.',
      sections: [
        {
          heading: 'Menos caminata, más paradas',
          paragraphs: [
            'Plantea la visita por bloques cortos y con descansos. El mercado se recorre a pie, así que conviene no encadenar demasiadas paradas seguidas.',
            'Define un punto de encuentro por si alguien se separa entre los pasillos.'
          ],
          bullets: [
            'Bloques cortos con descansos.',
            'Un punto de encuentro acordado.',
            'Sin encadenar demasiadas paradas.'
          ],
          note: 'Esta guía no verifica servicios específicos para familias.'
        },
        {
          heading: 'Comer con niños',
          paragraphs: [
            'El mercado reúne restaurantes orientados al visitante. Revisa la página de comer con niños para elegir según lo que necesites.',
            'Los dulces y la papaya son compras fáciles para una pausa, pero ajusta cantidades a lo que aguanten.'
          ],
          bullets: [
            'Restaurantes dentro del mercado.',
            'Dulces y papaya para una pausa.',
            'Elige según lo que necesites.'
          ]
        },
        {
          heading: 'Un plan B de interior',
          paragraphs: [
            'Si el tiempo cambia o los niños se cansan, el Museo Arqueológico, en Cordovéz esquina Cienfuegos, es una opción de interior cerca del mercado.',
            'Confirma que abre ese día antes de contar con él como plan B.'
          ],
          bullets: [
            'Museo Arqueológico como plan B.',
            'Opción de interior cerca del mercado.',
            'Confirma su apertura ese día.'
          ],
          note: 'Mención según fuentes regionales.'
        },
        {
          heading: 'Qué confirmar antes de ir',
          paragraphs: [
            'Confirma horario, accesibilidad del tramo que harás y si hay servicios que necesites. Esta guía no verifica cambiadores, zonas de juego ni menús infantiles.'
          ],
          note: 'Guía independiente y no oficial.'
        }
      ],
      faq: [
        { q: '¿Es La Recova un buen plan con niños?', a: 'Puede serlo si reduces la caminata y resuelves las paradas de comida y descanso. El mercado está en el centro y tiene restaurantes según las fuentes regionales.' },
        { q: '¿Dónde comemos con niños?', a: 'El mercado reúne restaurantes orientados al visitante. Revisa la página de comer con niños antes de elegir.' },
        { q: '¿Qué hacemos si los niños se cansan?', a: 'El Museo Arqueológico, cerca del mercado, es una opción de interior. Confirma que abre ese día antes de contar con él.' },
        { q: '¿Hay zonas de juego o servicios infantiles?', a: 'Esta guía no verifica zonas de juego, cambiadores ni menús infantiles. Consulta cada local antes de ir con niños pequeños.' }
      ],
      sources: [SRC.turismoLaSerena, SRC.sernaturVida, SRC.maps]
    },
    en: {
      title: 'La Recova with children: how to plan the visit | La Recova La Serena',
      description:
        'Visiting La Recova with children: less walking, stops for food and rest, and an indoor plan B. What to keep in mind and what to check before going.',
      h1: 'La Recova with children',
      intro:
        'With children, the key at La Recova is to reduce the walking and have the food and rest stops sorted. The market gathers restaurants and sweet stalls, according to regional sources, and sits in the historic centre, near a museum for a change of plan. This guide verifies no play areas or child services.',
      sections: [
        {
          heading: 'Less walking, more stops',
          paragraphs: [
            'Plan the visit in short blocks with breaks. The market is covered on foot, so it is best not to chain too many stops together.',
            'Set a meeting point in case someone gets separated among the aisles.'
          ],
          bullets: [
            'Short blocks with breaks.',
            'An agreed meeting point.',
            'No chaining too many stops.'
          ],
          note: 'This guide verifies no specific services for families.'
        },
        {
          heading: 'Eating with children',
          paragraphs: [
            'The market gathers visitor restaurants. Check the eating with kids page to choose by what you need.',
            'Sweets and papaya are easy purchases for a pause, but match the amounts to what they can handle.'
          ],
          bullets: [
            'Restaurants inside the market.',
            'Sweets and papaya for a pause.',
            'Choose by what you need.'
          ]
        },
        {
          heading: 'An indoor plan B',
          paragraphs: [
            'If the weather turns or the children get tired, the archaeological museum, at Cordovéz esquina Cienfuegos, is an indoor option near the market.',
            'Confirm it opens that day before relying on it as plan B.'
          ],
          bullets: [
            'The archaeological museum as plan B.',
            'An indoor option near the market.',
            'Confirm it opens that day.'
          ],
          note: 'Mentioned per regional sources.'
        },
        {
          heading: 'What to check before you go',
          paragraphs: [
            'Confirm hours, the accessibility of the stretch you will walk and any services you need. This guide verifies no baby-changing, play areas or kids’ menus.'
          ],
          note: 'Independent, non-official guide.'
        }
      ],
      faq: [
        { q: 'Is La Recova a good plan with children?', a: 'It can be if you reduce the walking and sort out the food and rest stops. The market is in the centre and has restaurants according to regional sources.' },
        { q: 'Where do we eat with children?', a: 'The market gathers visitor restaurants. Check the eating with kids page before choosing.' },
        { q: 'What do we do if the children get tired?', a: 'The archaeological museum, near the market, is an indoor option. Confirm it opens that day before relying on it.' },
        { q: 'Are there play areas or child services?', a: 'This guide verifies no play areas, baby-changing or kids’ menus. Check with each venue before going with small children.' }
      ],
      sources: [SRC_EN.turismoLaSerena, SRC_EN.sernaturVida, SRC_EN.maps]
    }
  },
  {
    slug: 'visita-en-dia-de-lluvia',
    enSlug: 'rainy-day-visit',
    group: 'F',
    priority: 'P2',
    keyword: 'qué hacer en la serena con lluvia',
    keywordEn: 'what to do in la serena when it rains',
    related: ['museo-arqueologico', 'centro-historico', 'horarios', 'comer-con-ninos'],
    es: {
      title: 'Qué hacer en La Serena con lluvia: visita a La Recova | La Recova La Serena',
      description:
        'Qué hacer en La Serena con lluvia: La Recova como parada cubierta y el Museo Arqueológico como opción de interior. Qué confirmar antes de salir.',
      h1: 'Qué hacer en La Serena con lluvia: La Recova',
      intro:
        'Con lluvia, la visita cambia: el mercado ofrece un recorrido cubierto, con puestos y restaurantes, y el Museo Arqueológico, cerca del centro, es una opción de interior. Esta página evita vender paseos al aire libre como plan para todo tiempo y se centra en lo que puedes hacer bajo techo.',
      sections: [
        {
          heading: 'Por qué La Recova funciona con lluvia',
          paragraphs: [
            'El mercado es un recorrido cubierto con puestos y restaurantes orientados al visitante, según las fuentes regionales, así que puedes comprar y comer sin estar a la intemperie.',
            'Aun así, no todo el mercado está necesariamente cubierto: confirma el tramo que harás si la lluvia es fuerte.'
          ],
          bullets: [
            'Recorrido cubierto con puestos.',
            'Restaurantes dentro del mercado.',
            'Confirma el tramo si llueve fuerte.'
          ],
          note: 'Esta guía no garantiza que todo el recinto esté cubierto.'
        },
        {
          heading: 'La opción de interior del centro',
          paragraphs: [
            'El Museo Arqueológico de La Serena, en Cordovéz esquina Cienfuegos, es una actividad de interior cerca del mercado.',
            'Confirma que abre ese día antes de contar con él: no todos los museos abren todos los días.'
          ],
          bullets: [
            'Museo Arqueológico en el centro.',
            'Actividad de interior.',
            'Confirma su apertura ese día.'
          ],
          note: 'Mención según fuentes regionales.'
        },
        {
          heading: 'Qué no prometer con lluvia',
          paragraphs: [
            'Los paseos al aire libre, como la Plaza de Armas o las caminatas por el centro, no son planes garantizados con lluvia.',
            'Si el día se despeja, puedes sumarlos después del mercado; si no, quédate en lo cubierto.'
          ],
          bullets: [
            'La plaza y los paseos son al aire libre.',
            'No los des por garantizados con lluvia.',
            'Súmalos solo si el día se despeja.'
          ]
        },
        {
          heading: 'Qué confirmar antes de salir',
          paragraphs: [
            'Confirma el horario del mercado y del museo, y cómo llegar sin caminar de más. Esta guía no verifica estado de calles ni transporte ese día.'
          ],
          note: 'Guía independiente y no oficial.'
        }
      ],
      faq: [
        { q: '¿Qué puedo hacer en La Serena si llueve?', a: 'La Recova ofrece un recorrido cubierto con puestos y restaurantes, y el Museo Arqueológico, cerca del centro, es una opción de interior. Confirma que abren ese día.' },
        { q: '¿Todo el mercado está cubierto?', a: 'No se garantiza que todo el recinto lo esté. Si la lluvia es fuerte, confirma el tramo que vas a recorrer.' },
        { q: '¿Puedo visitar la Plaza de Armas con lluvia?', a: 'Es un espacio al aire libre, así que no es un plan garantizado con lluvia. Súmalo solo si el día se despeja.' },
        { q: '¿Los museos abren todos los días?', a: 'No necesariamente. Confirma el horario del Museo Arqueológico antes de contar con él como plan de interior.' }
      ],
      sources: [SRC.turismoLaSerena, SRC.sernaturPatrimonio, SRC.maps]
    },
    en: {
      title: 'What to do in La Serena when it rains: a visit to La Recova | La Recova La Serena',
      description:
        'What to do in La Serena when it rains: La Recova as a covered stop and the archaeological museum as an indoor option. What to check before heading out.',
      h1: 'What to do in La Serena when it rains: La Recova',
      intro:
        'When it rains, the visit changes: the market offers a covered walk with stalls and restaurants, and the archaeological museum, near the centre, is an indoor option. This page avoids selling outdoor walks as an all-weather plan and focuses on what you can do under a roof.',
      sections: [
        {
          heading: 'Why La Recova works when it rains',
          paragraphs: [
            'The market is a covered walk with stalls and visitor restaurants, according to regional sources, so you can shop and eat without being out in the open.',
            'Even so, not all of the market is necessarily covered: check the stretch you will walk if the rain is heavy.'
          ],
          bullets: [
            'A covered walk with stalls.',
            'Restaurants inside the market.',
            'Check the stretch if it rains hard.'
          ],
          note: 'This guide does not guarantee that the whole site is covered.'
        },
        {
          heading: 'The centre’s indoor option',
          paragraphs: [
            'The Museo Arqueológico de La Serena, at Cordovéz esquina Cienfuegos, is an indoor activity near the market.',
            'Confirm it opens that day before relying on it: not every museum opens every day.'
          ],
          bullets: [
            'The archaeological museum in the centre.',
            'An indoor activity.',
            'Confirm it opens that day.'
          ],
          note: 'Mentioned per regional sources.'
        },
        {
          heading: 'What not to promise when it rains',
          paragraphs: [
            'Outdoor walks, such as the Plaza de Armas or strolls through the centre, are not guaranteed plans when it rains.',
            'If the day clears, you can add them after the market; if not, stay with what is covered.'
          ],
          bullets: [
            'The square and the walks are outdoors.',
            'Do not count on them when it rains.',
            'Add them only if the day clears.'
          ]
        },
        {
          heading: 'What to check before heading out',
          paragraphs: [
            'Confirm the hours of the market and the museum, and how to get there without walking too much. This guide verifies no street conditions or transport that day.'
          ],
          note: 'Independent, non-official guide.'
        }
      ],
      faq: [
        { q: 'What can I do in La Serena if it rains?', a: 'La Recova offers a covered walk with stalls and restaurants, and the archaeological museum, near the centre, is an indoor option. Confirm they open that day.' },
        { q: 'Is the whole market covered?', a: 'It is not guaranteed that the whole site is. If the rain is heavy, check the stretch you are going to walk.' },
        { q: 'Can I visit the Plaza de Armas in the rain?', a: 'It is an outdoor space, so it is not a guaranteed plan when it rains. Add it only if the day clears.' },
        { q: 'Do museums open every day?', a: 'Not necessarily. Confirm the archaeological museum’s hours before relying on it as an indoor plan.' }
      ],
      sources: [SRC_EN.turismoLaSerena, SRC_EN.sernaturPatrimonio, SRC_EN.maps]
    }
  }
];
