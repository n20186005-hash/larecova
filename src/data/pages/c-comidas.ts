import type { ContentPage } from './types';
import { SRC, SRC_EN } from './sources';

export const pagesComidas: ContentPage[] = [
  {
    slug: 'restaurantes',
    enSlug: 'restaurants',
    group: 'C',
    priority: 'P0',
    keyword: 'restaurantes la recova',
    keywordEn: 'la recova restaurants',
    related: ['comida-tipica', 'donde-almorzar', 'restaurantes-cerca', 'mariscos'],
    es: {
      title: 'Restaurantes La Recova: qué saber | La Recova La Serena',
      description:
        'Restaurantes dentro de La Recova en La Serena: qué describen las fuentes, un listado de SERNATUR y por qué los horarios del edificio no garantizan cada cocina.',
      h1: 'Restaurantes en La Recova',
      intro:
        'Las fuentes de turismo regional describen restaurantes para visitantes dentro de La Recova, en el centro histórico de La Serena. Aquí no se recomienda ningún local concreto: se explica qué confirman las fuentes y qué conviene preguntar en el sitio. Cada cocina fija su propio horario y su carta, que los horarios del edificio no garantizan.',
      sections: [
        {
          heading: 'Restaurantes dentro del mercado',
          paragraphs: [
            'La Recova se presenta, en las fuentes de turismo regional, como un mercado con restaurantes orientados al visitante, junto a artesanía y fruta.',
            'Un decreto municipal de 2015 menciona 143 puestos de distinto tipo, entre ellos restaurantes. Es una descripción histórica: no dice cuántos funcionan hoy ni cuáles.'
          ],
          bullets: [
            'Restaurantes para visitantes citados por el turismo regional.',
            'Puestos de distinto tipo en el decreto de 2015.',
            'Dirección: Cienfuegos 563, 1700000 La Serena.'
          ],
          note: 'Descripción de conjunto; no es una lista de locales ni de precios.'
        },
        {
          heading: 'Un listado oficial no es una garantía',
          paragraphs: [
            'El directorio de servicios turísticos de SERNATUR incluye una entrada llamada "Restaurante Rincón Marino – La Recova". Es el único nombre de local que usa esta guía.',
            'Que aparezca en un directorio no prueba que esté operando hoy, ni su carta ni su horario. Trátalo como un dato de directorio, no como una recomendación.'
          ],
          bullets: [
            'Único nombre citado: "Restaurante Rincón Marino – La Recova".',
            'Fuente: directorio de servicios turísticos de SERNATUR.',
            'No confirma funcionamiento actual.'
          ],
          note: 'Una entrada de directorio no demuestra operación vigente.'
        },
        {
          heading: 'Horarios: los del edificio y los de cada cocina',
          paragraphs: [
            'Para el edificio hay datos con fecha: Google Maps mostró 10:00–19:00 entre el 26 y el 30 de octubre de 2026, un aviso de feriado el sábado 31 de octubre y "cerrado" con aviso de Día de Todos los Santos el domingo 1 de noviembre de 2026.',
            'Otras fuentes difieren: una página regional de SERNATUR, sin fecha de actualización visible, indica martes a viernes 10:30–19:00 y sábado y domingo 10:30–14:30; un reporte de viajero de junio de 2026 indica martes a viernes 10:30–18:00 y sábado 10:30–14:30.'
          ],
          bullets: [
            'Google Maps: 10:00–19:00 (26–30 de octubre de 2026).',
            'SERNATUR (sin fecha visible): mar–vie 10:30–19:00; sáb–dom 10:30–14:30.',
            'Reporte de junio de 2026: mar–vie 10:30–18:00; sáb 10:30–14:30.'
          ],
          note: 'Horario del edificio no equivale a cocina abierta: cada restaurante puede abrir y cerrar por su cuenta.'
        },
        {
          heading: 'Para quién es cada tipo de visita',
          paragraphs: [
            'Puede convenirte si buscas comer dentro del centro histórico sin desplazarte, o si quieres combinar comida y compras de artesanía en un mismo lugar.',
            'Si buscas una carta concreta, un precio o un local en particular, conviene preguntar por teléfono o en la puerta antes de ir. Esta guía no confirma cartas ni precios.'
          ],
          bullets: [
            'Apto para combinar compra y comida en una visita corta.',
            'Conviene para quien ya está en el centro histórico.',
            'Pregunta en el sitio por carta, horario y pago con tarjeta.'
          ],
          note: 'Sin valoraciones propias: la guía no puntúa locales.'
        },
        {
          heading: 'Cómo llegar',
          paragraphs: [
            'La Recova está en Cienfuegos 563, 1700000 La Serena, en el sector de Cienfuegos con Cantournet. Coordenadas: -29.9016128, -71.2463272 (Plus Code 3QX3+9F).',
            'Puedes abrir la ubicación en este enlace de Google Maps: https://maps.app.goo.gl/Y37TvRasJHfBQmFW6.'
          ],
          note: 'Valoración pública del mercado (terceros): 4,1 sobre 5 con 22.508 reseñas en Google Maps (4 de noviembre de 2026); no es la opinión de este sitio.'
        }
      ],
      faq: [
        {
          q: '¿Qué restaurantes hay en La Recova?',
          a: 'Las fuentes de turismo regional describen restaurantes para visitantes; el único nombre que usa esta guía es "Restaurante Rincón Marino – La Recova", del directorio de SERNATUR. No es una garantía de operación actual.'
        },
        {
          q: '¿Qué horario tienen los restaurantes?',
          a: 'Cada cocina fija su horario. Para el edificio, Google Maps mostró 10:00–19:00 del 26 al 30 de octubre de 2026; otras fuentes dan mar–vie 10:30–19:00 o 10:30–18:00. Confirma en el sitio.'
        },
        {
          q: '¿Puedo pagar con tarjeta?',
          a: 'No lo confirman las fuentes citadas. Pregunta en el local o antes de sentarte.'
        },
        {
          q: '¿Dónde está La Recova?',
          a: 'En Cienfuegos 563, 1700000 La Serena. Coordenadas -29.9016128, -71.2463272; el enlace de Google Maps está en esta página.'
        },
        {
          q: '¿Esta guía recomienda algún local?',
          a: 'No. Es una guía independiente y no oficial; no puntúa ni recomienda locales concretos.'
        }
      ],
      sources: [SRC.sernaturDirectorio, SRC.turismoLaSerena, SRC.sernaturVida, SRC.maps]
    },
    en: {
      title: 'La Recova restaurants: what to know | La Recova La Serena',
      description:
        'Restaurants at La Recova in La Serena: what the sources describe, a SERNATUR directory entry and why building hours do not guarantee any single kitchen.',
      h1: 'Restaurants at La Recova',
      intro:
        'Regional tourism sources describe restaurants for visitors inside La Recova, in the historic centre of La Serena. This page does not recommend any single venue: it sets out what the sources confirm and what to ask on site. Each kitchen sets its own hours and menu, which the building hours do not guarantee.',
      sections: [
        {
          heading: 'Restaurants inside the market',
          paragraphs: [
            'Regional tourism sources present La Recova as a market with visitor-oriented restaurants, alongside crafts and fruit.',
            'A 2015 municipal decree mentions 143 stalls of different kinds, including restaurants. It is a historical description: it does not say how many operate today, or which.'
          ],
          bullets: [
            'Visitor restaurants cited by regional tourism.',
            'Stalls of different kinds in the 2015 decree.',
            'Address: Cienfuegos 563, 1700000 La Serena.'
          ],
          note: 'A general description, not a list of venues or prices.'
        },
        {
          heading: 'An official listing is not a guarantee',
          paragraphs: [
            'The SERNATUR tourist-services directory includes an entry called "Restaurante Rincón Marino – La Recova". It is the only venue name this guide uses.',
            'Appearing in a directory does not prove it is trading today, nor its menu or hours. Treat it as a directory record, not a recommendation.'
          ],
          bullets: [
            'Only name cited: "Restaurante Rincón Marino – La Recova".',
            'Source: SERNATUR tourist-services directory.',
            'It does not confirm current operation.'
          ],
          note: 'A directory entry does not prove current operation.'
        },
        {
          heading: 'Hours: the building and each kitchen',
          paragraphs: [
            'For the building there are dated figures: Google Maps showed 10:00–19:00 from 26 to 30 October 2026, a holiday notice on Saturday 31 October and "closed" with an All Saints Day notice on Sunday 1 November 2026.',
            'Other sources differ: a regional SERNATUR page, with no visible update date, lists Tuesday to Friday 10:30–19:00 and Saturday and Sunday 10:30–14:30; a June 2026 traveller report lists Tuesday to Friday 10:30–18:00 and Saturday 10:30–14:30.'
          ],
          bullets: [
            'Google Maps: 10:00–19:00 (26–30 October 2026).',
            'SERNATUR (no visible date): Tue–Fri 10:30–19:00; Sat–Sun 10:30–14:30.',
            'June 2026 report: Tue–Fri 10:30–18:00; Sat 10:30–14:30.'
          ],
          note: 'Building hours do not equal an open kitchen: each restaurant may open and close on its own schedule.'
        },
        {
          heading: 'Which visit it suits',
          paragraphs: [
            'It can suit you if you want to eat within the historic centre without travelling, or if you want to combine food with craft shopping in one place.',
            'If you need a specific menu, price or venue, ask by phone or at the door before you go. This guide confirms no menus or prices.'
          ],
          bullets: [
            'Good for combining shopping and food in a short visit.',
            'Convenient if you are already in the historic centre.',
            'Ask on site about menu, hours and card payment.'
          ],
          note: 'No ratings of our own: the guide does not score venues.'
        },
        {
          heading: 'Getting there',
          paragraphs: [
            'La Recova is at Cienfuegos 563, 1700000 La Serena, in the Cienfuegos and Cantournet area. Coordinates: -29.9016128, -71.2463272 (Plus Code 3QX3+9F).',
            'You can open the location in this Google Maps link: https://maps.app.goo.gl/Y37TvRasJHfBQmFW6.'
          ],
          note: 'The public rating of the market is third-party: 4.1 out of 5 with 22,508 reviews on Google Maps (4 November 2026); it is not the opinion of this site.'
        }
      ],
      faq: [
        {
          q: 'What restaurants are in La Recova?',
          a: 'Regional tourism sources describe restaurants for visitors; the only name this guide uses is "Restaurante Rincón Marino – La Recova", from the SERNATUR directory. It is not a guarantee of current operation.'
        },
        {
          q: 'What are the restaurants opening hours?',
          a: 'Each kitchen sets its own hours. For the building, Google Maps showed 10:00–19:00 from 26 to 30 October 2026; other sources give Tue–Fri 10:30–19:00 or 10:30–18:00. Confirm on site.'
        },
        {
          q: 'Can I pay by card?',
          a: 'The cited sources do not confirm it. Ask at the venue or before you sit down.'
        },
        {
          q: 'Where is La Recova?',
          a: 'At Cienfuegos 563, 1700000 La Serena. Coordinates -29.9016128, -71.2463272; the Google Maps link is on this page.'
        },
        {
          q: 'Does this guide recommend any venue?',
          a: 'No. It is an independent, non-official guide; it does not score or recommend specific venues.'
        }
      ],
      sources: [SRC_EN.sernaturDirectorio, SRC_EN.turismoLaSerena, SRC_EN.sernaturVida, SRC_EN.maps]
    }
  },
  {
    slug: 'comida-tipica',
    enSlug: 'traditional-food',
    group: 'C',
    priority: 'P1',
    keyword: 'comida tipica la recova',
    keywordEn: 'traditional chilean food la serena',
    related: ['restaurantes', 'donde-almorzar', 'mariscos'],
    es: {
      title: 'Comida típica La Recova: qué ofrece | La Recova La Serena',
      description:
        'Comida típica en La Recova y La Serena: qué citan las fuentes sobre la cocina tradicional de Coquimbo y la papaya confitada, sin inventar platos ni precios.',
      h1: 'Comida típica en La Recova',
      intro:
        'Las fuentes de turismo regional asocian La Recova a la cocina tradicional de Coquimbo y a los mariscos, y citan la papaya en almíbar entre los productos característicos. Esta página reúne solo eso, sin nombrar platos, locales ni precios que las fuentes no respalden. Es una guía independiente y no oficial.',
      sections: [
        {
          heading: 'Qué comida se asocia a La Recova',
          paragraphs: [
            'Las fuentes de turismo regional mencionan, para La Recova y su entorno, la cocina tradicional de Coquimbo y los mariscos.',
            'Es una referencia general de conjunto: no detalla un menú ni un local concreto dentro del mercado.'
          ],
          bullets: [
            'Cocina tradicional de Coquimbo citada de forma general.',
            'Mariscos mencionados por las fuentes regionales.',
            'Sin menús ni locales concretos en las fuentes.'
          ],
          note: 'Descripción de conjunto; no es una carta ni una lista de locales.'
        },
        {
          heading: 'Productos característicos citados',
          paragraphs: [
            'Entre los productos característicos, el turismo regional destaca la papaya en almíbar (papaya confitada).',
            'También se citan fruta y productos regionales entre la oferta del mercado. Son productos, no platos preparados, y no se indican precios.'
          ],
          bullets: [
            'Papaya en almíbar (papaya confitada) citada como producto característico.',
            'Fruta y productos regionales entre la oferta.',
            'Sin precios en las fuentes citadas.'
          ],
          note: 'Producto citado por el turismo regional; no implica una preparación ni un local determinados.'
        },
        {
          heading: 'Lo que no se afirma aquí',
          paragraphs: [
            'Esta guía no nombra platos, recetas, locales ni precios concretos, porque las fuentes citadas no los respaldan.',
            'Si buscas un plato específico, pregúntalo directamente en el mercado y comprueba el local antes de sentarte.'
          ],
          bullets: [
            'Sin platos ni recetas inventadas.',
            'Sin locales ni precios no verificados.',
            'Lo no respaldado se declara como no verificado.'
          ],
          note: 'Regla editorial: lo no verificado se presenta como no verificado.'
        },
        {
          heading: 'Para quién resulta útil esta página',
          paragraphs: [
            'Sirve si quieres una idea general de la cocina asociada a La Recova antes de elegir dónde sentarte: cocina tradicional de Coquimbo y mariscos, según las fuentes regionales.',
            'También sirve si viajas en grupo o con niños y prefieres saber de antemano que las fuentes no detallan menús ni cocinas concretas, para preguntar directamente en el sitio.'
          ],
          bullets: [
            'Para quien busca una vista general de la cocina del mercado.',
            'Para quien prefiere preguntar por el plato en el propio local.',
            'No sustituye una carta ni la confirmación de un local concreto.'
          ],
          note: 'Orientación general; no es una recomendación de un local concreto.'
        },
        {
          heading: 'Horarios y cómo comprobar',
          paragraphs: [
            'Para el edificio hay datos con fecha: Google Maps mostró 10:00–19:00 entre el 26 y el 30 de octubre de 2026; una página regional de SERNATUR, sin fecha de actualización visible, indica martes a viernes 10:30–19:00 y sábado y domingo 10:30–14:30; un reporte de viajero de junio de 2026 indica martes a viernes 10:30–18:00 y sábado 10:30–14:30.',
            'Estos son horarios del edificio. La disponibilidad de cada cocina puede ser menor. La Recova está en Cienfuegos 563, 1700000 La Serena (coordenadas -29.9016128, -71.2463272; Plus Code 3QX3+9F). Enlace de mapa: https://maps.app.goo.gl/Y37TvRasJHfBQmFW6.'
          ],
          note: 'El horario del edificio no garantiza cocina abierta toda la jornada.'
        }
      ],
      faq: [
        {
          q: '¿Qué comida típica se come en La Recova?',
          a: 'Las fuentes de turismo regional citan la cocina tradicional de Coquimbo y los mariscos, sin detallar platos. Esta guía no nombra platos ni precios porque no están respaldados por las fuentes.'
        },
        {
          q: '¿Qué producto típico se menciona?',
          a: 'La papaya en almíbar (papaya confitada), citada por el turismo regional como producto característico.'
        },
        {
          q: '¿Hay precios de referencia?',
          a: 'No. Las fuentes citadas no incluyen precios y esta guía no los inventa.'
        },
        {
          q: '¿Cuál es el horario?',
          a: 'Cada cocina fija su horario. Para el edificio, Google Maps mostró 10:00–19:00 del 26 al 30 de octubre de 2026; otras fuentes dan horarios distintos. Confirma en el sitio.'
        }
      ],
      sources: [SRC.sernaturVida, SRC.turismoLaSerena, SRC.chileTravel, SRC.sernaturDirectorio]
    },
    en: {
      title: 'Traditional Chilean food La Serena | La Recova La Serena',
      description:
        'Traditional food at La Recova and La Serena: what the sources say about Coquimbo cooking and papaya confitada, without inventing dishes or prices.',
      h1: 'Traditional food at La Recova',
      intro:
        'Regional tourism sources link La Recova to traditional Coquimbo cooking and seafood, and cite papayas in syrup among characteristic products. This page gathers only that, without naming dishes, venues or prices the sources do not support. It is an independent, non-official guide.',
      sections: [
        {
          heading: 'What food is linked to La Recova',
          paragraphs: [
            'Regional tourism sources mention traditional Coquimbo cooking and seafood for La Recova and its surroundings.',
            'It is a general, whole-market reference: it does not detail a menu or a specific venue inside the market.'
          ],
          bullets: [
            'Traditional Coquimbo cooking cited in general terms.',
            'Seafood mentioned by regional sources.',
            'No menus or specific venues in the sources.'
          ],
          note: 'A general description, not a menu or a list of venues.'
        },
        {
          heading: 'Characteristic products cited',
          paragraphs: [
            'Among characteristic products, regional tourism highlights papayas in syrup (papaya confitada).',
            'Fruit and regional products are also cited in the market offer. They are products, not prepared dishes, and no prices are given.'
          ],
          bullets: [
            'Papayas in syrup (papaya confitada) cited as a characteristic product.',
            'Fruit and regional products in the offer.',
            'No prices in the cited sources.'
          ],
          note: 'A product cited by regional tourism; it does not imply a particular preparation or venue.'
        },
        {
          heading: 'What is not claimed here',
          paragraphs: [
            'This guide names no dishes, recipes, venues or prices, because the cited sources do not support them.',
            'If you are after a specific dish, ask directly in the market and check the venue before you sit down.'
          ],
          bullets: [
            'No invented dishes or recipes.',
            'No unverified venues or prices.',
            'Anything unsupported is stated as unverified.'
          ],
          note: 'Editorial rule: anything unverified is presented as unverified.'
        },
        {
          heading: 'Who this page suits',
          paragraphs: [
            'It helps if you want a general idea of the food linked to La Recova before choosing where to sit: traditional Coquimbo cooking and seafood, according to regional sources.',
            'It also helps if you travel as a group or with children and prefer to know in advance that the sources detail no menus or specific kitchens, so you ask on site.'
          ],
          bullets: [
            'For anyone wanting a general view of the market food.',
            'For anyone who prefers to ask about the dish at the venue itself.',
            'It does not replace a menu or confirmation from a specific venue.'
          ],
          note: 'General guidance; not a recommendation of a specific venue.'
        },
        {
          heading: 'Hours and how to check',
          paragraphs: [
            'For the building there are dated figures: Google Maps showed 10:00–19:00 from 26 to 30 October 2026; a regional SERNATUR page, with no visible update date, lists Tuesday to Friday 10:30–19:00 and Saturday and Sunday 10:30–14:30; a June 2026 traveller report lists Tuesday to Friday 10:30–18:00 and Saturday 10:30–14:30.',
            'These are building hours. Each kitchen may be available for less. La Recova is at Cienfuegos 563, 1700000 La Serena (coordinates -29.9016128, -71.2463272; Plus Code 3QX3+9F). Map link: https://maps.app.goo.gl/Y37TvRasJHfBQmFW6.'
          ],
          note: 'Building hours do not guarantee an open kitchen all day.'
        }
      ],
      faq: [
        {
          q: 'What traditional food is eaten at La Recova?',
          a: 'Regional tourism sources cite traditional Coquimbo cooking and seafood, without detailing dishes. This guide names no dishes or prices because the sources do not support them.'
        },
        {
          q: 'Which typical product is mentioned?',
          a: 'Papayas in syrup (papaya confitada), cited by regional tourism as a characteristic product.'
        },
        {
          q: 'Are there reference prices?',
          a: 'No. The cited sources include no prices and this guide does not invent them.'
        },
        {
          q: 'What are the opening hours?',
          a: 'Each kitchen sets its own hours. For the building, Google Maps showed 10:00–19:00 from 26 to 30 October 2026; other sources give different hours. Confirm on site.'
        }
      ],
      sources: [SRC_EN.sernaturVida, SRC_EN.turismoLaSerena, SRC_EN.chileTravel, SRC_EN.sernaturDirectorio]
    }
  },
  {
    slug: 'donde-almorzar',
    enSlug: 'where-to-eat-lunch',
    group: 'C',
    priority: 'P1',
    keyword: 'donde almorzar en la recova',
    keywordEn: 'lunch near la recova',
    related: ['restaurantes', 'comida-tipica', 'restaurantes-cerca'],
    es: {
      title: 'Dónde almorzar en La Recova: opciones | La Recova La Serena',
      description:
        'Dónde almorzar en La Recova, La Serena: opciones descritas por las fuentes, horarios con fecha y qué preguntar en el sitio ante cartas y precios no verificados.',
      h1: 'Dónde almorzar en La Recova',
      intro:
        'Para almorzar en La Recova cuentas con restaurantes para visitantes dentro del mercado, en el centro histórico de La Serena, según las fuentes de turismo regional. Esta guía no confirma cartas ni precios: explica los horarios con fecha y qué preguntar en el sitio. Cada cocina fija su propio horario.',
      sections: [
        {
          heading: 'Opciones para almorzar en La Recova',
          paragraphs: [
            'La Recova se presenta como un mercado con restaurantes para visitantes, dentro del centro histórico de La Serena.',
            'Un decreto municipal de 2015 menciona 143 puestos de distinto tipo, entre ellos restaurantes; es un dato histórico, no un listado actual.'
          ],
          bullets: [
            'Restaurantes para visitantes citados por el turismo regional.',
            '143 puestos de distinto tipo en el decreto de 2015 (dato histórico).',
            'Dirección: Cienfuegos 563, 1700000 La Serena.'
          ],
          note: 'Descripción de conjunto; no es una lista de locales.'
        },
        {
          heading: 'Horarios: edificio y cocina',
          paragraphs: [
            'Google Maps mostró 10:00–19:00 entre el 26 y el 30 de octubre de 2026, un aviso de feriado el sábado 31 de octubre y "cerrado" con aviso de Día de Todos los Santos el domingo 1 de noviembre de 2026.',
            'Una página regional de SERNATUR, sin fecha de actualización visible, indica martes a viernes 10:30–19:00 y sábado y domingo 10:30–14:30; un reporte de viajero de junio de 2026 indica martes a viernes 10:30–18:00 y sábado 10:30–14:30.'
          ],
          bullets: [
            'Google Maps: 10:00–19:00 (26–30 de octubre de 2026).',
            'SERNATUR (sin fecha visible): mar–vie 10:30–19:00; sáb–dom 10:30–14:30.',
            'Reporte de junio de 2026: mar–vie 10:30–18:00; sáb 10:30–14:30.'
          ],
          note: 'El horario del edificio no garantiza que una cocina concreta esté sirviendo todo ese tiempo.'
        },
        {
          heading: 'Qué preguntar antes de almorzar aquí',
          paragraphs: [
            'Como esta guía no verifica cartas ni precios, conviene preguntar en el sitio: si hay mesa, hasta qué hora sirven y qué medios de pago aceptan.',
            'Si buscas algo concreto, contacta antes o revisa la puerta del local.'
          ],
          bullets: [
            'Pregunta por disponibilidad de mesa.',
            'Confirma la hora límite de servicio.',
            'Consulta medios de pago y si hay menú del día.'
          ],
          note: 'Sin valoraciones ni recomendaciones de locales concretos.'
        },
        {
          heading: 'Para quién encaja almorzar aquí',
          paragraphs: [
            'Almorzar en La Recova encaja si ya estás en el centro histórico y buscas una comida junto a tu visita al mercado, sin desplazarte lejos.',
            'Encaja menos si necesitas una carta confirmada o un local concreto de antemano: esta guía no verifica ninguno, así que conviene preguntar en el sitio.'
          ],
          bullets: [
            'Para quien ya está visitando el mercado o el centro.',
            'Para quien acepta decidir y preguntar en el sitio.',
            'No para quien necesita un local concreto confirmado antes de ir.'
          ],
          note: 'Sin recomendaciones de locales concretos.'
        },
        {
          heading: 'Alternativas en el centro histórico',
          paragraphs: [
            'Si La Recova no te encaja en ese momento, el centro histórico de La Serena concentra otros servicios. Esta guía no nombra locales concretos porque no están respaldados por las fuentes citadas.',
            'Puedes ver la página de restaurantes cerca de La Recova para situar el entorno del mercado.'
          ],
          note: 'No se presentan locales no verificados como recomendación actual.'
        },
        {
          heading: 'Cómo llegar',
          paragraphs: [
            'La Recova está en Cienfuegos 563, 1700000 La Serena, sector Cienfuegos con Cantournet. Coordenadas: -29.9016128, -71.2463272 (Plus Code 3QX3+9F).',
            'Abre la ubicación en Google Maps: https://maps.app.goo.gl/Y37TvRasJHfBQmFW6.'
          ],
          note: 'Valoración pública del mercado (terceros): 4,1 sobre 5 con 22.508 reseñas en Google Maps (4 de noviembre de 2026).'
        }
      ],
      faq: [
        {
          q: '¿Dónde puedo almorzar en La Recova?',
          a: 'Las fuentes describen restaurantes para visitantes dentro del mercado. Esta guía no recomienda locales concretos ni confirma cartas o precios; pregunta en el sitio.'
        },
        {
          q: '¿A qué hora sirven almuerzo?',
          a: 'Cada cocina fija su horario. Para el edificio, Google Maps mostró 10:00–19:00 del 26 al 30 de octubre de 2026; otras fuentes dan horarios distintos. Confirma antes de ir.'
        },
        {
          q: '¿Hay menú del día?',
          a: 'No aparece en las fuentes citadas. Pregunta en el local, ya que aquí no se puede confirmar.'
        },
        {
          q: '¿Qué pasa si está cerrado?',
          a: 'El horario de cada cocina puede ser menor que el del edificio. Si está cerrado, el centro histórico ofrece otros servicios, aunque esta guía no nombra locales concretos.'
        }
      ],
      sources: [SRC.sernaturDirectorio, SRC.turismoLaSerena, SRC.sernaturVida, SRC.maps]
    },
    en: {
      title: 'Lunch near La Recova: where to eat | La Recova La Serena',
      description:
        'Where to have lunch at La Recova in La Serena: options the sources describe, dated opening hours and what to ask on site about unverified menus and prices.',
      h1: 'Where to have lunch at La Recova',
      intro:
        'For lunch at La Recova there are visitor restaurants inside the market, in the historic centre of La Serena, according to regional tourism sources. This guide confirms no menus or prices: it sets out dated hours and what to ask on site. Each kitchen sets its own hours.',
      sections: [
        {
          heading: 'Options for lunch at La Recova',
          paragraphs: [
            'La Recova is presented as a market with visitor restaurants, within the historic centre of La Serena.',
            'A 2015 municipal decree mentions 143 stalls of different kinds, including restaurants; it is a historical figure, not a current list.'
          ],
          bullets: [
            'Visitor restaurants cited by regional tourism.',
            '143 stalls of different kinds in the 2015 decree (historical figure).',
            'Address: Cienfuegos 563, 1700000 La Serena.'
          ],
          note: 'A general description, not a list of venues.'
        },
        {
          heading: 'Hours: building and kitchen',
          paragraphs: [
            'Google Maps showed 10:00–19:00 from 26 to 30 October 2026, a holiday notice on Saturday 31 October and "closed" with an All Saints Day notice on Sunday 1 November 2026.',
            'A regional SERNATUR page, with no visible update date, lists Tuesday to Friday 10:30–19:00 and Saturday and Sunday 10:30–14:30; a June 2026 traveller report lists Tuesday to Friday 10:30–18:00 and Saturday 10:30–14:30.'
          ],
          bullets: [
            'Google Maps: 10:00–19:00 (26–30 October 2026).',
            'SERNATUR (no visible date): Tue–Fri 10:30–19:00; Sat–Sun 10:30–14:30.',
            'June 2026 report: Tue–Fri 10:30–18:00; Sat 10:30–14:30.'
          ],
          note: 'Building hours do not guarantee that a specific kitchen is serving for all of that time.'
        },
        {
          heading: 'What to ask before eating here',
          paragraphs: [
            'Because this guide verifies no menus or prices, it is worth asking on site: whether there is a table, until what time they serve and which payment methods they take.',
            'If you need something specific, make contact first or check the venue door.'
          ],
          bullets: [
            'Ask about table availability.',
            'Confirm the last serving time.',
            'Check payment methods and whether there is a set lunch menu.'
          ],
          note: 'No ratings or recommendations of specific venues.'
        },
        {
          heading: 'Which lunch visit it suits',
          paragraphs: [
            'Having lunch at La Recova suits you if you are already in the historic centre and want a meal alongside your market visit, without travelling far.',
            'It suits you less if you need a confirmed menu or a specific venue in advance: this guide verifies none, so it is worth asking on site.'
          ],
          bullets: [
            'For anyone already visiting the market or centre.',
            'For anyone happy to decide and ask on site.',
            'Not for anyone needing a specific venue confirmed before going.'
          ],
          note: 'No recommendations of specific venues.'
        },
        {
          heading: 'Alternatives in the historic centre',
          paragraphs: [
            'If La Recova does not fit your timing, the historic centre of La Serena concentrates other services. This guide names no specific venues because they are not supported by the cited sources.',
            'You can see the restaurants near La Recova page to place the market surroundings.'
          ],
          note: 'No unverified venues are presented as a current recommendation.'
        },
        {
          heading: 'Getting there',
          paragraphs: [
            'La Recova is at Cienfuegos 563, 1700000 La Serena, in the Cienfuegos and Cantournet area. Coordinates: -29.9016128, -71.2463272 (Plus Code 3QX3+9F).',
            'Open the location in Google Maps: https://maps.app.goo.gl/Y37TvRasJHfBQmFW6.'
          ],
          note: 'The public rating of the market is third-party: 4.1 out of 5 with 22,508 reviews on Google Maps (4 November 2026).'
        }
      ],
      faq: [
        {
          q: 'Where can I have lunch at La Recova?',
          a: 'The sources describe visitor restaurants inside the market. This guide recommends no specific venues and confirms no menus or prices; ask on site.'
        },
        {
          q: 'What time is lunch served?',
          a: 'Each kitchen sets its own hours. For the building, Google Maps showed 10:00–19:00 from 26 to 30 October 2026; other sources give different hours. Confirm before you go.'
        },
        {
          q: 'Is there a set lunch menu?',
          a: 'It does not appear in the cited sources. Ask at the venue, because this cannot be confirmed here.'
        },
        {
          q: 'What if it is closed?',
          a: 'Each kitchen may keep shorter hours than the building. If it is closed, the historic centre offers other services, although this guide names no specific venues.'
        }
      ],
      sources: [SRC_EN.sernaturDirectorio, SRC_EN.turismoLaSerena, SRC_EN.sernaturVida, SRC_EN.maps]
    }
  },
  {
    slug: 'mariscos',
    enSlug: 'seafood',
    group: 'C',
    priority: 'P1',
    keyword: 'mariscos la recova',
    keywordEn: 'seafood la serena',
    related: ['restaurantes', 'comida-tipica', 'donde-almorzar'],
    es: {
      title: 'Mariscos La Recova: qué saber | La Recova La Serena',
      description:
        'Mariscos en La Recova, La Serena: qué confirman las fuentes sobre la comida tradicional de Coquimbo y por qué no se nombran platos ni precios sin respaldo.',
      h1: 'Mariscos en La Recova',
      intro:
        'El turismo regional menciona la cocina tradicional de Coquimbo y los mariscos en relación con La Recova, sin detallar platos ni precios. Esta guía se limita a lo verificable y no nombra preparaciones ni locales que no pueda respaldar. El único nombre de local que usa es "Restaurante Rincón Marino – La Recova", del directorio de SERNATUR.',
      sections: [
        {
          heading: 'Mariscos y cocina de Coquimbo en las fuentes',
          paragraphs: [
            'El turismo regional menciona la cocina tradicional de Coquimbo y los mariscos como parte de la oferta asociada a La Recova.',
            'Es una mención general: no indica locales, platos ni precios dentro del mercado.'
          ],
          bullets: [
            'Cocina tradicional de Coquimbo citada de forma general.',
            'Mariscos mencionados por fuentes regionales.',
            'Sin locales, platos ni precios concretos.'
          ],
          note: 'Mención de conjunto; no es una carta ni un listado de locales.'
        },
        {
          heading: 'El nombre que sí aparece en un directorio',
          paragraphs: [
            'El directorio de servicios turísticos de SERNATUR incluye una entrada llamada "Restaurante Rincón Marino – La Recova". Es el único nombre de local que usa esta guía.',
            'Que figure en un directorio no demuestra que esté operando hoy, ni su carta. Trátalo como un dato de directorio.'
          ],
          bullets: [
            'Único nombre citado: "Restaurante Rincón Marino – La Recova".',
            'Fuente: directorio de servicios turísticos de SERNATUR.',
            'No confirma operación ni carta actuales.'
          ],
          note: 'Una entrada de directorio no es prueba de operación vigente.'
        },
        {
          heading: 'Por qué no se nombran platos ni precios',
          paragraphs: [
            'Las fuentes citadas no detallan preparaciones ni precios de mariscos. Esta guía no los inventa ni los atribuye a un local.',
            'Si te interesa un plato de mariscos en concreto, tendrás que preguntarlo directamente en el sitio.'
          ],
          bullets: [
            'Sin platos de mariscos inventados.',
            'Sin precios no respaldados.',
            'Sin atribuir platos a locales concretos.'
          ],
          note: 'Regla editorial: solo se publica lo respaldado por las fuentes citadas.'
        },
        {
          heading: 'Para quién resulta útil',
          paragraphs: [
            'Esta página sirve si te interesa la oferta de mariscos asociada a La Recova y quieres saber qué respaldan las fuentes: una mención general de la cocina tradicional de Coquimbo, sin platos ni precios.',
            'Como no se detallan preparaciones, encaja para quien está dispuesto a preguntar en el local, y no para quien busca una carta o un precio confirmados de antemano.'
          ],
          bullets: [
            'Para quien quiere una referencia realista sobre los mariscos.',
            'Para quien acepta preguntar platos y precios en el sitio.',
            'No sustituye una carta ni un listado de locales.'
          ],
          note: 'Mención general de las fuentes; no es una recomendación.'
        },
        {
          heading: 'Horarios y cómo comprobar antes de ir',
          paragraphs: [
            'Para el edificio: Google Maps mostró 10:00–19:00 entre el 26 y el 30 de octubre de 2026, con "cerrado" y aviso de Día de Todos los Santos el domingo 1 de noviembre de 2026. Una página regional de SERNATUR, sin fecha visible, indica mar–vie 10:30–19:00 y sáb–dom 10:30–14:30; un reporte de junio de 2026 indica mar–vie 10:30–18:00 y sáb 10:30–14:30.',
            'Estos horarios son del edificio, no de cada cocina. La Recova está en Cienfuegos 563, 1700000 La Serena (coordenadas -29.9016128, -71.2463272; Plus Code 3QX3+9F). Mapa: https://maps.app.goo.gl/Y37TvRasJHfBQmFW6.'
          ],
          note: 'El horario del edificio no garantiza que la cocina de mariscos esté sirviendo todo el día.'
        }
      ],
      faq: [
        {
          q: '¿Dónde comer mariscos en La Recova?',
          a: 'El turismo regional menciona mariscos y cocina tradicional de Coquimbo de forma general. Esta guía no nombra platos, locales ni precios porque no están respaldados; pregunta en el sitio.'
        },
        {
          q: '¿Qué local de mariscos aparece en las fuentes?',
          a: 'El directorio de SERNATUR incluye "Restaurante Rincón Marino – La Recova". Es un dato de directorio, no una garantía de operación actual.'
        },
        {
          q: '¿Cuánto cuesta un plato de mariscos?',
          a: 'No hay precios en las fuentes citadas y esta guía no los inventa.'
        },
        {
          q: '¿Cuál es el horario?',
          a: 'Cada cocina fija su horario. Para el edificio hay datos con fecha: Google Maps mostró 10:00–19:00 del 26 al 30 de octubre de 2026. Confirma en el sitio.'
        }
      ],
      sources: [SRC.sernaturDirectorio, SRC.sernaturVida, SRC.turismoLaSerena]
    },
    en: {
      title: 'Seafood La Serena: what to check | La Recova La Serena',
      description:
        'Seafood at La Recova in La Serena: what the sources confirm about traditional Coquimbo food and why no dishes or prices are named without support.',
      h1: 'Seafood at La Recova',
      intro:
        'Regional tourism mentions traditional Coquimbo cooking and seafood in relation to La Recova, without detailing dishes or prices. This guide sticks to what is verifiable and names no dishes or venues it cannot support. The only venue name it uses is "Restaurante Rincón Marino – La Recova", from the SERNATUR directory.',
      sections: [
        {
          heading: 'Seafood and Coquimbo cooking in the sources',
          paragraphs: [
            'Regional tourism mentions traditional Coquimbo cooking and seafood as part of the offer linked to La Recova.',
            'It is a general mention: it gives no venues, dishes or prices inside the market.'
          ],
          bullets: [
            'Traditional Coquimbo cooking cited in general terms.',
            'Seafood mentioned by regional sources.',
            'No specific venues, dishes or prices.'
          ],
          note: 'A whole-market mention; not a menu or a list of venues.'
        },
        {
          heading: 'The one name that appears in a directory',
          paragraphs: [
            'The SERNATUR tourist-services directory includes an entry called "Restaurante Rincón Marino – La Recova". It is the only venue name this guide uses.',
            'Appearing in a directory does not prove it is trading today, nor its menu. Treat it as a directory record.'
          ],
          bullets: [
            'Only name cited: "Restaurante Rincón Marino – La Recova".',
            'Source: SERNATUR tourist-services directory.',
            'It does not confirm current operation or menu.'
          ],
          note: 'A directory entry is not proof of current operation.'
        },
        {
          heading: 'Why no dishes or prices are named',
          paragraphs: [
            'The cited sources do not detail seafood preparations or prices. This guide does not invent them or attribute them to a venue.',
            'If a particular seafood dish interests you, you will need to ask directly on site.'
          ],
          bullets: [
            'No invented seafood dishes.',
            'No unsupported prices.',
            'No dishes attributed to specific venues.'
          ],
          note: 'Editorial rule: only what the cited sources support is published.'
        },
        {
          heading: 'Who it suits',
          paragraphs: [
            'This page helps if you are interested in the seafood offer linked to La Recova and want to know what the sources support: a general mention of traditional Coquimbo cooking, with no dishes or prices.',
            'Because no preparations are detailed, it suits anyone willing to ask at the venue, and not anyone looking for a confirmed menu or price in advance.'
          ],
          bullets: [
            'For anyone wanting a realistic reference on seafood.',
            'For anyone willing to ask about dishes and prices on site.',
            'It does not replace a menu or a list of venues.'
          ],
          note: 'A general mention from the sources; not a recommendation.'
        },
        {
          heading: 'Hours and how to check before you go',
          paragraphs: [
            'For the building: Google Maps showed 10:00–19:00 from 26 to 30 October 2026, with "closed" and an All Saints Day notice on Sunday 1 November 2026. A regional SERNATUR page, with no visible date, lists Tue–Fri 10:30–19:00 and Sat–Sun 10:30–14:30; a June 2026 report lists Tue–Fri 10:30–18:00 and Sat 10:30–14:30.',
            'These are building hours, not those of each kitchen. La Recova is at Cienfuegos 563, 1700000 La Serena (coordinates -29.9016128, -71.2463272; Plus Code 3QX3+9F). Map: https://maps.app.goo.gl/Y37TvRasJHfBQmFW6.'
          ],
          note: 'Building hours do not guarantee that the seafood kitchen is serving all day.'
        }
      ],
      faq: [
        {
          q: 'Where can I eat seafood at La Recova?',
          a: 'Regional tourism mentions seafood and traditional Coquimbo cooking in general terms. This guide names no dishes, venues or prices because they are not supported; ask on site.'
        },
        {
          q: 'Which seafood venue appears in the sources?',
          a: 'The SERNATUR directory includes "Restaurante Rincón Marino – La Recova". It is a directory record, not a guarantee of current operation.'
        },
        {
          q: 'How much does a seafood dish cost?',
          a: 'There are no prices in the cited sources and this guide does not invent them.'
        },
        {
          q: 'What are the opening hours?',
          a: 'Each kitchen sets its own hours. For the building there are dated figures: Google Maps showed 10:00–19:00 from 26 to 30 October 2026. Confirm on site.'
        }
      ],
      sources: [SRC_EN.sernaturDirectorio, SRC_EN.sernaturVida, SRC_EN.turismoLaSerena]
    }
  },
  {
    slug: 'cafeterias-cercanas',
    enSlug: 'cafes-nearby',
    group: 'C',
    priority: 'P1',
    keyword: 'cafeterias cerca de la recova',
    keywordEn: 'cafes near la recova',
    related: ['restaurantes-cerca', 'donde-almorzar', 'centro-historico'],
    es: {
      title: 'Cafeterías cerca de La Recova: qué saber | La Recova La Serena',
      description:
        'Cafeterías cerca de La Recova en La Serena: qué se puede confirmar, qué no aparece en las fuentes y qué conviene comprobar antes de sentarte en el centro.',
      h1: 'Cafeterías cerca de La Recova',
      intro:
        'Las fuentes aprobadas de esta guía no mencionan cafeterías concretas cerca de La Recova, así que aquí no se nombran locales. Lo que sí puede decirse es que el mercado cita fruta y productos regionales y que está en el centro histórico de La Serena. Esta guía es independiente y no oficial.',
      sections: [
        {
          heading: 'Qué se puede confirmar sobre cafeterías',
          paragraphs: [
            'Las fuentes aprobadas de esta guía describen artesanía, fruta y restaurantes para visitantes en La Recova, y el centro histórico alrededor. No mencionan cafeterías concretas.',
            'Por eso esta página no nombra cafés ni locales: no hay respaldo documental. Sí explica qué puedes esperar y qué comprobar.'
          ],
          bullets: [
            'Sin nombres de cafeterías en las fuentes citadas.',
            'La Recova se describe como mercado de artesanía, fruta y restaurantes.',
            'El entorno es el centro histórico de La Serena.'
          ],
          note: 'No se inventan nombres de cafeterías; lo no documentado se declara como no verificado.'
        },
        {
          heading: 'Qué ofrece el mercado en su lugar',
          paragraphs: [
            'Si buscas algo ligero, el mercado cita fruta y productos regionales entre su oferta, además de la papaya en almíbar (papaya confitada) como producto característico.',
            'Son productos citados por el turismo regional; no equivalen a un servicio de cafetería confirmado.'
          ],
          bullets: [
            'Fruta y productos regionales entre la oferta.',
            'Papaya en almíbar (papaya confitada) citada como producto característico.',
            'Sin confirmación de servicio de cafetería.'
          ],
          note: 'Producto citado, no un local ni un servicio concretos.'
        },
        {
          heading: 'El centro histórico alrededor',
          paragraphs: [
            'La Recova se sitúa en el centro histórico, sector Cienfuegos con Cantournet. Las fuentes de turismo regional describen esa zona como área urbana de la ciudad.',
            'Esta guía no detalla qué cafeterías hay en el entorno, porque no están respaldadas por las fuentes citadas.'
          ],
          bullets: [
            'Ubicación en el centro histórico de La Serena.',
            'Zona urbana descrita por el turismo regional.',
            'Sin listado de locales en esta guía.'
          ],
          note: 'Descripción de zona; no es un directorio de locales.'
        },
        {
          heading: 'Para quién resulta útil',
          paragraphs: [
            'Esta página sirve si buscas un café en la zona del mercado: explica con honestidad que las fuentes aprobadas no nombran cafeterías concretas y qué puedes hacer en su lugar.',
            'Encaja para quien prefiere una referencia verificada antes que una lista de nombres sin respaldo.'
          ],
          bullets: [
            'Para quien busca orientación sobre el entorno del mercado.',
            'Para quien valora no recibir nombres sin respaldo.',
            'No es un listado de cafeterías concretas.'
          ],
          note: 'Sin nombres inventados: lo no documentado se declara como no verificado.'
        },
        {
          heading: 'Qué comprobar en el sitio',
          paragraphs: [
            'Antes de entrar, conviene comprobar si el local está abierto, qué horario tiene y si sirve lo que buscas. Esta guía no puede confirmarlo por ti.',
            'Ten en cuenta el horario del edificio: Google Maps mostró 10:00–19:00 entre el 26 y el 30 de octubre de 2026, con "cerrado" el domingo 1 de noviembre de 2026 por Día de Todos los Santos; otras fuentes dan horarios más cortos.'
          ],
          bullets: [
            'Comprueba apertura y horario en la puerta.',
            'Pregunta qué se sirve y los medios de pago.',
            'El horario del edificio no garantiza cada local.'
          ],
          note: 'Horarios de fuentes con fecha y de otra fuente sin fecha de actualización visible; pueden cambiar.'
        },
        {
          heading: 'Cómo ubicar la zona',
          paragraphs: [
            'La Recova está en Cienfuegos 563, 1700000 La Serena (coordenadas -29.9016128, -71.2463272; Plus Code 3QX3+9F).',
            'Enlace de Google Maps: https://maps.app.goo.gl/Y37TvRasJHfBQmFW6.'
          ],
          note: 'Valoración pública de terceros: 4,1 sobre 5 con 22.508 reseñas en Google Maps (4 de noviembre de 2026); no es la opinión de este sitio.'
        }
      ],
      faq: [
        {
          q: '¿Hay cafeterías dentro de La Recova?',
          a: 'Las fuentes citadas no mencionan cafeterías concretas dentro del mercado. Describen artesanía, fruta y restaurantes para visitantes. Esta guía no nombra locales sin respaldo.'
        },
        {
          q: '¿Dónde puedo tomar un café cerca?',
          a: 'No se puede confirmar con las fuentes de esta guía. El entorno es el centro histórico de La Serena; conviene comprobar en el sitio.'
        },
        {
          q: '¿Qué productos ligeros menciona el mercado?',
          a: 'Fruta y productos regionales, además de la papaya en almíbar (papaya confitada) como producto característico.'
        },
        {
          q: '¿Cuál es el horario?',
          a: 'Para el edificio, Google Maps mostró 10:00–19:00 del 26 al 30 de octubre de 2026, con cierre el domingo 1 de noviembre de 2026. Otras fuentes dan horarios más cortos.'
        }
      ],
      sources: [SRC.turismoLaSerena, SRC.sernaturVida, SRC.chileTravel, SRC.maps]
    },
    en: {
      title: 'Cafes near La Recova: what to know | La Recova La Serena',
      description:
        'Cafes near La Recova in La Serena: what can be confirmed, what the sources do not list and what to check before you sit down in the city centre.',
      h1: 'Cafes near La Recova',
      intro:
        'The sources approved for this guide do not mention specific cafes near La Recova, so no venues are named here. What can be said is that the market cites fruit and regional products and that it stands in the historic centre of La Serena. This guide is independent and not official.',
      sections: [
        {
          heading: 'What can be confirmed about cafes',
          paragraphs: [
            'The sources approved for this guide describe crafts, fruit and visitor restaurants at La Recova, and the historic centre around it. They mention no specific cafes.',
            'That is why this page names no cafes or venues: there is no documentary support. It does explain what you can expect and what to check.'
          ],
          bullets: [
            'No cafe names in the cited sources.',
            'La Recova is described as a market of crafts, fruit and restaurants.',
            'The setting is the historic centre of La Serena.'
          ],
          note: 'No cafe names are invented; anything undocumented is stated as unverified.'
        },
        {
          heading: 'What the market offers instead',
          paragraphs: [
            'If you want something light, the market cites fruit and regional products in its offer, plus papayas in syrup (papaya confitada) as a characteristic product.',
            'These are products cited by regional tourism; they do not amount to a confirmed cafe service.'
          ],
          bullets: [
            'Fruit and regional products in the offer.',
            'Papayas in syrup (papaya confitada) cited as a characteristic product.',
            'No confirmation of a cafe service.'
          ],
          note: 'A cited product, not a specific venue or service.'
        },
        {
          heading: 'The historic centre around it',
          paragraphs: [
            'La Recova stands in the historic centre, in the Cienfuegos and Cantournet area. Regional tourism sources describe that zone as an urban area of the city.',
            'This guide does not detail which cafes are in the surroundings, because they are not supported by the cited sources.'
          ],
          bullets: [
            'Location in the historic centre of La Serena.',
            'An urban zone described by regional tourism.',
            'No list of venues in this guide.'
          ],
          note: 'A zone description; not a directory of venues.'
        },
        {
          heading: 'Who it suits',
          paragraphs: [
            'This page helps if you are looking for a coffee in the market area: it states honestly that the approved sources name no specific cafes and what you can do instead.',
            'It suits anyone who prefers a verified reference over an unsupported list of names.'
          ],
          bullets: [
            'For anyone seeking orientation around the market.',
            'For anyone who values not being given unsupported names.',
            'It is not a list of specific cafes.'
          ],
          note: 'No invented names: anything undocumented is stated as unverified.'
        },
        {
          heading: 'What to check on site',
          paragraphs: [
            'Before going in, it is worth checking whether the place is open, what its hours are and whether it serves what you want. This guide cannot confirm that for you.',
            'Keep the building hours in mind: Google Maps showed 10:00–19:00 from 26 to 30 October 2026, with "closed" on Sunday 1 November 2026 for All Saints Day; other sources give shorter hours.'
          ],
          bullets: [
            'Check opening and hours at the door.',
            'Ask what is served and about payment methods.',
            'Building hours do not guarantee each venue.'
          ],
          note: 'Hours come from dated sources and from another source with no visible update date; they can change.'
        },
        {
          heading: 'How to locate the area',
          paragraphs: [
            'La Recova is at Cienfuegos 563, 1700000 La Serena (coordinates -29.9016128, -71.2463272; Plus Code 3QX3+9F).',
            'Google Maps link: https://maps.app.goo.gl/Y37TvRasJHfBQmFW6.'
          ],
          note: 'Third-party public rating: 4.1 out of 5 with 22,508 reviews on Google Maps (4 November 2026); it is not the opinion of this site.'
        }
      ],
      faq: [
        {
          q: 'Are there cafes inside La Recova?',
          a: 'The cited sources mention no specific cafes inside the market. They describe crafts, fruit and visitor restaurants. This guide names no venues without support.'
        },
        {
          q: 'Where can I get a coffee nearby?',
          a: 'It cannot be confirmed with the sources for this guide. The setting is the historic centre of La Serena; it is worth checking on site.'
        },
        {
          q: 'What light products does the market mention?',
          a: 'Fruit and regional products, plus papayas in syrup (papaya confitada) as a characteristic product.'
        },
        {
          q: 'What are the opening hours?',
          a: 'For the building, Google Maps showed 10:00–19:00 from 26 to 30 October 2026, with a closure on Sunday 1 November 2026. Other sources give shorter hours.'
        }
      ],
      sources: [SRC_EN.turismoLaSerena, SRC_EN.sernaturVida, SRC_EN.chileTravel, SRC_EN.maps]
    }
  },
  {
    slug: 'comer-con-ninos',
    enSlug: 'eating-with-kids',
    group: 'C',
    priority: 'P2',
    keyword: 'comer con niños cerca de la recova',
    keywordEn: 'eating with kids la serena',
    related: ['visita-en-familia', 'restaurantes', 'donde-almorzar'],
    es: {
      title: 'Comer con niños cerca de La Recova | La Recova La Serena',
      description:
        'Comer con niños cerca de La Recova, en La Serena: qué se sabe, qué no está confirmado y qué preguntar sobre espacio, menús y horarios antes de ir.',
      h1: 'Comer con niños cerca de La Recova',
      intro:
        'Puede ser práctico comer con niños en La Recova si ya estás paseando por el centro histórico de La Serena, porque el mercado cita restaurantes para visitantes. Las fuentes de esta guía no describen servicios familiares concretos. Esta guía no los da por hechos y explica qué preguntar.',
      sections: [
        {
          heading: 'Comer con niños dentro de La Recova',
          paragraphs: [
            'La Recova se presenta como un mercado con restaurantes para visitantes dentro del centro histórico de La Serena. Puede ser una opción práctica si ya estás paseando por la zona con niños.',
            'Las fuentes de esta guía no describen servicios específicos para familias, como tronas, menús infantiles o zonas de juego.'
          ],
          bullets: [
            'Restaurantes para visitantes dentro del mercado.',
            'Ubicación en el centro histórico, útil si ya estás cerca.',
            'Sin servicios familiares confirmados en las fuentes.'
          ],
          note: 'No se inventan servicios para niños; lo no confirmado se declara como no verificado.'
        },
        {
          heading: 'Qué no está confirmado',
          paragraphs: [
            'No hay en las fuentes citadas datos sobre tronas, menús para niños, espacios de juego ni accesibilidad. Esta guía no los da por hechos.',
            'Tampoco se confirman precios ni locales concretos.'
          ],
          bullets: [
            'Sin datos de tronas o menús infantiles.',
            'Sin información de zonas de juego.',
            'Sin precios ni locales verificados.'
          ],
          note: 'El detalle está limitado por las fuentes; no se rellena con suposiciones.'
        },
        {
          heading: 'Qué preguntar antes de entrar',
          paragraphs: [
            'Conviene preguntar en la puerta si el local es apto para niños, si hay sitio para cochecito y si disponen de lo que necesitas.',
            'Como cada cocina fija su horario, pregunta también hasta qué hora sirven.'
          ],
          bullets: [
            'Disponibilidad de sitio para cochecito.',
            'Adecuación del local para niños.',
            'Hora límite de servicio y medios de pago.'
          ],
          note: 'Sin recomendaciones de locales concretos.'
        },
        {
          heading: 'Para qué tipo de visita encaja',
          paragraphs: [
            'Encaja si viajas con niños y ya estás paseando por el centro histórico: el mercado cita restaurantes para visitantes y queda cerca de otros puntos del centro.',
            'Encaja menos si necesitas servicios familiares confirmados, como tronas o menús infantiles: las fuentes no los describen y esta guía no los da por hechos.'
          ],
          bullets: [
            'Para familias que ya están recorriendo el centro.',
            'Para quien acepta preguntar por espacio y horario en el local.',
            'No para quien necesita servicios infantiles confirmados de antemano.'
          ],
          note: 'Sin servicios familiares inventados.'
        },
        {
          heading: 'Horarios y momentos de la visita',
          paragraphs: [
            'Para el edificio: Google Maps mostró 10:00–19:00 entre el 26 y el 30 de octubre de 2026; una página regional de SERNATUR, sin fecha visible, indica mar–vie 10:30–19:00 y sáb–dom 10:30–14:30; un reporte de junio de 2026 indica mar–vie 10:30–18:00 y sáb 10:30–14:30.',
            'Los fines de semana las fuentes dan horarios más cortos, así que conviene llegar con margen.'
          ],
          bullets: [
            'Google Maps: 10:00–19:00 (26–30 de octubre de 2026).',
            'Otras fuentes: sábados más cortos (10:30–14:30).',
            'El horario del edificio no garantiza cada cocina.'
          ],
          note: 'Los horarios pueden cambiar; confirma antes de ir con niños.'
        },
        {
          heading: 'Cómo llegar',
          paragraphs: [
            'La Recova está en Cienfuegos 563, 1700000 La Serena (coordenadas -29.9016128, -71.2463272; Plus Code 3QX3+9F).',
            'Enlace de Google Maps para orientarte: https://maps.app.goo.gl/Y37TvRasJHfBQmFW6.'
          ],
          note: 'Guía independiente y no oficial.'
        }
      ],
      faq: [
        {
          q: '¿Es un buen lugar para comer con niños?',
          a: 'Puede ser práctico si ya estás en el centro histórico, porque el mercado cita restaurantes para visitantes. Las fuentes no describen servicios familiares concretos y esta guía no los da por hechos.'
        },
        {
          q: '¿Hay menús infantiles o tronas?',
          a: 'No está confirmado en las fuentes citadas. Pregunta directamente en el local.'
        },
        {
          q: '¿Cuál es el mejor momento para ir con niños?',
          a: 'No se puede determinar con las fuentes. Los fines de semana se citan horarios más cortos, así que conviene ir con margen y comprobar en el sitio.'
        },
        {
          q: '¿Dónde está La Recova?',
          a: 'En Cienfuegos 563, 1700000 La Serena. Coordenadas -29.9016128, -71.2463272; el enlace de Google Maps está en esta página.'
        }
      ],
      sources: [SRC.turismoLaSerena, SRC.chileTravel, SRC.sernaturVida, SRC.maps]
    },
    en: {
      title: 'Eating with kids La Serena: guide | La Recova La Serena',
      description:
        'Eating with kids near La Recova in La Serena: what is known, what is not confirmed and what to ask about space, menus and hours before you go.',
      h1: 'Eating with kids near La Recova',
      intro:
        'Eating with kids at La Recova can be practical if you are already walking the historic centre of La Serena, because the market cites visitor restaurants. The sources for this guide do not describe specific family services. This guide does not assume them and explains what to ask.',
      sections: [
        {
          heading: 'Eating with kids inside La Recova',
          paragraphs: [
            'La Recova is presented as a market with visitor restaurants within the historic centre of La Serena. It can be a practical option if you are already walking the area with children.',
            'The sources for this guide do not describe specific family services, such as high chairs, children menus or play areas.'
          ],
          bullets: [
            'Visitor restaurants inside the market.',
            'Location in the historic centre, useful if you are already nearby.',
            'No family services confirmed in the sources.'
          ],
          note: 'No children services are invented; anything unconfirmed is stated as unverified.'
        },
        {
          heading: 'What is not confirmed',
          paragraphs: [
            'The cited sources have no data on high chairs, children menus, play spaces or accessibility. This guide does not take them for granted.',
            'No prices or specific venues are confirmed either.'
          ],
          bullets: [
            'No data on high chairs or children menus.',
            'No information on play areas.',
            'No verified prices or venues.'
          ],
          note: 'Detail is limited by the sources; it is not filled in with assumptions.'
        },
        {
          heading: 'What to ask before you go in',
          paragraphs: [
            'It is worth asking at the door whether the venue is suitable for children, whether there is room for a pushchair and whether they have what you need.',
            'Because each kitchen sets its own hours, also ask until what time they serve.'
          ],
          bullets: [
            'Room for a pushchair.',
            'Suitability of the venue for children.',
            'Last serving time and payment methods.'
          ],
          note: 'No recommendations of specific venues.'
        },
        {
          heading: 'Which kind of visit it suits',
          paragraphs: [
            'It suits you if you are travelling with children and already walking the historic centre: the market cites visitor restaurants and is close to other points in the centre.',
            'It suits you less if you need confirmed family services, such as high chairs or kids menus: the sources do not describe them and this guide does not assume them.'
          ],
          bullets: [
            'For families already exploring the centre.',
            'For anyone happy to ask about space and hours at the venue.',
            'Not for anyone needing confirmed child services in advance.'
          ],
          note: 'No invented family services.'
        },
        {
          heading: 'Hours and timing your visit',
          paragraphs: [
            'For the building: Google Maps showed 10:00–19:00 from 26 to 30 October 2026; a regional SERNATUR page, with no visible date, lists Tue–Fri 10:30–19:00 and Sat–Sun 10:30–14:30; a June 2026 report lists Tue–Fri 10:30–18:00 and Sat 10:30–14:30.',
            'At weekends the sources give shorter hours, so it is worth arriving with some margin.'
          ],
          bullets: [
            'Google Maps: 10:00–19:00 (26–30 October 2026).',
            'Other sources: shorter Saturdays (10:30–14:30).',
            'Building hours do not guarantee each kitchen.'
          ],
          note: 'Hours can change; confirm before heading out with children.'
        },
        {
          heading: 'Getting there',
          paragraphs: [
            'La Recova is at Cienfuegos 563, 1700000 La Serena (coordinates -29.9016128, -71.2463272; Plus Code 3QX3+9F).',
            'Google Maps link to orient yourself: https://maps.app.goo.gl/Y37TvRasJHfBQmFW6.'
          ],
          note: 'Independent, non-official guide.'
        }
      ],
      faq: [
        {
          q: 'Is it a good place to eat with kids?',
          a: 'It can be practical if you are already in the historic centre, because the market cites visitor restaurants. The sources describe no specific family services and this guide does not take them for granted.'
        },
        {
          q: 'Are there children menus or high chairs?',
          a: 'It is not confirmed in the cited sources. Ask directly at the venue.'
        },
        {
          q: 'What is the best time to go with kids?',
          a: 'It cannot be determined from the sources. At weekends shorter hours are cited, so it is worth going with some margin and checking on site.'
        },
        {
          q: 'Where is La Recova?',
          a: 'At Cienfuegos 563, 1700000 La Serena. Coordinates -29.9016128, -71.2463272; the Google Maps link is on this page.'
        }
      ],
      sources: [SRC_EN.turismoLaSerena, SRC_EN.chileTravel, SRC_EN.sernaturVida, SRC_EN.maps]
    }
  },
  {
    slug: 'restaurantes-cerca',
    enSlug: 'restaurants-nearby',
    group: 'C',
    priority: 'P1',
    keyword: 'restaurantes cerca de la recova',
    keywordEn: 'restaurants near la recova',
    related: ['restaurantes', 'centro-historico', 'que-ver-cerca'],
    es: {
      title: 'Restaurantes cerca de La Recova: centro | La Recova La Serena',
      description:
        'Restaurantes cerca de La Recova, en el centro histórico de La Serena: qué se sabe del entorno, la referencia de SERNATUR y qué no conviene dar por cierto.',
      h1: 'Restaurantes cerca de La Recova',
      intro:
        'La Recova está en el centro histórico de La Serena, la zona donde se concentra el interés turístico de la ciudad. Esta guía no nombra restaurantes concretos del entorno, porque no están respaldados por las fuentes citadas. Usa La Recova como referencia para ubicarte.',
      sections: [
        {
          heading: 'Restaurantes en el centro histórico',
          paragraphs: [
            'La Recova está dentro del centro histórico de La Serena, en el sector de Cienfuegos con Cantournet. Esa zona concentra el interés turístico de la ciudad.',
            'Esta guía no nombra restaurantes concretos del entorno, porque no están respaldados por las fuentes citadas.'
          ],
          bullets: [
            'La Recova se ubica en el centro histórico.',
            'Dirección: Cienfuegos 563, 1700000 La Serena.',
            'Sin nombres de locales en esta guía.'
          ],
          note: 'No se presentan locales no verificados como recomendación actual.'
        },
        {
          heading: 'La Recova dentro del centro',
          paragraphs: [
            'El mercado cita artesanía, fruta y restaurantes para visitantes. Un decreto municipal de 2015 menciona 143 puestos de distinto tipo, entre ellos restaurantes; es un dato histórico, no un censo actual.',
            'Las fuentes de Chile Travel presentan La Serena y Coquimbo como destino, con su centro histórico entre los atractivos.'
          ],
          bullets: [
            'Artesanía, fruta y restaurantes citados en el mercado.',
            '143 puestos de distinto tipo en el decreto de 2015 (histórico).',
            'La Serena y Coquimbo presentados como destino por Chile Travel.'
          ],
          note: 'Dato histórico; no indica cuántos locales funcionan hoy.'
        },
        {
          heading: 'La referencia de SERNATUR',
          paragraphs: [
            'El directorio de servicios turísticos de SERNATUR incluye una entrada llamada "Restaurante Rincón Marino – La Recova". Es el único nombre de local que usa esta guía.',
            'Es un dato de directorio: no prueba que el local esté operando hoy, ni su carta ni su horario.'
          ],
          bullets: [
            'Único nombre citado: "Restaurante Rincón Marino – La Recova".',
            'Fuente: directorio de servicios turísticos de SERNATUR.',
            'No es prueba de operación vigente.'
          ],
          note: 'Una entrada de directorio no demuestra operación actual.'
        },
        {
          heading: 'Para quién resulta útil',
          paragraphs: [
            'Esta página sirve para situar La Recova dentro del centro histórico y entender el entorno gastronómico sin nombres no verificados.',
            'Encaja para quien planifica por zonas y prefiere comprobar los locales al llegar, en lugar de fiarse de una lista sin respaldo.'
          ],
          bullets: [
            'Para quien quiere ubicarse antes de elegir dónde comer.',
            'Para quien acepta comprobar los locales en el sitio.',
            'No es un listado de restaurantes cercanos.'
          ],
          note: 'No se presentan locales no verificados como recomendación actual.'
        },
        {
          heading: 'Qué no conviene dar por cierto',
          paragraphs: [
            'No se afirman aquí nombres de restaurantes cercanos, distancias ni precios, porque no están respaldados por las fuentes citadas.',
            'La valoración pública del mercado es de terceros: 4,1 sobre 5 con 22.508 reseñas en Google Maps (4 de noviembre de 2026). No es la opinión de este sitio.'
          ],
          bullets: [
            'Sin nombres de restaurantes cercanos inventados.',
            'Sin distancias ni precios no verificados.',
            'Valoración pública tratada como dato de terceros.'
          ],
          note: 'Guía independiente y no oficial.'
        },
        {
          heading: 'Cómo ubicar la zona',
          paragraphs: [
            'Toma La Recova como referencia del centro histórico: Cienfuegos 563, 1700000 La Serena. Coordenadas: -29.9016128, -71.2463272 (Plus Code 3QX3+9F).',
            'Enlace de Google Maps: https://maps.app.goo.gl/Y37TvRasJHfBQmFW6.'
          ],
          note: 'Horarios del edificio (con fecha): Google Maps mostró 10:00–19:00 entre el 26 y el 30 de octubre de 2026; cada local fija los suyos.'
        }
      ],
      faq: [
        {
          q: '¿Qué restaurantes hay cerca de La Recova?',
          a: 'Las fuentes citadas no permiten nombrar restaurantes concretos del entorno. El mercado describe restaurantes para visitantes y SERNATUR incluye "Restaurante Rincón Marino – La Recova", un dato de directorio.'
        },
        {
          q: '¿La Recova está en el centro histórico?',
          a: 'Sí. Se ubica en el centro histórico de La Serena, sector Cienfuegos con Cantournet, en Cienfuegos 563, 1700000.'
        },
        {
          q: '¿Hay un listado fiable de locales cercanos?',
          a: 'Esta guía no lo ofrece, porque no está respaldado por las fuentes citadas. Conviene comprobar en el sitio.'
        },
        {
          q: '¿Cuál es la valoración del mercado?',
          a: 'Según Google Maps, 4,1 sobre 5 con 22.508 reseñas (4 de noviembre de 2026). Es una valoración de terceros, no de este sitio.'
        }
      ],
      sources: [SRC.turismoLaSerena, SRC.chileTravel, SRC.sernaturDirectorio, SRC.maps]
    },
    en: {
      title: 'Restaurants near La Recova: centre | La Recova La Serena',
      description:
        'Restaurants near La Recova in the historic centre of La Serena: what is known about the area, the SERNATUR reference and what is best not assumed.',
      h1: 'Restaurants near La Recova',
      intro:
        'La Recova stands in the historic centre of La Serena, the area where the city tourist interest is concentrated. This guide names no specific restaurants nearby, because they are not supported by the sources cited. Use La Recova as your reference point.',
      sections: [
        {
          heading: 'Restaurants in the historic centre',
          paragraphs: [
            'La Recova stands within the historic centre of La Serena, in the Cienfuegos and Cantournet area. That zone concentrates the tourist interest of the city.',
            'This guide names no specific restaurants nearby, because they are not supported by the cited sources.'
          ],
          bullets: [
            'La Recova stands in the historic centre.',
            'Address: Cienfuegos 563, 1700000 La Serena.',
            'No venue names in this guide.'
          ],
          note: 'No unverified venues are presented as a current recommendation.'
        },
        {
          heading: 'La Recova within the centre',
          paragraphs: [
            'The market cites crafts, fruit and visitor restaurants. A 2015 municipal decree mentions 143 stalls of different kinds, including restaurants; it is a historical figure, not a current census.',
            'Chile Travel sources present La Serena and Coquimbo as a destination, with its historic centre among the attractions.'
          ],
          bullets: [
            'Crafts, fruit and restaurants cited at the market.',
            '143 stalls of different kinds in the 2015 decree (historical).',
            'La Serena and Coquimbo presented as a destination by Chile Travel.'
          ],
          note: 'A historical figure; it does not show how many venues operate today.'
        },
        {
          heading: 'The SERNATUR reference',
          paragraphs: [
            'The SERNATUR tourist-services directory includes an entry called "Restaurante Rincón Marino – La Recova". It is the only venue name this guide uses.',
            'It is a directory record: it does not prove the venue is trading today, nor its menu or hours.'
          ],
          bullets: [
            'Only name cited: "Restaurante Rincón Marino – La Recova".',
            'Source: SERNATUR tourist-services directory.',
            'It is not proof of current operation.'
          ],
          note: 'A directory entry does not demonstrate current operation.'
        },
        {
          heading: 'Who it suits',
          paragraphs: [
            'This page helps you place La Recova within the historic centre and understand the dining area without unverified names.',
            'It suits anyone planning by area who prefers to check venues on arrival rather than rely on an unsupported list.'
          ],
          bullets: [
            'For anyone wanting to orient themselves before choosing where to eat.',
            'For anyone happy to check venues on site.',
            'It is not a list of nearby restaurants.'
          ],
          note: 'No unverified venues are presented as a current recommendation.'
        },
        {
          heading: 'What is best not assumed',
          paragraphs: [
            'No names of nearby restaurants, distances or prices are asserted here, because they are not supported by the cited sources.',
            'The public rating of the market is third-party: 4.1 out of 5 with 22,508 reviews on Google Maps (4 November 2026). It is not the opinion of this site.'
          ],
          bullets: [
            'No invented names of nearby restaurants.',
            'No unverified distances or prices.',
            'Public rating treated as third-party data.'
          ],
          note: 'Independent, non-official guide.'
        },
        {
          heading: 'How to locate the area',
          paragraphs: [
            'Use La Recova as your reference for the historic centre: Cienfuegos 563, 1700000 La Serena. Coordinates: -29.9016128, -71.2463272 (Plus Code 3QX3+9F).',
            'Google Maps link: https://maps.app.goo.gl/Y37TvRasJHfBQmFW6.'
          ],
          note: 'Building hours (dated): Google Maps showed 10:00–19:00 from 26 to 30 October 2026; each venue sets its own.'
        }
      ],
      faq: [
        {
          q: 'What restaurants are near La Recova?',
          a: 'The cited sources do not allow naming specific nearby restaurants. The market describes visitor restaurants and SERNATUR includes "Restaurante Rincón Marino – La Recova", a directory record.'
        },
        {
          q: 'Is La Recova in the historic centre?',
          a: 'Yes. It stands in the historic centre of La Serena, in the Cienfuegos and Cantournet area, at Cienfuegos 563, 1700000.'
        },
        {
          q: 'Is there a reliable list of nearby venues?',
          a: 'This guide does not offer one, because it is not supported by the cited sources. It is worth checking on site.'
        },
        {
          q: 'What is the market rating?',
          a: 'According to Google Maps, 4.1 out of 5 with 22,508 reviews (4 November 2026). It is a third-party rating, not the opinion of this site.'
        }
      ],
      sources: [SRC_EN.turismoLaSerena, SRC_EN.chileTravel, SRC_EN.sernaturDirectorio, SRC_EN.maps]
    }
  }
];
