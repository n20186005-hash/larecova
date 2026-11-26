import type { ContentPage } from './types';
import { SRC, SRC_EN } from './sources';

export const pagesVisita: ContentPage[] = [
  {
    slug: 'horarios',
    enSlug: 'opening-hours',
    group: 'A',
    priority: 'P0',
    keyword: 'la recova horario',
    keywordEn: 'la recova opening hours',
    related: ['como-llegar', 'visitar-domingo', 'visitar-feriados', 'mejor-hora-para-visitar'],
    es: {
      title: 'La Recova horario: qué dicen las fuentes | La Recova La Serena',
      description:
        'Horario de La Recova de La Serena comparado por fuente y con fecha: Maps, SERNATUR y un reporte de 2026. Qué conviene confirmar antes de ir.',
      h1: 'Horario de La Recova',
      intro:
        'No existe un único horario confirmado de La Recova: las fuentes publicadas no coinciden entre sí. Aquí se muestran juntas, con su fecha, para que compares tu día. El horario del edificio tampoco garantiza que cada puesto esté atendiendo durante toda la franja.',
      sections: [
        {
          heading: 'Por qué no hay una sola respuesta',
          paragraphs: [
            'La Recova reúne puestos distintos dentro de un mismo edificio. Cada local decide cuándo abrir, y un mercado no funciona como una tienda única con una sola puerta.',
            'Por eso esta guía no publica “el” horario. Publica lo que dice cada fuente, con la fecha en que lo dice, y te deja decidir con tu fecha en la mano.'
          ],
          note: 'Horario del edificio y horario de cada puesto son cosas distintas.'
        },
        {
          heading: 'Los horarios publicados, con su fecha',
          paragraphs: ['Estos son los datos disponibles, tal como aparecen en cada fuente.'],
          bullets: [
            'Google Maps: 10:00–19:00 entre el 26 y el 30 de octubre de 2026; aviso de feriado el sábado 31 de octubre y “cerrado” con aviso de Día de Todos los Santos el domingo 1 de noviembre de 2026.',
            'SERNATUR Coquimbo, página Vida Urbana (sin fecha de actualización visible): martes a viernes 10:30–19:00; sábado y domingo 10:30–14:30.',
            'Reporte de viajero regional de junio de 2026: martes a viernes 10:30–18:00; sábado 10:30–14:30.'
          ],
          note: 'Las tres fuentes tienen alcances y fechas distintos; ninguna es un horario permanente.'
        },
        {
          heading: 'Horario del mercado y horario de los restaurantes',
          paragraphs: [
            'Las fuentes de turismo regional describen restaurantes para visitantes dentro de La Recova. Esos locales fijan su propia atención, que puede ser más corta que la del edificio.',
            'Si tu plan depende de comer en un local concreto, no basta con saber la franja del mercado: conviene preguntar por ese local.'
          ],
          bullets: [
            'Mercado: franja del edificio según la fuente que consultes.',
            'Restaurantes: atención propia de cada cocina.',
            'Papaya en almíbar: producto característico citado por el turismo regional.'
          ]
        },
        {
          heading: 'Cómo usar esta información el día de tu visita',
          paragraphs: [
            'Elige primero el día y luego revisa si tu plan depende de comprar, comer o solo recorrer. Un domingo o un feriado cambia más cosas que un martes.',
            'Si vas por un producto o un local específico, confírmalo esa misma semana. Esta guía no garantiza acceso ni servicio.'
          ],
          note: 'Guía independiente y no oficial; no representa a la Municipalidad de La Serena ni a los locatarios.'
        }
      ],
      faq: [
        { q: '¿La Recova abre todos los días?', a: 'No hay una respuesta única verificada. Las fuentes publicadas difieren y algunas mencionan domingos con horario corto o cerrado por festivo. Revisa la tabla con fechas y confirma tu día concreto.' },
        { q: '¿A qué hora abre y cierra?', a: 'Depende de la fuente: Google Maps mostró 10:00–19:00 en una semana de octubre de 2026, mientras que una página regional de SERNATUR indica martes a viernes desde las 10:30. Compara las dos franjas antes de salir.' },
        { q: '¿El cierre del domingo 1 de noviembre significa que nunca abre los domingos?', a: 'No. Ese domingo coincidía con el Día de Todos los Santos. Un aviso puntual de festivo no demuestra una regla para todos los domingos del año.' },
        { q: '¿Los restaurantes de dentro abren en el mismo horario?', a: 'Cada cocina fija su propia atención. El horario del edificio no garantiza que un restaurante concreto esté sirviendo durante toda la franja.' }
      ],
      sources: [SRC.maps, SRC.sernaturVida, SRC.turismoLaSerena]
    },
    en: {
      title: 'La Recova opening hours: what each source says | La Recova La Serena',
      description:
        'La Recova opening hours in La Serena compared by source and date — Google Maps, SERNATUR and a 2026 report — and what to confirm before you go.',
      h1: 'La Recova opening hours',
      intro:
        'There is no single confirmed set of opening hours for La Recova: the published sources disagree. This page puts them side by side, with dates, so you can check your own day. The building’s hours also do not guarantee that every stall is serving for the whole slot.',
      sections: [
        {
          heading: 'Why there is no single answer',
          paragraphs: [
            'La Recova holds different stalls under one roof. Each one decides when to open, and a market does not work like a single shop with one door.',
            'So this guide does not print “the” opening hours. It prints what each source says, with the date it says it, and leaves the decision to you and your date.'
          ],
          note: 'Building hours and individual stall hours are two different things.'
        },
        {
          heading: 'The published hours, with their dates',
          paragraphs: ['These are the available figures, exactly as each source presents them.'],
          bullets: [
            'Google Maps: 10:00–19:00 for 26–30 October 2026, a holiday notice on Saturday 31 October, and “closed” with an All Saints’ Day notice on Sunday 1 November 2026.',
            'SERNATUR Coquimbo “Vida Urbana” page (no visible update date): Tuesday to Friday 10:30–19:00; Saturday and Sunday 10:30–14:30.',
            'Regional traveller report from June 2026: Tuesday to Friday 10:30–18:00; Saturday 10:30–14:30.'
          ],
          note: 'The three sources cover different periods and dates; none of them is a permanent timetable.'
        },
        {
          heading: 'Market hours versus restaurant hours',
          paragraphs: [
            'Regional tourism sources describe visitor restaurants inside La Recova. Those kitchens set their own service times, which can be shorter than the building’s.',
            'If your plan depends on eating at a specific place, the market slot is not enough: ask about that place.'
          ],
          bullets: [
            'Market: the building slot depends on the source you check.',
            'Restaurants: service is set by each kitchen.',
            'Papayas in syrup: a characteristic product highlighted by regional tourism.'
          ]
        },
        {
          heading: 'How to use this on the day of your visit',
          paragraphs: [
            'Pick the day first, then check whether your plan is shopping, eating or just walking. A Sunday or a public holiday changes more than a Tuesday.',
            'If you are going for a specific product or shop, confirm it that same week. This guide guarantees neither access nor service.'
          ],
          note: 'Independent, non-official guide; it does not represent the Municipality of La Serena or the market tenants.'
        }
      ],
      faq: [
        { q: 'Is La Recova open every day?', a: 'There is no single verified answer. Published sources differ, and some mention short Sunday hours or a holiday closure. Check the dated table and confirm your specific day.' },
        { q: 'What time does it open and close?', a: 'It depends on the source: Google Maps showed 10:00–19:00 in one October 2026 week, while a regional SERNATUR page gives Tuesday–Friday from 10:30. Compare both slots before you set out.' },
        { q: 'Does the Sunday 1 November closure mean it never opens on Sundays?', a: 'No. That Sunday fell on All Saints’ Day. A one-off holiday notice does not prove a rule for every Sunday of the year.' },
        { q: 'Do the restaurants inside open at the same time?', a: 'Each kitchen sets its own service hours. The building’s hours do not guarantee that a particular restaurant is serving for the whole slot.' }
      ],
      sources: [SRC_EN.maps, SRC_EN.sernaturVida, SRC_EN.turismoLaSerena]
    }
  },
  {
    slug: 'como-llegar',
    enSlug: 'getting-there',
    group: 'A',
    priority: 'P0',
    keyword: 'la recova la serena como llegar',
    keywordEn: 'how to get to la recova la serena',
    related: ['ubicacion', 'estacionamiento', 'accesibilidad', 'horarios'],
    es: {
      title: 'La Recova La Serena cómo llegar: a pie, bus o auto | La Recova La Serena',
      description:
        'Cómo llegar a La Recova en Cienfuegos 563, La Serena: opciones a pie, en transporte público y en auto, con mapa y qué tramo conviene comprobar.',
      h1: 'Cómo llegar a La Recova',
      intro:
        'La Recova está en Cienfuegos 563, en el centro histórico de La Serena. Puedes llegar a pie, en transporte público o en auto, pero esta guía no publica líneas ni paraderos: comprueba tu trayecto real y el último tramo con el mapa antes de salir.',
      sections: [
        {
          heading: 'El punto exacto',
          paragraphs: [
            'La ficha pública indica Cienfuegos 563, 1700000 La Serena, Coquimbo, Chile, con coordenadas -29.9016128, -71.2463272 y Plus Code 3QX3+9F La Serena, Chile.',
            'Las fuentes regionales lo sitúan en el sector de Cienfuegos con Cantournet, dentro del centro histórico.'
          ],
          bullets: [
            'Dirección: Cienfuegos 563, La Serena.',
            'Plus Code: 3QX3+9F La Serena, Chile.',
            'Mapa: abre la ficha del lugar para trazar la ruta.'
          ]
        },
        {
          heading: 'A pie',
          paragraphs: [
            'Si ya estás en el centro, el trayecto a pie depende de tu origen y de los cruces habilitados. Elige un recorrido con semáforos o cruces claros y evita improvisar sobre avenidas.',
            'Considera superficies, movilidad y el peso de lo que lleves: si vas a comprar, el regreso cargado importa.'
          ],
          note: 'No se promete un tiempo fijo de caminata ni una ruta accesible continua.'
        },
        {
          heading: 'En transporte público y en auto',
          paragraphs: [
            'No se ha verificado en esta guía una línea, una frecuencia ni un paradero vigente. Comprueba tu recorrido y el último tramo con el operador o con una app de transporte.',
            'En auto, acuerda de antemano un lugar legal para detenerte o estacionar y cómo será el regreso. La ubicación del mercado no implica disponer de estacionamiento propio.'
          ],
          bullets: [
            'Transporte público: verifica línea, frecuencia y paradero por tu cuenta.',
            'Auto: define una parada legal y el regreso antes de salir.',
            'No se garantiza estacionamiento propio.'
          ]
        },
        {
          heading: 'El último tramo es el que importa',
          paragraphs: [
            'Muchos problemas surgen en los últimos metros: dónde bajarse, qué vereda tomar y por qué acceso entrar.',
            'Busca el acceso al mercado por calle Cienfuegos, en el sector de Cantournet. Turismo La Serena describe la llegada por Cienfuegos; comprueba las condiciones del acceso antes de ir.'
          ],
          note: 'Guía independiente y no oficial; la información de rutas puede cambiar sin aviso.'
        }
      ],
      faq: [
        { q: '¿Cuál es la dirección exacta de La Recova?', a: 'Cienfuegos 563, 1700000 La Serena, Coquimbo, Chile, con Plus Code 3QX3+9F La Serena.' },
        { q: '¿Qué línea de bus me deja en La Recova?', a: 'Esta guía no ha verificado ninguna línea ni paradero vigente. Comprueba el trayecto con el operador o una app de transporte antes de viajar.' },
        { q: '¿Puedo llegar caminando desde el centro?', a: 'Si ya estás en el centro histórico, sí es una caminata posible, pero el trayecto depende de tu origen y de los cruces habilitados. Elige la ruta en el mapa.' },
        { q: '¿Hay dónde estacionar al llegar?', a: 'No se ha confirmado estacionamiento propio. Conviene definir un lugar legal para estacionar o bajarse y planear el regreso.' }
      ],
      sources: [SRC.maps, SRC.sernaturVida, SRC.turismoLaSerena]
    },
    en: {
      title: 'How to get to La Recova in La Serena: on foot, bus or car | La Recova La Serena',
      description:
        'How to reach La Recova at Cienfuegos 563, La Serena, on foot, by public transport or by car, with the map and the last stretch to check.',
      h1: 'How to get to La Recova',
      intro:
        'La Recova is at Cienfuegos 563, in the historic centre of La Serena. You can arrive on foot, by public transport or by car, but this guide prints no bus lines or stops: check your real route and the last stretch on the map before you leave.',
      sections: [
        {
          heading: 'The exact point',
          paragraphs: [
            'The public listing gives Cienfuegos 563, 1700000 La Serena, Coquimbo, Chile, with coordinates -29.9016128, -71.2463272 and Plus Code 3QX3+9F La Serena, Chile.',
            'Regional sources place it in the Cienfuegos and Cantournet area, inside the historic centre.'
          ],
          bullets: [
            'Address: Cienfuegos 563, La Serena.',
            'Plus code: 3QX3+9F La Serena, Chile.',
            'Map: open the place listing to draw the route.'
          ]
        },
        {
          heading: 'On foot',
          paragraphs: [
            'If you are already in the centre, the walk depends on your starting point and on which crossings are open. Pick a route with lights or clear crossings and avoid improvising across main roads.',
            'Think about surfaces, mobility and the weight you are carrying: if you plan to shop, the loaded walk back matters.'
          ],
          note: 'No fixed walking time and no continuously step-free route is promised.'
        },
        {
          heading: 'By public transport and by car',
          paragraphs: [
            'This guide has not verified any current bus line, frequency or stop. Check your route and the last stretch with the operator or a transport app.',
            'By car, agree in advance on a legal place to stop or park and on how you will return. The market’s location does not mean it has its own parking.'
          ],
          bullets: [
            'Public transport: verify line, frequency and stop yourself.',
            'Car: set a legal stop and the return before you leave.',
            'No dedicated parking is guaranteed.'
          ]
        },
        {
          heading: 'The last stretch is what matters',
          paragraphs: [
            'Most problems happen in the final metres: where to get off, which pavement to take and which entrance to use.',
            'Look for the market entrance on Cienfuegos near Cantournet. Turismo La Serena describes arriving along Cienfuegos; check current entrance conditions before setting off.'
          ],
          note: 'Independent, non-official guide; route information can change without notice.'
        }
      ],
      faq: [
        { q: 'What is the exact address of La Recova?', a: 'Cienfuegos 563, 1700000 La Serena, Coquimbo, Chile, with Plus Code 3QX3+9F La Serena.' },
        { q: 'Which bus line drops me at La Recova?', a: 'This guide has not verified any current line or stop. Check your route with the operator or a transport app before travelling.' },
        { q: 'Can I walk there from the centre?', a: 'If you are already in the historic centre, it is a walkable distance, but the route depends on your starting point and open crossings. Choose it on the map.' },
        { q: 'Is there somewhere to park when I arrive?', a: 'No dedicated parking has been confirmed. Agree on a legal place to park or drop off and plan the return.' }
      ],
      sources: [SRC_EN.maps, SRC_EN.sernaturVida, SRC_EN.turismoLaSerena]
    }
  },
  {
    slug: 'ubicacion',
    enSlug: 'location',
    group: 'A',
    priority: 'P0',
    keyword: 'donde queda la recova',
    keywordEn: 'where is la recova la serena',
    related: ['como-llegar', 'centro-historico', 'que-ver-cerca', 'horarios'],
    es: {
      title: 'Dónde queda La Recova La Serena: dirección y mapa | La Recova La Serena',
      description:
        'Dónde queda La Recova en La Serena: dirección Cienfuegos 563, coordenadas, Plus Code y contexto en el centro histórico junto a Cantournet.',
      h1: 'Dónde queda La Recova de La Serena',
      intro:
        'La Recova queda en Cienfuegos 563, en el centro histórico de La Serena, Coquimbo, Chile. Su punto público es -29.9016128, -71.2463272, con Plus Code 3QX3+9F La Serena, Chile. Las fuentes regionales la sitúan en el sector de Cienfuegos con Cantournet.',
      sections: [
        {
          heading: 'La dirección publicada',
          paragraphs: [
            'La ficha pública del establecimiento indica Cienfuegos 563, código postal 1700000, La Serena, región de Coquimbo, Chile.',
            'El plus code 3QX3+9F permite ubicarla en el mapa incluso sin escribir la dirección completa.'
          ],
          bullets: [
            'Calle: Cienfuegos 563.',
            'Ciudad: La Serena, Coquimbo, Chile.',
            'Coordenadas: -29.9016128, -71.2463272.'
          ]
        },
        {
          heading: 'En qué parte de la ciudad está',
          paragraphs: [
            'Está en el centro histórico, a distancia a pie de otros puntos del casco antiguo. Las fuentes regionales la ubican en el entorno de Cienfuegos y Cantournet.',
            'Esa posición central es la razón por la que suele combinarse con una caminata por el centro, más que con un desplazamiento en auto.'
          ],
          note: 'Estando en el centro, el trayecto real depende de tu origen y de los cruces habilitados.'
        },
        {
          heading: 'Cómo verlo en el mapa',
          paragraphs: [
            'Abre la ficha del lugar y usa “cómo llegar” desde tu punto de origen. Así obtienes la ruta actual en lugar de una descripción fija.',
            'Si vas a buscar un acceso concreto, amplía la vista de la calle junto al punto antes de salir.'
          ],
          bullets: [
            'Abre la ficha en Google Maps.',
            'Traza la ruta desde tu origen.',
            'Amplía la calle junto al acceso que usarás.'
          ]
        },
        {
          heading: 'Qué hay alrededor',
          paragraphs: [
            'El portal regional de turismo menciona en el centro la Plaza de Armas, el Museo Arqueológico de La Serena (Cordovéz esquina Cienfuegos) y la Iglesia de San Agustín, además de la Catedral de La Serena.',
            'Cada uno de esos lugares tiene su propio horario y acceso, que conviene confirmar por separado.'
          ],
          note: 'Guía independiente y no oficial.'
        }
      ],
      faq: [
        { q: '¿Cuál es la dirección de La Recova?', a: 'Cienfuegos 563, 1700000 La Serena, Coquimbo, Chile.' },
        { q: '¿Cuál es el Plus Code?', a: '3QX3+9F La Serena, Chile, con coordenadas -29.9016128, -71.2463272.' },
        { q: '¿Está en el centro de La Serena?', a: 'Sí, en el centro histórico, en el sector de Cienfuegos con Cantournet según las fuentes regionales.' },
        { q: '¿Qué puedo visitar cerca?', a: 'El portal regional menciona la Plaza de Armas, el Museo Arqueológico, la Iglesia de San Agustín y la Catedral. Confirma el horario de cada uno antes de sumarlo al plan.' }
      ],
      sources: [SRC.maps, SRC.sernaturVida, SRC.sernaturPatrimonio]
    },
    en: {
      title: 'Where is La Recova in La Serena? Address and map | La Recova La Serena',
      description:
        'Where La Recova is in La Serena: address Cienfuegos 563, coordinates, Plus Code and its place in the historic centre near Cantournet.',
      h1: 'Where La Recova is in La Serena',
      intro:
        'La Recova is at Cienfuegos 563, in the historic centre of La Serena, Coquimbo, Chile. Its public point is -29.9016128, -71.2463272, with Plus Code 3QX3+9F La Serena, Chile. Regional sources place it in the Cienfuegos and Cantournet area.',
      sections: [
        {
          heading: 'The published address',
          paragraphs: [
            'The public listing gives Cienfuegos 563, postal code 1700000, La Serena, Coquimbo region, Chile.',
            'The plus code 3QX3+9F locates it on the map even without typing the full address.'
          ],
          bullets: [
            'Street: Cienfuegos 563.',
            'City: La Serena, Coquimbo, Chile.',
            'Coordinates: -29.9016128, -71.2463272.'
          ]
        },
        {
          heading: 'Where it sits in the city',
          paragraphs: [
            'It is in the historic centre, within walking distance of other old-town points. Regional sources place it around Cienfuegos and Cantournet.',
            'That central position is why it is usually combined with a walk through the centre rather than a drive.'
          ],
          note: 'From the centre, the real route depends on your starting point and open crossings.'
        },
        {
          heading: 'How to see it on the map',
          paragraphs: [
            'Open the place listing and use “directions” from your starting point. That gives you the current route instead of a fixed description.',
            'If you need a specific entrance, zoom into the street next to the pin before you leave.'
          ],
          bullets: [
            'Open the listing in Google Maps.',
            'Draw the route from your starting point.',
            'Zoom into the street next to the entrance you will use.'
          ]
        },
        {
          heading: 'What is nearby',
          paragraphs: [
            'The regional tourism portal mentions the Plaza de Armas, the Museo Arqueológico de La Serena (Cordovéz esquina Cienfuegos) and the Iglesia de San Agustín in the centre, as well as the Catedral de La Serena.',
            'Each of those places has its own hours and access, which are worth confirming separately.'
          ],
          note: 'Independent, non-official guide.'
        }
      ],
      faq: [
        { q: 'What is the address of La Recova?', a: 'Cienfuegos 563, 1700000 La Serena, Coquimbo, Chile.' },
        { q: 'What is the Plus Code?', a: '3QX3+9F La Serena, Chile, with coordinates -29.9016128, -71.2463272.' },
        { q: 'Is it in the centre of La Serena?', a: 'Yes, in the historic centre, in the Cienfuegos and Cantournet area according to regional sources.' },
        { q: 'What can I visit nearby?', a: 'The regional portal mentions the Plaza de Armas, the archaeological museum, the Iglesia de San Agustín and the cathedral. Confirm each one’s hours before adding it to your plan.' }
      ],
      sources: [SRC_EN.maps, SRC_EN.sernaturVida, SRC_EN.sernaturPatrimonio]
    }
  },
  {
    slug: 'estacionamiento',
    enSlug: 'parking',
    group: 'A',
    priority: 'P1',
    keyword: 'estacionamiento la recova la serena',
    keywordEn: 'la recova parking',
    related: ['como-llegar', 'ubicacion', 'horarios', 'accesibilidad'],
    es: {
      title: 'Estacionamiento en La Recova La Serena: qué saber | La Recova La Serena',
      description:
        'Estacionamiento cerca de La Recova en La Serena: no hay aparcamiento propio confirmado. Cómo buscar un lugar legal, a qué hora y cómo planear la vuelta.',
      h1: 'Estacionamiento en La Recova',
      intro:
        'No se ha confirmado que La Recova tenga estacionamiento propio. Está en Cienfuegos 563, en el centro histórico de La Serena, una zona de calles y tráfico urbano. Lo más seguro es dejar el auto en un lugar legal fuera del mercado y llegar caminando.',
      sections: [
        {
          heading: 'Lo que está confirmado y lo que no',
          paragraphs: [
            'La ficha pública del lugar indica la dirección, pero no publica un aparcamiento propio. Esta guía no afirma que exista ni que sea gratis.',
            'Tampoco se publican aquí tarifas de estacionamientos privados, porque cambian y no están verificadas.'
          ],
          bullets: [
            'Sin aparcamiento propio confirmado.',
            'Sin tarifas verificadas en esta guía.',
            'Zona de calles y tráfico urbano en el centro.'
          ],
          note: 'No se inventan tarifas ni disponibilidad.'
        },
        {
          heading: 'Cómo buscar un lugar legal',
          paragraphs: [
            'Antes de salir, define en el mapa una zona donde estacionar legalmente y calcula el último tramo a pie hasta Cienfuegos 563.',
            'Al llegar, revisa la señalización de la calle: qué está permitido, si hay zona de carga o restricciones horarias.'
          ],
          bullets: [
            'Define la zona de aparcamiento en el mapa antes de salir.',
            'Comprueba la señalización en la calle.',
            'Calcula el último tramo a pie hasta el mercado.'
          ]
        },
        {
          heading: 'Bajarse del auto y volver',
          paragraphs: [
            'Si vienes en auto solo para dejar pasajeros, acuerda un punto de bajada y de recogida concreto y evita detenerte donde no se permite.',
            'Después de la compra, ten claro cómo será la vuelta: la misma zona de aparcamiento o un punto de recogida distinto.'
          ],
          note: 'El trayecto real depende del tráfico y de las calles habilitadas ese día.'
        },
        {
          heading: 'Alternativa sin auto',
          paragraphs: [
            'Si tu origen está en el centro, caminar evita el problema del aparcamiento. Esta guía no verifica líneas de bus ni paradas; confirma tu ruta con el operador o una app antes de viajar.'
          ]
        }
      ],
      faq: [
        { q: '¿La Recova tiene estacionamiento propio?', a: 'No se ha confirmado. La ficha pública da la dirección, pero no un aparcamiento propio, y esta guía no lo da por hecho.' },
        { q: '¿Hay que pagar por estacionar?', a: 'No se publican tarifas verificadas. Cualquier costo depende del lugar legal que elijas, no de esta guía.' },
        { q: '¿Dónde dejo el auto?', a: 'Define en el mapa una zona donde estacionar legalmente cerca del centro y calcula el tramo a pie hasta Cienfuegos 563.' },
        { q: '¿Y si solo voy a dejar pasajeros?', a: 'Acuerda un punto de bajada y de recogida donde detenerse sea legal, y evita parar en zonas prohibidas.' }
      ],
      sources: [SRC.maps, SRC.turismoLaSerena]
    },
    en: {
      title: 'Parking at La Recova in La Serena: what to know | La Recova La Serena',
      description:
        'Parking near La Recova in La Serena: no dedicated parking has been confirmed. How to look for a legal spot, at what time, and how to plan the return.',
      h1: 'Parking at La Recova',
      intro:
        'No dedicated parking at La Recova has been confirmed. It sits at Cienfuegos 563, in the historic centre of La Serena, an area of streets and city traffic. The safest approach is to leave the car in a legal spot away from the market and arrive on foot.',
      sections: [
        {
          heading: 'What is confirmed and what is not',
          paragraphs: [
            'The public listing gives the address, but publishes no dedicated car park. This guide does not claim one exists or that it is free.',
            'It also prints no rates for private car parks here, because they change and are not verified.'
          ],
          bullets: [
            'No dedicated parking confirmed.',
            'No verified rates in this guide.',
            'A street-and-traffic area in the centre.'
          ],
          note: 'No rates or availability are invented.'
        },
        {
          heading: 'How to look for a legal spot',
          paragraphs: [
            'Before you set off, pick an area on the map where parking is legal and work out the final walk to Cienfuegos 563.',
            'When you arrive, read the street signs: what is allowed, whether there is a loading zone, and any time restrictions.'
          ],
          bullets: [
            'Pick the parking area on the map before leaving.',
            'Check the street signs on arrival.',
            'Work out the final walk to the market.'
          ]
        },
        {
          heading: 'Dropping off and returning',
          paragraphs: [
            'If you drive only to drop passengers, agree on a specific drop-off and pick-up point and avoid stopping where it is not allowed.',
            'After shopping, be clear about the return: the same parking area or a different pick-up point.'
          ],
          note: 'The real trip depends on traffic and which streets are open that day.'
        },
        {
          heading: 'The car-free option',
          paragraphs: [
            'If you start in the centre, walking avoids the parking problem entirely. This guide verifies no bus lines or stops; confirm your route with the operator or an app before travelling.'
          ]
        }
      ],
      faq: [
        { q: 'Does La Recova have its own parking?', a: 'Not confirmed. The public listing gives the address but no dedicated car park, and this guide does not assume one.' },
        { q: 'Do I have to pay to park?', a: 'No verified rates are published. Any cost depends on the legal spot you choose, not on this guide.' },
        { q: 'Where do I leave the car?', a: 'Pick an area on the map where parking is legal near the centre and work out the walk to Cienfuegos 563.' },
        { q: 'What if I am only dropping passengers off?', a: 'Agree on a drop-off and pick-up point where stopping is legal, and avoid stopping in prohibited zones.' }
      ],
      sources: [SRC_EN.maps, SRC_EN.turismoLaSerena]
    }
  },
  {
    slug: 'entrada-y-precios',
    enSlug: 'admission-and-prices',
    group: 'A',
    priority: 'P0',
    keyword: 'la recova entrada gratis',
    keywordEn: 'la recova entrance fee',
    related: ['que-comprar', 'restaurantes', 'horarios', 'preguntas-frecuentes'],
    es: {
      title: 'La Recova entrada y precios: qué se sabe | La Recova La Serena',
      description:
        '¿La entrada a La Recova es gratis? Qué se ha verificado, qué no, y cómo separar entrada, compras y precios de comida antes de tu visita.',
      h1: 'Entrada y precios en La Recova',
      intro:
        'No hay una tarifa general de entrada verificada para La Recova, y eso no equivale a confirmar que la entrada sea gratuita. Un mercado se visita como espacio público de paso, pero las compras y las comidas tienen sus propias condiciones. Aquí se separan las tres cosas.',
      sections: [
        {
          heading: 'Entrada: qué está verificado',
          paragraphs: [
            'Las fuentes consultadas no publican una tarifa general de acceso a La Recova. La casilla de precio de un reporte regional de junio de 2026 aparece vacía.',
            'Una casilla vacía no demuestra gratuidad: solo indica que ese dato no está publicado. Si tu plan depende de una actividad concreta, pregunta por sus condiciones.'
          ],
          bullets: [
            'No hay tarifa general de entrada publicada y verificada.',
            'Una casilla de precio vacía no equivale a “gratis”.',
            'Las actividades concretas pueden tener sus propias condiciones.'
          ],
          note: 'No se afirma que la entrada sea gratuita; se indica que no está verificada.'
        },
        {
          heading: 'Compras: no es una entrada, son precios de producto',
          paragraphs: [
            'Comprar artesanía o productos regionales es un gasto aparte. No existe un precio único: cada vendedor fija el suyo.',
            'Pregunta por material, procedencia, precio y condiciones antes de pagar. Esta guía no publica precios.'
          ],
          bullets: [
            'Artesanía: piezas de distinto tipo y valor.',
            'Productos regionales y papaya en almíbar.',
            'Cada vendedor fija su precio.'
          ]
        },
        {
          heading: 'Comidas: condiciones propias de cada local',
          paragraphs: [
            'Las fuentes regionales describen restaurantes para visitantes dentro del mercado. Cada cocina tiene su carta y sus precios, que el edificio no fija.',
            'Si vas a comer, revisa la carta y tus necesidades alimentarias directamente con el local que elijas.'
          ],
          note: 'No se publican precios de menú: cambian y no están verificados aquí.'
        },
        {
          heading: 'Qué preguntar antes de pagar',
          paragraphs: [
            'Antes de contratar una actividad o comprar, confirma qué incluye y qué no. Guarda el comprobante si algo se pacta por escrito.',
            'Así evitas depender de un supuesto que no está documentado.'
          ]
        }
      ],
      faq: [
        { q: '¿Se paga entrada para entrar a La Recova?', a: 'No hay una tarifa general de entrada verificada. Eso no confirma que sea gratuita: solo indica que el dato no está publicado en las fuentes consultadas.' },
        { q: '¿Por qué no dicen directamente que es gratis?', a: 'Porque no está verificado. Una casilla de precio vacía en un reporte no equivale a una confirmación de gratuidad.' },
        { q: '¿Cuánto cuesta comer dentro?', a: 'Cada restaurante fija su carta y sus precios. Esta guía no publica precios de menú porque cambian y no están verificados.' },
        { q: '¿Los precios de artesanía son fijos?', a: 'No. Cada vendedor fija el precio de sus piezas. Conviene preguntar por material, procedencia y condiciones antes de comprar.' }
      ],
      sources: [SRC.sernaturVida, SRC.turismoLaSerena, SRC.maps]
    },
    en: {
      title: 'La Recova entrance and prices: what is known | La Recova La Serena',
      description:
        'Is entry to La Recova free? What has been verified, what has not, and how to separate admission, purchases and food prices before your visit.',
      h1: 'Entrance and prices at La Recova',
      intro:
        'There is no verified general admission fee for La Recova, and that does not amount to confirming entry is free. A market is visited as a public space you walk through, but purchases and meals have their own terms. This page separates the three.',
      sections: [
        {
          heading: 'Admission: what is verified',
          paragraphs: [
            'The sources consulted do not publish a general access fee for La Recova. The price box in a June 2026 regional report is empty.',
            'An empty box is not proof of free entry: it only means the figure is not published. If your plan depends on a specific activity, ask about its terms.'
          ],
          bullets: [
            'No published, verified general entry fee.',
            'An empty price box does not mean “free”.',
            'Specific activities may have their own terms.'
          ],
          note: 'This guide does not claim entry is free; it states that it is not verified.'
        },
        {
          heading: 'Purchases: not an entrance, but product prices',
          paragraphs: [
            'Buying crafts or regional produce is a separate expense. There is no single price: each seller sets their own.',
            'Ask about material, origin, price and conditions before you pay. This guide prints no prices.'
          ],
          bullets: [
            'Crafts: pieces of different kinds and values.',
            'Regional produce and papayas in syrup.',
            'Each seller sets their own price.'
          ]
        },
        {
          heading: 'Meals: each venue sets its own terms',
          paragraphs: [
            'Regional sources describe visitor restaurants inside the market. Each kitchen has its own menu and prices, which the building does not set.',
            'If you plan to eat, check the menu and your dietary needs directly with the venue you choose.'
          ],
          note: 'No menu prices are published: they change and are not verified here.'
        },
        {
          heading: 'What to ask before paying',
          paragraphs: [
            'Before booking an activity or buying, confirm what is and is not included. Keep a receipt if anything is agreed in writing.',
            'That way you do not rely on an assumption that is not documented.'
          ]
        }
      ],
      faq: [
        { q: 'Do you pay to enter La Recova?', a: 'There is no verified general entry fee. That does not confirm entry is free: it only means the figure is not published in the sources consulted.' },
        { q: 'Why not just say it is free?', a: 'Because it is not verified. An empty price box in a report does not amount to confirmation of free entry.' },
        { q: 'How much does eating inside cost?', a: 'Each restaurant sets its own menu and prices. This guide prints no menu prices because they change and are not verified.' },
        { q: 'Are craft prices fixed?', a: 'No. Each seller sets the price of their pieces. It is worth asking about material, origin and conditions before buying.' }
      ],
      sources: [SRC_EN.sernaturVida, SRC_EN.turismoLaSerena, SRC_EN.maps]
    }
  },
  {
    slug: 'visitar-domingo',
    enSlug: 'visiting-on-sunday',
    group: 'A',
    priority: 'P1',
    keyword: 'la recova domingo horario',
    keywordEn: 'la recova sunday opening',
    related: ['horarios', 'visitar-feriados', 'mejor-hora-para-visitar'],
    es: {
      title: 'La Recova domingo: horario y qué esperar | La Recova La Serena',
      description:
        '¿La Recova abre el domingo? Qué muestran las fuentes, por qué un aviso de festivo no crea una regla y qué conviene decidir antes de ir un domingo.',
      h1: 'Visitar La Recova un domingo',
      intro:
        'Un domingo cambia más cosas que un día de semana: menos horas publicadas, avisos de festivo y un regreso distinto. La semana que Google Maps mostró (26 de octubre al 1 de noviembre de 2026) incluía un aviso para el domingo 1 de noviembre, pero eso no demuestra que todos los domingos esté cerrado.',
      sections: [
        {
          heading: 'Qué muestran las fuentes para un domingo',
          paragraphs: [
            'Google Maps mostró “cerrado” con aviso de Día de Todos los Santos para el domingo 1 de noviembre de 2026. Ese aviso estaba ligado a una fecha concreta, no a todos los domingos.',
            'Otra fuente regional, sin fecha de actualización visible, indica sábado y domingo 10:30–14:30. Es decir, una franja corta de fin de semana, no un cierre permanente.'
          ],
          bullets: [
            'Maps: “cerrado” solo para el domingo 1 de noviembre de 2026, con aviso de festivo.',
            'SERNATUR (sin fecha visible): sábado y domingo 10:30–14:30.',
            'Reporte de junio de 2026: sábado 10:30–14:30 (no menciona domingo).'
          ],
          note: 'Ninguna de estas fuentes demuestra una regla para todos los domingos del año.'
        },
        {
          heading: 'Decide por propósito, no por tradición',
          paragraphs: [
            'Un domingo puede ser buen día para una caminata tranquila por el centro, pero no es el mejor día para dar por segura una compra concreta.',
            'Si buscas un producto o un local específico, el domingo exige confirmar antes más que cualquier otro día.'
          ],
          bullets: [
            'Recorrer y mirar: posible dentro de la franja que confirmes.',
            'Comprar algo concreto: confirma antes con el vendedor.',
            'Comer: depende de la cocina, no del edificio.'
          ]
        },
        {
          heading: 'Transporte y regreso un domingo',
          paragraphs: [
            'Los servicios de transporte pueden tener horarios distintos los fines de semana. Esta guía no verifica líneas ni frecuencias.',
            'Si dependes del transporte público, comprueba la última salida de regreso antes de ir.'
          ],
          note: 'No se promete un horario de transporte ni una cantidad de puestos abiertos.'
        },
        {
          heading: 'Antes de salir un domingo',
          paragraphs: [
            'Confirma la fecha exacta, revisa si coincide con un feriado y define un plan alternativo por si el mercado está cerrado o con franja corta.'
          ]
        }
      ],
      faq: [
        { q: '¿La Recova está cerrada los domingos?', a: 'No se ha verificado que cierre todos los domingos. Google Maps mostró un cierre para el domingo 1 de noviembre de 2026, con aviso de Día de Todos los Santos, pero fue una fecha concreta.' },
        { q: '¿Qué franja hay un domingo?', a: 'Una fuente regional sin fecha visible indica sábado y domingo 10:30–14:30. Trátala como referencia, no como garantía.' },
        { q: '¿Conviene ir un domingo a comprar?', a: 'Para mirar y pasear puede funcionar; para una compra concreta conviene confirmar el local antes, porque la disponibilidad cambia.' },
        { q: '¿El transporte funciona igual un domingo?', a: 'No necesariamente. Comprueba la última salida de regreso con el operador antes de ir.' }
      ],
      sources: [SRC.maps, SRC.sernaturVida, SRC.turismoLaSerena]
    },
    en: {
      title: 'La Recova on a Sunday: hours and what to expect | La Recova La Serena',
      description:
        'Does La Recova open on Sundays? What the sources show, why a holiday notice is not a rule, and what to decide before a Sunday visit.',
      h1: 'Visiting La Recova on a Sunday',
      intro:
        'A Sunday changes more than a weekday: fewer published hours, holiday notices and a different journey home. The week Google Maps showed (26 October to 1 November 2026) included a notice for Sunday 1 November, but that does not prove every Sunday is closed.',
      sections: [
        {
          heading: 'What the sources show for a Sunday',
          paragraphs: [
            'Google Maps showed “closed” with an All Saints’ Day notice for Sunday 1 November 2026. That notice was tied to a specific date, not to every Sunday.',
            'Another regional source, with no visible update date, gives Saturday and Sunday 10:30–14:30 — a short weekend slot, not a permanent closure.'
          ],
          bullets: [
            'Maps: “closed” only for Sunday 1 November 2026, with a holiday notice.',
            'SERNATUR (no visible date): Saturday and Sunday 10:30–14:30.',
            'June 2026 report: Saturday 10:30–14:30 (no Sunday mentioned).'
          ],
          note: 'None of these sources proves a rule for every Sunday of the year.'
        },
        {
          heading: 'Decide by purpose, not by habit',
          paragraphs: [
            'A Sunday can be a good day for a relaxed walk through the centre, but it is not the day to assume a specific purchase will be available.',
            'If you want a particular product or venue, Sunday requires more confirming than any other day.'
          ],
          bullets: [
            'Looking around: possible within whatever slot you confirm.',
            'Buying something specific: confirm with the seller first.',
            'Eating: it depends on the kitchen, not the building.'
          ]
        },
        {
          heading: 'Transport and the journey home on a Sunday',
          paragraphs: [
            'Transport services can run different timetables at weekends. This guide does not verify lines or frequencies.',
            'If you depend on public transport, check the last departure home before you go.'
          ],
          note: 'No transport timetable and no number of open stalls is promised.'
        },
        {
          heading: 'Before leaving on a Sunday',
          paragraphs: [
            'Confirm the exact date, check whether it falls on a public holiday and set a backup plan in case the market is closed or on a short slot.'
          ]
        }
      ],
      faq: [
        { q: 'Is La Recova closed on Sundays?', a: 'It has not been verified that it closes every Sunday. Google Maps showed a closure for Sunday 1 November 2026, with an All Saints’ Day notice, but that was a specific date.' },
        { q: 'What slot is there on a Sunday?', a: 'A regional source with no visible date gives Saturday and Sunday 10:30–14:30. Treat that as a reference, not a guarantee.' },
        { q: 'Is a Sunday good for shopping?', a: 'For browsing and walking it can work; for a specific purchase, confirm the venue first, because availability changes.' },
        { q: 'Does transport run the same on a Sunday?', a: 'Not necessarily. Check the last departure home with the operator before you go.' }
      ],
      sources: [SRC_EN.maps, SRC_EN.sernaturVida, SRC_EN.turismoLaSerena]
    }
  },
  {
    slug: 'visitar-feriados',
    enSlug: 'visiting-on-public-holidays',
    group: 'A',
    priority: 'P1',
    keyword: 'la recova feriados',
    keywordEn: 'la recova public holidays',
    related: ['horarios', 'visitar-domingo', 'mejor-hora-para-visitar'],
    es: {
      title: 'La Recova en feriados: qué cambia y qué confirmar | La Recova La Serena',
      description:
        'Cómo pueden cambiar los feriados y los fines de semana largos en La Recova de La Serena, y qué conviene confirmar fecha por fecha antes de viajar.',
      h1: 'La Recova en días feriados',
      intro:
        'Los feriados y los fines de semana largos suelen alterar la atención del mercado más que un día de semana. Esta guía no publica un calendario de feriados ni un horario especial: la recomendación es revisar la fecha exacta y confirmar antes de viajar.',
      sections: [
        {
          heading: 'Por qué un feriado es distinto',
          paragraphs: [
            'Un feriado cambia el patrón de la ciudad: transporte, comercio y servicios pueden funcionar con horarios especiales o reducirse.',
            'En La Recova, la propia semana mostrada por Google Maps en octubre de 2026 incluyó un aviso de feriado para el sábado 31 de octubre y un cierre por Día de Todos los Santos el domingo 1 de noviembre.'
          ],
          bullets: [
            'Aviso de feriado en Maps para el sábado 31 de octubre de 2026.',
            'Cierre con aviso de festivo el domingo 1 de noviembre de 2026.',
            'Los avisos son de fechas concretas, no permanentes.'
          ],
          note: 'Estos son avisos puntuales registrados en una semana concreta, no una regla general.'
        },
        {
          heading: 'No publicamos un calendario de feriados',
          paragraphs: [
            'Los feriados chilenos cambian cada año y algunos son trasladables. Publicar un calendario fijo sería un dato que envejece mal.',
            'Consulta el calendario oficial de feriados del año de tu viaje y cruza esa fecha con el horario que veas publicado.'
          ],
          bullets: [
            'Revisa si tu fecha es feriado nacional o regional.',
            'Comprueba si cae en fin de semana largo.',
            'Cruza la fecha con el horario publicado en ese momento.'
          ]
        },
        {
          heading: 'Cómo planificar alrededor de un feriado',
          paragraphs: [
            'Si tu visita coincide con un feriado, deja más margen: confirma antes, llega dentro de la franja y ten un plan alternativo.',
            'El centro histórico tiene otros puntos que pueden funcionar aunque el mercado esté cerrado, pero cada uno tiene su propio horario.'
          ],
          note: 'No se garantiza que otros lugares del centro abran en feriados.'
        },
        {
          heading: 'Qué confirmar y cómo',
          paragraphs: [
            'Confirma primero la fecha, luego el horario del día y, por último, si tu plan depende de un local concreto, pregunta directamente por ese local.'
          ]
        }
      ],
      faq: [
        { q: '¿La Recova abre en feriados?', a: 'No hay una regla verificada. La semana de octubre de 2026 mostró avisos de feriado y un cierre puntual por Día de Todos los Santos, así que conviene confirmar la fecha concreta.' },
        { q: '¿Tienen un calendario de feriados?', a: 'No. Los feriados chilenos cambian cada año y algunos son trasladables, por lo que esta guía remite al calendario oficial y al horario publicado en ese momento.' },
        { q: '¿Qué hago si mi fecha es un fin de semana largo?', a: 'Deja más margen, confirma antes y prepara una alternativa en el centro histórico, comprobando el horario de cada lugar.' },
        { q: '¿Otros lugares del centro abren en feriados?', a: 'No está garantizado. Confirma el horario de cada lugar que quieras incluir en tu plan.' }
      ],
      sources: [SRC.maps, SRC.sernaturVida, SRC.chileTravel]
    },
    en: {
      title: 'La Recova on public holidays: what changes | La Recova La Serena',
      description:
        'How public holidays and long weekends can change La Recova in La Serena, and what to confirm date by date before you travel.',
      h1: 'La Recova on public holidays',
      intro:
        'Public holidays and long weekends tend to affect the market more than a weekday. This guide prints neither a holiday calendar nor a special timetable: the advice is to check the exact date and confirm before travelling.',
      sections: [
        {
          heading: 'Why a public holiday is different',
          paragraphs: [
            'A holiday changes the city’s pattern: transport, shops and services may run special hours or be reduced.',
            'At La Recova, the very week Google Maps showed in October 2026 included a holiday notice for Saturday 31 October and an All Saints’ Day closure on Sunday 1 November.'
          ],
          bullets: [
            'Holiday notice on Maps for Saturday 31 October 2026.',
            'Closure with a holiday notice on Sunday 1 November 2026.',
            'The notices cover specific dates, not permanent ones.'
          ],
          note: 'These are one-off notices recorded in a specific week, not a general rule.'
        },
        {
          heading: 'We do not publish a holiday calendar',
          paragraphs: [
            'Chilean public holidays change every year and some are movable. A fixed calendar would age badly.',
            'Check the official holiday calendar for the year of your trip and cross that date with the hours published at the time.'
          ],
          bullets: [
            'Check whether your date is a national or regional holiday.',
            'Check whether it falls on a long weekend.',
            'Cross the date with the hours published at that moment.'
          ]
        },
        {
          heading: 'How to plan around a public holiday',
          paragraphs: [
            'If your visit falls on a holiday, allow more margin: confirm beforehand, arrive within the slot and keep a backup plan.',
            'The historic centre has other points that may work even if the market is closed, but each has its own hours.'
          ],
          note: 'Other places in the centre are not guaranteed to open on public holidays.'
        },
        {
          heading: 'What to confirm, and how',
          paragraphs: [
            'Confirm the date first, then the day’s hours, and finally — if your plan depends on a specific venue — ask about that venue directly.'
          ]
        }
      ],
      faq: [
        { q: 'Does La Recova open on public holidays?', a: 'There is no verified rule. The October 2026 week showed holiday notices and a one-off All Saints’ Day closure, so confirm the specific date.' },
        { q: 'Do you have a holiday calendar?', a: 'No. Chilean holidays change every year and some are movable, so this guide points you to the official calendar and the hours published at the time.' },
        { q: 'What if my date is a long weekend?', a: 'Allow more margin, confirm beforehand and prepare an alternative in the historic centre, checking each place’s hours.' },
        { q: 'Do other places in the centre open on public holidays?', a: 'That is not guaranteed. Confirm the hours of each place you want to include in your plan.' }
      ],
      sources: [SRC_EN.maps, SRC_EN.sernaturVida, SRC_EN.chileTravel]
    }
  },
  {
    slug: 'mejor-hora-para-visitar',
    enSlug: 'best-time-to-visit',
    group: 'A',
    priority: 'P1',
    keyword: 'mejor hora visitar la recova',
    keywordEn: 'best time to visit la recova',
    related: ['horarios', 'visitar-domingo', 'itinerario-medio-dia'],
    es: {
      title: 'Mejor hora para visitar La Recova según tu plan | La Recova La Serena',
      description:
        'La mejor hora para visitar La Recova depende de tu propósito: comprar, comer, fotografiar o pasear. Cómo elegir sin depender de datos inventados.',
      h1: 'Mejor hora para visitar La Recova',
      intro:
        'No hay una “mejor hora” universal verificable: depende de si vas a comprar, comer, fotografiar o simplemente pasear. Esta guía no usa estadísticas de afluencia inventadas; te ayuda a elegir según tu propósito y la franja que confirmes.',
      sections: [
        {
          heading: 'Elige por propósito',
          paragraphs: [
            'Cada propósito tiene su propia lógica. Para comprar, importa que el vendedor que buscas esté atendiendo; para comer, importa la cocina; para fotografiar, importa la luz; para pasear, importa tu comodidad.',
            'Define primero el propósito y luego busca la franja compatible.'
          ],
          bullets: [
            'Comprar: confirma el local y su atención.',
            'Comer: revisa la cocina, no solo el edificio.',
            'Fotografiar: piensa en luz y en espacios abiertos.',
            'Pasear: prioriza comodidad y regreso.'
          ]
        },
        {
          heading: 'Sobre la afluencia',
          paragraphs: [
            'No se publica aquí un gráfico de gente por hora, porque no existe una medición verificada para La Recova.',
            'Como regla general, los fines de semana y feriados concentran más visitantes, pero eso es una expectativa, no un dato medido.'
          ],
          note: 'No hay estadísticas de afluencia verificadas para este mercado.'
        },
        {
          heading: 'Cuánto tiempo conviene reservar',
          paragraphs: [
            'No se establece una duración fija de recorrido. Una compra concreta puede tomar minutos; mirar los puestos y comer puede tomar bastante más.',
            'Ajusta el tiempo a los locales abiertos, a tu ritmo y al regreso.'
          ],
          bullets: [
            'Compra concreta: pocos minutos.',
            'Mirar con calma: depende de tu interés.',
            'Comer: suma el tiempo de la cocina y del servicio.'
          ]
        },
        {
          heading: 'Una forma simple de decidir',
          paragraphs: [
            'Confirma la franja de tu día, define tu propósito y elige la hora dentro de esa franja que mejor encaje con tu transporte de regreso.'
          ]
        }
      ],
      faq: [
        { q: '¿Cuál es la mejor hora para ir?', a: 'Depende de tu propósito. Para comprar o comer, hay que confirmar que el local esté atendiendo; para pasear, basta con encajar dentro de la franja que hayas confirmado.' },
        { q: '¿Hay menos gente a alguna hora?', a: 'No hay una medición verificada de afluencia para La Recova. Como expectativa general, los fines de semana y feriados suelen concentrar más visitantes.' },
        { q: '¿Cuánto tiempo debería quedarme?', a: 'No se fija una duración. Ajusta el tiempo a tu propósito, a los locales abiertos y al regreso.' },
        { q: '¿Conviene ir temprano o al final del día?', a: 'Depende de lo que busques. Confirma primero la franja del día y luego elige la hora compatible con tu transporte.' }
      ],
      sources: [SRC.sernaturVida, SRC.turismoLaSerena, SRC.maps]
    },
    en: {
      title: 'Best time to visit La Recova, by purpose | La Recova La Serena',
      description:
        'The best time to visit La Recova depends on your purpose: shopping, eating, photos or a stroll. How to choose without inventing data.',
      h1: 'Best time to visit La Recova',
      intro:
        'There is no universally verifiable “best time”: it depends on whether you are shopping, eating, taking photos or simply strolling. This guide uses no invented footfall statistics and helps you choose by purpose within the slot you confirm.',
      sections: [
        {
          heading: 'Choose by purpose',
          paragraphs: [
            'Each purpose has its own logic. For shopping, it matters that the seller you want is serving; for eating, the kitchen matters; for photos, the light matters; for a stroll, your comfort matters.',
            'Set the purpose first, then look for a compatible slot.'
          ],
          bullets: [
            'Shopping: confirm the venue and its service hours.',
            'Eating: check the kitchen, not just the building.',
            'Photos: think about light and open spaces.',
            'Strolling: prioritise comfort and the journey home.'
          ]
        },
        {
          heading: 'About how busy it is',
          paragraphs: [
            'No chart of people per hour is published here, because there is no verified measurement for La Recova.',
            'As a general expectation, weekends and public holidays draw more visitors, but that is an expectation, not measured data.'
          ],
          note: 'There are no verified footfall statistics for this market.'
        },
        {
          heading: 'How long to allow',
          paragraphs: [
            'No fixed visit length is set. A specific purchase can take minutes; browsing and eating can take much longer.',
            'Adjust the time to the venues that are open, your own pace and the journey back.'
          ],
          bullets: [
            'Specific purchase: a few minutes.',
            'Browsing calmly: depends on your interest.',
            'Eating: add the kitchen and service time.'
          ]
        },
        {
          heading: 'A simple way to decide',
          paragraphs: [
            'Confirm your day’s slot, set your purpose and pick the hour within that slot that best fits your journey home.'
          ]
        }
      ],
      faq: [
        { q: 'What is the best time to go?', a: 'It depends on your purpose. For shopping or eating, confirm the venue is serving; for a stroll, fit inside whatever slot you have confirmed.' },
        { q: 'Are there quieter hours?', a: 'There is no verified measurement of footfall for La Recova. As a general expectation, weekends and public holidays tend to draw more visitors.' },
        { q: 'How long should I stay?', a: 'No length is fixed. Adjust it to your purpose, the venues that are open and the journey back.' },
        { q: 'Is it better to go early or late?', a: 'It depends on what you want. Confirm the day’s slot first, then pick the hour that fits your transport.' }
      ],
      sources: [SRC_EN.sernaturVida, SRC_EN.turismoLaSerena, SRC_EN.maps]
    }
  },
  {
    slug: 'accesibilidad',
    enSlug: 'accessibility',
    group: 'A',
    priority: 'P1',
    keyword: 'la recova accesibilidad',
    keywordEn: 'la recova accessibility',
    related: ['como-llegar', 'estacionamiento', 'visita-en-familia'],
    es: {
      title: 'Accesibilidad en La Recova: qué conviene comprobar | La Recova La Serena',
      description:
        'Accesibilidad en La Recova de La Serena: qué no está verificado, qué revisar sobre superficies, cruces y movilidad, y cómo preguntar con antelación.',
      h1: 'Accesibilidad en La Recova',
      intro:
        'No se ha verificado en esta guía un acceso sin escalones ni unas instalaciones concretas en La Recova. Lo honesto es decir qué revisar: superficies del centro histórico, cruces, movilidad y el acceso exacto que piensas usar. Si tu visita depende de condiciones específicas, pregunta con antelación.',
      sections: [
        {
          heading: 'Lo que no está verificado',
          paragraphs: [
            'Las fuentes públicas consultadas no describen rampas, ascensores, baños adaptados ni recorridos continuos dentro del mercado.',
            'Por eso no se afirma que el recorrido sea totalmente accesible: sería un dato inventado.'
          ],
          bullets: [
            'Sin información verificada sobre rampas o ascensores.',
            'Sin confirmación de baños adaptados.',
            'Sin garantía de recorrido continuo sin obstáculos.'
          ],
          note: 'Cualquier afirmación de accesibilidad total sería no verificada.'
        },
        {
          heading: 'Superficies y cruces del centro histórico',
          paragraphs: [
            'El mercado está en el centro histórico, donde hay aceras, calzadas y cruces que pueden presentar desniveles o pavimentos irregulares.',
            'Elige la ruta en el mapa y revisa los cruces que piensas usar, en lugar de suponer que todo el trayecto es uniforme.'
          ],
          bullets: [
            'Revisa desniveles y pavimento en las calles cercanas.',
            'Comprueba los cruces habilitados en tu ruta.',
            'Considera las condiciones del día antes de salir.'
          ]
        },
        {
          heading: 'Movilidad y acompañamiento',
          paragraphs: [
            'Si viajas con silla de ruedas, coche de bebé o acompañamiento, el factor decisivo suele ser el acceso concreto y el espacio para circular, no solo la distancia.',
            'Pregunta al mercado o al local que quieras visitar por las condiciones específicas que necesitas.'
          ],
          note: 'No se promete un acceso adaptado continuo.'
        },
        {
          heading: 'Cómo preguntar con antelación',
          paragraphs: [
            'Explica qué necesitas exactamente (acceso, espacio, apoyo) y pide una confirmación concreta para tu fecha. Así decides con información, no con suposiciones.'
          ]
        }
      ],
      faq: [
        { q: '¿La Recova es accesible para sillas de ruedas?', a: 'No se ha verificado un acceso sin escalones ni un recorrido continuo accesible. Conviene preguntar al mercado o al local concreto por tus necesidades específicas.' },
        { q: '¿Hay baños adaptados?', a: 'Las fuentes consultadas no confirman baños adaptados. Es un punto que debe confirmarse de forma directa antes de la visita.' },
        { q: '¿El trayecto dentro del mercado es plano?', a: 'No está verificado. Está en el centro histórico, donde pueden existir desniveles y pavimentos irregulares.' },
        { q: '¿Cómo puedo confirmar mis necesidades?', a: 'Contacta con el mercado o con el local que quieras visitar, explica qué necesitas y pide una confirmación concreta para tu fecha.' }
      ],
      sources: [SRC.turismoLaSerena, SRC.sernaturVida, SRC.maps]
    },
    en: {
      title: 'Accessibility at La Recova: what to check | La Recova La Serena',
      description:
        'Accessibility at La Recova in La Serena: what is not verified, what to check about surfaces, crossings and mobility, and how to ask in advance.',
      h1: 'Accessibility at La Recova',
      intro:
        'This guide has not verified step-free access or specific facilities at La Recova. The honest approach is to say what to check: historic-centre surfaces, crossings, mobility and the exact entrance you plan to use. If your visit depends on specific conditions, ask in advance.',
      sections: [
        {
          heading: 'What is not verified',
          paragraphs: [
            'The public sources consulted do not describe ramps, lifts, adapted toilets or continuous routes inside the market.',
            'So this guide does not claim the route is fully accessible: that would be invented information.'
          ],
          bullets: [
            'No verified information on ramps or lifts.',
            'No confirmation of adapted toilets.',
            'No guarantee of a continuous obstacle-free route.'
          ],
          note: 'Any claim of full accessibility here would be unverified.'
        },
        {
          heading: 'Surfaces and crossings in the historic centre',
          paragraphs: [
            'The market sits in the historic centre, where pavements, roads and crossings may have level changes or uneven surfaces.',
            'Choose the route on the map and check the crossings you plan to use, rather than assuming the whole way is uniform.'
          ],
          bullets: [
            'Check level changes and paving on nearby streets.',
            'Test the crossings on your route.',
            'Consider the day’s conditions before you set out.'
          ]
        },
        {
          heading: 'Mobility and companionship',
          paragraphs: [
            'If you travel with a wheelchair, a pram or someone assisting you, the decisive factor is usually the specific entrance and the space to move, not just the distance.',
            'Ask the market or the venue you want to visit about the specific conditions you need.'
          ],
          note: 'A continuously adapted route is not promised.'
        },
        {
          heading: 'How to ask in advance',
          paragraphs: [
            'Explain exactly what you need (access, space, assistance) and ask for a specific confirmation for your date. That way you decide with information, not assumptions.'
          ]
        }
      ],
      faq: [
        { q: 'Is La Recova wheelchair accessible?', a: 'Step-free access and a continuously accessible route have not been verified. It is worth asking the market or the specific venue about your needs.' },
        { q: 'Are there adapted toilets?', a: 'The sources consulted do not confirm adapted toilets. This must be confirmed directly before visiting.' },
        { q: 'Is the route inside the market level?', a: 'That is not verified. It is in the historic centre, where level changes and uneven surfaces can occur.' },
        { q: 'How can I confirm my needs?', a: 'Contact the market or the venue you want to visit, explain what you need and ask for a specific confirmation for your date.' }
      ],
      sources: [SRC_EN.turismoLaSerena, SRC_EN.sernaturVida, SRC_EN.maps]
    }
  },
  {
    slug: 'preguntas-frecuentes',
    enSlug: 'faq',
    group: 'A',
    priority: 'P0',
    keyword: 'la recova preguntas frecuentes',
    keywordEn: 'la recova faq',
    related: ['horarios', 'como-llegar', 'entrada-y-precios', 'que-comprar'],
    es: {
      title: 'La Recova: preguntas frecuentes antes de ir | La Recova La Serena',
      description:
        'Respuestas rápidas sobre La Recova de La Serena: horarios, ubicación, entrada, estacionamiento y qué ver. Con enlaces a las guías detalladas.',
      h1: 'Preguntas frecuentes sobre La Recova',
      intro:
        'Aquí están las respuestas cortas a lo que más se pregunta antes de visitar La Recova: horario, ubicación, entrada, estacionamiento y qué hay alrededor. Cada respuesta enlaza con la guía que la desarrolla.',
      sections: [
        {
          heading: 'Horario: la respuesta corta',
          paragraphs: [
            'Las fuentes publicadas no coinciden. Google Maps mostró 10:00–19:00 entre el 26 y el 30 de octubre de 2026, con avisos de feriado; una página regional de SERNATUR indica martes a viernes 10:30–19:00 y fin de semana 10:30–14:30.',
            'Ninguna es un horario permanente. El detalle, con fechas, está en la guía de horarios.'
          ],
          bullets: [
            'Compara las fuentes antes de fijar tu día.',
            'El horario del edificio no garantiza cada puesto.',
            'Un domingo o feriado exige más confirmación.'
          ]
        },
        {
          heading: 'Ubicación y entrada',
          paragraphs: [
            'Está en Cienfuegos 563, 1700000 La Serena, Coquimbo, Chile, con Plus Code 3QX3+9F, en el centro histórico.',
            'No hay una tarifa general de entrada verificada, y eso no equivale a confirmar que sea gratuita. Compras y comidas tienen sus propias condiciones.'
          ],
          bullets: [
            'Dirección: Cienfuegos 563, La Serena.',
            'Entrada general: no verificada (no es lo mismo que gratis).',
            'Compras y comidas: condiciones aparte.'
          ],
          note: 'No se afirma gratuidad: no está verificada.'
        },
        {
          heading: 'Estacionamiento y llegada',
          paragraphs: [
            'No se ha confirmado estacionamiento propio. Conviene definir un lugar legal para detenerse o estacionar y planear el regreso.',
            'No se publican líneas de transporte ni paraderos, porque no están verificados.'
          ],
          bullets: [
            'Sin estacionamiento propio confirmado.',
            'Transporte público: verifícalo por tu cuenta.',
            'Define el último tramo antes de salir.'
          ]
        },
        {
          heading: 'Qué ver y qué comprar',
          paragraphs: [
            'Las fuentes regionales describen artesanía, fruta y restaurantes para visitantes, con la papaya en almíbar como producto característico.',
            'Cerca, el portal regional menciona la Plaza de Armas, el Museo Arqueológico, la Iglesia de San Agustín y la Catedral de La Serena.'
          ],
          note: 'Guía independiente y no oficial; no representa a la Municipalidad ni a los locatarios.'
        }
      ],
      faq: [
        { q: '¿Cuál es el horario de La Recova?', a: 'No hay un horario único verificado: Google Maps mostró 10:00–19:00 en una semana de octubre de 2026 y una página regional de SERNATUR indica martes a viernes 10:30–19:00, entre otras franjas. Compara las fuentes con fecha.' },
        { q: '¿Dónde queda exactamente?', a: 'En Cienfuegos 563, 1700000 La Serena, Coquimbo, Chile, Plus Code 3QX3+9F, en el centro histórico.' },
        { q: '¿Se paga entrada?', a: 'No hay una tarifa general de entrada verificada, y eso no prueba que la entrada sea gratuita. Las compras y las comidas tienen sus propias condiciones.' },
        { q: '¿Hay estacionamiento?', a: 'No se ha confirmado estacionamiento propio. Define un lugar legal para detenerte o estacionar y planifica el regreso.' },
        { q: '¿Qué puedo ver cerca del mercado?', a: 'El portal regional menciona la Plaza de Armas, el Museo Arqueológico de La Serena, la Iglesia de San Agustín y la Catedral. Confirma el horario de cada lugar por separado.' }
      ],
      sources: [SRC.maps, SRC.sernaturVida, SRC.turismoLaSerena, SRC.sernaturPatrimonio]
    },
    en: {
      title: 'La Recova: frequently asked questions | La Recova La Serena',
      description:
        'Quick answers about La Recova in La Serena: hours, location, entrance, parking and what to see, with links to the detailed guides.',
      h1: 'Frequently asked questions about La Recova',
      intro:
        'Here are the short answers to what visitors ask most about La Recova: hours, location, entrance, parking and what is nearby. Each answer links to the guide that develops it.',
      sections: [
        {
          heading: 'Opening hours: the short answer',
          paragraphs: [
            'Published sources disagree. Google Maps showed 10:00–19:00 for 26–30 October 2026, with holiday notices; a regional SERNATUR page gives Tuesday–Friday 10:30–19:00 and weekend 10:30–14:30.',
            'None of them is a permanent timetable. The detail, with dates, is in the opening-hours guide.'
          ],
          bullets: [
            'Compare the sources before fixing your day.',
            'Building hours do not guarantee each stall.',
            'A Sunday or a public holiday needs more confirming.'
          ]
        },
        {
          heading: 'Location and entrance',
          paragraphs: [
            'It is at Cienfuegos 563, 1700000 La Serena, Coquimbo, Chile, Plus Code 3QX3+9F, in the historic centre.',
            'There is no verified general admission fee, and that does not amount to confirming entry is free. Purchases and meals have their own terms.'
          ],
          bullets: [
            'Address: Cienfuegos 563, La Serena.',
            'General admission: not verified (which is not the same as free).',
            'Purchases and meals: separate terms.'
          ],
          note: 'This guide does not claim free entry: it is not verified.'
        },
        {
          heading: 'Parking and arrival',
          paragraphs: [
            'No dedicated parking has been confirmed. It is worth agreeing on a legal place to stop or park and planning the return.',
            'No transport lines or stops are published, because they are not verified.'
          ],
          bullets: [
            'No dedicated parking confirmed.',
            'Public transport: verify it yourself.',
            'Set the last stretch before you leave.'
          ]
        },
        {
          heading: 'What to see and what to buy',
          paragraphs: [
            'Regional sources describe crafts, fruit and visitor restaurants, with papayas in syrup as a characteristic product.',
            'Nearby, the regional portal mentions the Plaza de Armas, the archaeological museum, the Iglesia de San Agustín and the Catedral de La Serena.'
          ],
          note: 'Independent, non-official guide; it does not represent the municipality or the tenants.'
        }
      ],
      faq: [
        { q: 'What are La Recova’s opening hours?', a: 'There is no single verified timetable: Google Maps showed 10:00–19:00 in one October 2026 week and a regional SERNATUR page gives Tuesday–Friday 10:30–19:00, among other slots. Compare the dated sources.' },
        { q: 'Where exactly is it?', a: 'At Cienfuegos 563, 1700000 La Serena, Coquimbo, Chile, Plus Code 3QX3+9F, in the historic centre.' },
        { q: 'Do you pay an entrance fee?', a: 'There is no verified general entry fee, and that does not prove entry is free. Purchases and meals have their own terms.' },
        { q: 'Is there parking?', a: 'No dedicated parking has been confirmed. Agree on a legal place to stop or park and plan the return.' },
        { q: 'What can I see near the market?', a: 'The regional portal mentions the Plaza de Armas, the Museo Arqueológico de La Serena, the Iglesia de San Agustín and the cathedral. Confirm each place’s hours separately.' }
      ],
      sources: [SRC_EN.maps, SRC_EN.sernaturVida, SRC_EN.turismoLaSerena, SRC_EN.sernaturPatrimonio]
    }
  }
];
