import type { ContentPage } from './types';
import { SRC, SRC_EN } from './sources';

export const pagesAlrededores: ContentPage[] = [
  {
    slug: 'que-ver-cerca',
    enSlug: 'what-to-see-nearby',
    group: 'E',
    priority: 'P0',
    keyword: 'qué ver cerca de la recova',
    keywordEn: 'what to see near la recova',
    related: ['catedral-la-serena', 'iglesia-santo-domingo', 'iglesia-san-agustin', 'plaza-de-armas', 'museo-arqueologico', 'iglesias-historicas', 'centro-historico', 'itinerario-1-hora', 'itinerario-medio-dia'],
    es: {
      title: 'Qué ver cerca de La Recova: centro histórico | La Recova La Serena',
      description:
        'Qué ver cerca de La Recova en La Serena: Plaza de Armas, Museo Arqueológico, iglesias históricas y el centro. Qué mencionan las fuentes y qué confirmar antes de ir.',
      h1: 'Qué ver cerca de La Recova',
      intro:
        'La Recova está en el centro histórico de La Serena, en Cienfuegos 563. Caminando desde el mercado se llega a otros puntos del casco antiguo, como la Plaza de Armas, el Museo Arqueológico de La Serena, la Iglesia de San Agustín y la Catedral, que cita el portal regional de turismo. Esta página ordena esas opciones para que elijas según el tiempo que tengas.',
      sections: [
        {
          heading: 'Por qué partir de La Recova',
          paragraphs: [
            'El mercado funciona como punto de partida: está en el corazón del centro y las fuentes regionales lo presentan junto a otros lugares del casco antiguo.',
            'Caminar desde aquí evita mover el auto entre puntos cercanos, aunque el trayecto real depende de tu origen y de las calles habilitadas.'
          ],
          bullets: [
            'Punto de partida en pleno centro histórico.',
            'Varios puntos citados a distancia a pie.',
            'Sin tiempos garantizados: dependen de tu ruta.'
          ],
          note: 'No se publican minutos de caminata ni rutas fijas: cambian según el punto de partida.'
        },
        {
          heading: 'Los lugares que citan las fuentes',
          paragraphs: [
            'El portal regional de turismo menciona en el centro la Plaza de Armas, el Museo Arqueológico de La Serena (Cordovéz esquina Cienfuegos), la Iglesia de San Agustín y la Catedral de La Serena.',
            'Cada uno tiene su propio horario y condiciones de entrada, que conviene confirmar por separado antes de sumarlo al plan.'
          ],
          bullets: [
            'Plaza de Armas de La Serena.',
            'Museo Arqueológico de La Serena.',
            'Iglesia de San Agustín.',
            'Catedral de La Serena.'
          ],
          note: 'Son lugares citados por fuentes de turismo regionales, no locales recomendados por este sitio.'
        },
        {
          heading: 'Cómo armar el recorrido',
          paragraphs: [
            'Si tienes poco tiempo, elige un punto además del mercado. Con más horas, combina dos o tres en una caminata por el centro.',
            'Antes de salir, comprueba el horario de cada lugar: no todos abren el mismo día ni a la misma hora.'
          ],
          bullets: [
            'Poco tiempo: el mercado y un punto cercano.',
            'Medio día: dos o tres puntos del centro.',
            'Día completo: el centro más otro sector de la ciudad.'
          ]
        },
        {
          heading: 'Qué confirmar antes de ir',
          paragraphs: [
            'Confirma horarios, si hay entrada y si el lugar abre ese día. Esta guía no verifica precios ni calendarios de los puntos cercanos.'
          ],
          note: 'Guía independiente y no oficial.'
        }
      ],
      faq: [
        { q: '¿Qué puedo ver cerca de La Recova?', a: 'El portal regional de turismo menciona en el centro la Plaza de Armas, el Museo Arqueológico de La Serena, la Iglesia de San Agustín y la Catedral. Confirma el horario de cada uno antes de ir.' },
        { q: '¿Se puede hacer todo caminando?', a: 'Los puntos citados están en el centro histórico, a distancia a pie del mercado, pero el trayecto real depende de tu origen y de las calles habilitadas. Esta guía no publica tiempos.' },
        { q: '¿Cuántos lugares puedo ver en medio día?', a: 'Depende del tiempo que dediques a cada uno. Con medio día suele alcanzar para el mercado y dos o tres puntos del centro, siempre que confirmes sus horarios.' },
        { q: '¿Los horarios de esos lugares coinciden con el del mercado?', a: 'No necesariamente. Cada lugar tiene su propio horario, así que conviene revisarlo por separado antes de organizar el recorrido.' }
      ],
      sources: [SRC.sernaturPatrimonio, SRC.sernaturVida, SRC.turismoLaSerena, SRC.maps]
    },
    en: {
      title: 'What to see near La Recova: historic centre | La Recova La Serena',
      description:
        'What to see near La Recova in La Serena: Plaza de Armas, the archaeological museum, historic churches and the centre. What the sources mention and what to check first.',
      h1: 'What to see near La Recova',
      intro:
        'La Recova sits in the historic centre of La Serena, at Cienfuegos 563. Walking from the market you reach other points of the old town, such as the Plaza de Armas, the Museo Arqueológico de La Serena, the Iglesia de San Agustín and the cathedral, which the regional tourism portal mentions. This page orders those options so you can choose by the time you have.',
      sections: [
        {
          heading: 'Why start from La Recova',
          paragraphs: [
            'The market works as a starting point: it is in the heart of the centre and regional sources present it alongside other places in the old town.',
            'Walking from here avoids moving the car between nearby points, though the real trip depends on your starting point and which streets are open.'
          ],
          bullets: [
            'A starting point in the middle of the historic centre.',
            'Several points mentioned within walking distance.',
            'No guaranteed times: they depend on your route.'
          ],
          note: 'No walking minutes or fixed routes are published: they change with your starting point.'
        },
        {
          heading: 'The places the sources mention',
          paragraphs: [
            'The regional tourism portal mentions the Plaza de Armas, the Museo Arqueológico de La Serena (Cordovéz esquina Cienfuegos), the Iglesia de San Agustín and the Catedral de La Serena in the centre.',
            'Each has its own hours and entry conditions, worth confirming separately before adding it to your plan.'
          ],
          bullets: [
            'Plaza de Armas of La Serena.',
            'Museo Arqueológico de La Serena.',
            'Iglesia de San Agustín.',
            'Catedral de La Serena.'
          ],
          note: 'These are places mentioned by regional tourism sources, not venues recommended by this site.'
        },
        {
          heading: 'How to build the walk',
          paragraphs: [
            'With little time, choose one point in addition to the market. With more hours, combine two or three in a walk through the centre.',
            'Before you set off, check each place’s hours: they do not all open on the same day or at the same time.'
          ],
          bullets: [
            'Little time: the market and one nearby point.',
            'Half a day: two or three points in the centre.',
            'A full day: the centre plus another part of the city.'
          ]
        },
        {
          heading: 'What to confirm before you go',
          paragraphs: [
            'Confirm hours, whether there is an entry fee and whether the place opens that day. This guide verifies no prices or calendars for the nearby points.'
          ],
          note: 'Independent, non-official guide.'
        }
      ],
      faq: [
        { q: 'What can I see near La Recova?', a: 'The regional tourism portal mentions the Plaza de Armas, the Museo Arqueológico de La Serena, the Iglesia de San Agustín and the cathedral in the centre. Confirm each one’s hours before going.' },
        { q: 'Can I see it all on foot?', a: 'The places mentioned are in the historic centre, within walking distance of the market, but the real trip depends on your starting point and open streets. This guide publishes no times.' },
        { q: 'How many places can I see in half a day?', a: 'It depends on the time you give each one. Half a day is usually enough for the market and two or three points in the centre, as long as you confirm their hours.' },
        { q: 'Do those places open at the same times as the market?', a: 'Not necessarily. Each place has its own hours, so check them separately before planning the walk.' }
      ],
      sources: [SRC_EN.sernaturPatrimonio, SRC_EN.sernaturVida, SRC_EN.turismoLaSerena, SRC_EN.maps]
    }
  },
  {
    slug: 'plaza-de-armas',
    enSlug: 'plaza-de-armas',
    group: 'E',
    priority: 'P1',
    keyword: 'plaza de armas la serena',
    keywordEn: 'plaza de armas la serena',
    related: ['catedral-la-serena', 'iglesia-santo-domingo', 'que-ver-cerca', 'centro-historico', 'paseo-peatonal', 'itinerario-1-hora'],
    es: {
      title: 'Plaza de Armas de La Serena: qué saber | La Recova La Serena',
      description:
        'Plaza de Armas de La Serena como parada junto a La Recova: qué mencionan las fuentes regionales, cómo combinarla con el mercado y qué confirmar antes de ir.',
      h1: 'Plaza de Armas de La Serena',
      intro:
        'La Plaza de Armas es uno de los puntos del centro histórico que citan las fuentes regionales de turismo, a distancia a pie de La Recova. Es una plaza abierta, no un recinto con horario de puertas, pero el entorno y sus servicios cambian según el día. Aquí verás cómo incorporarla a la visita al mercado.',
      sections: [
        {
          heading: 'Qué es y por qué está junto a La Recova',
          paragraphs: [
            'Es la plaza principal del centro histórico de La Serena. El portal regional de turismo la menciona entre los lugares del centro que acompañan una visita al mercado.',
            'Al ser un espacio abierto del casco antiguo, se combina bien con una caminata que empiece o termine en La Recova.'
          ],
          bullets: [
            'Plaza principal del centro histórico.',
            'Citada por fuentes regionales de turismo.',
            'Espacio abierto, sin horario de puertas.'
          ],
          note: 'Descripción según fuentes regionales; no es una ficha oficial de la plaza.'
        },
        {
          heading: 'Cómo llegar desde el mercado',
          paragraphs: [
            'Está dentro del centro histórico, así que el trayecto desde La Recova se hace caminando. La ruta concreta depende de tu punto de partida y de los cruces habilitados.',
            'Abre la ficha en el mapa y traza la ruta desde donde estés, en lugar de seguir una descripción fija.'
          ],
          bullets: [
            'Trayecto a pie dentro del centro.',
            'Ruta según tu punto de partida.',
            'Usa el mapa para el camino real.'
          ],
          note: 'Esta guía no publica minutos de caminata.'
        },
        {
          heading: 'Cuándo encaja en el recorrido',
          paragraphs: [
            'Funciona como parada breve entre el mercado y otros puntos del centro. Si buscas una visita corta, la plaza y el mercado pueden bastar para una hora.',
            'Los servicios alrededor y el ambiente cambian según el día, así que conviene tener un plan alternativo si algo no está abierto.'
          ]
        },
        {
          heading: 'Para quién encaja',
          paragraphs: [
            'Encaja si buscas una parada abierta y breve dentro de una caminata por el centro, con espacio para descansar entre el mercado y otros puntos.',
            'Encaja menos si esperas un recinto con horario y servicios fijos: es una plaza abierta y su entorno cambia según el día.'
          ],
          bullets: [
            'Para una parada corta entre el mercado y el centro.',
            'Para quien busca un espacio abierto donde descansar.',
            'No es un recinto con horario de puertas ni servicios fijos.'
          ],
          note: 'Orientación de visita; no es una ficha oficial de la plaza.'
        },
        {
          heading: 'Qué confirmar antes de ir',
          paragraphs: [
            'Confirma el estado de la plaza y de su entorno ese día. Esta guía no verifica eventos, mercados temporales ni servicios concretos en la plaza.'
          ],
          note: 'Sin datos de terceros presentados como propios.'
        }
      ],
      faq: [
        { q: '¿Dónde está la Plaza de Armas respecto a La Recova?', a: 'Está en el centro histórico de La Serena, a distancia a pie del mercado. La ruta concreta depende de tu punto de partida.' },
        { q: '¿Tiene horario la plaza?', a: 'Es un espacio abierto, sin horario de puertas. Lo que cambia es el entorno y los servicios según el día.' },
        { q: '¿Se puede visitar en una hora junto con el mercado?', a: 'Sí, es una combinación posible para una visita corta, siempre que ajustes el tiempo a lo que quieras ver en cada punto.' },
        { q: '¿Esta guía es oficial de la plaza?', a: 'No. Es una guía independiente y no oficial; describe la plaza a partir de fuentes de turismo regionales.' }
      ],
      sources: [SRC.sernaturPatrimonio, SRC.sernaturVida, SRC.turismoLaSerena]
    },
    en: {
      title: 'Plaza de Armas in La Serena: what to know | La Recova La Serena',
      description:
        'The Plaza de Armas in La Serena as a stop next to La Recova: what regional sources mention, how to pair it with the market, and what to check before going.',
      h1: 'Plaza de Armas in La Serena',
      intro:
        'The Plaza de Armas is one of the historic-centre points that regional tourism sources mention, within walking distance of La Recova. It is an open square, not a venue with gate hours, but its surroundings and services change by day. Here is how to fit it into a visit to the market.',
      sections: [
        {
          heading: 'What it is and why it sits next to La Recova',
          paragraphs: [
            'It is the main square of the historic centre of La Serena. The regional tourism portal mentions it among the central places that go with a visit to the market.',
            'Because it is an open space in the old town, it pairs well with a walk that starts or ends at La Recova.'
          ],
          bullets: [
            'The main square of the historic centre.',
            'Mentioned by regional tourism sources.',
            'An open space, not a venue with gate hours.'
          ],
          note: 'Described from regional sources; this is not an official listing for the square.'
        },
        {
          heading: 'How to get there from the market',
          paragraphs: [
            'It is inside the historic centre, so the trip from La Recova is on foot. The exact route depends on your starting point and which crossings are open.',
            'Open the map listing and trace the route from where you are, rather than following a fixed description.'
          ],
          bullets: [
            'A walk inside the centre.',
            'The route depends on your starting point.',
            'Use the map for the real path.'
          ],
          note: 'This guide publishes no walking minutes.'
        },
        {
          heading: 'When it fits in the walk',
          paragraphs: [
            'It works as a short stop between the market and other points in the centre. If you want a quick visit, the square and the market can be enough for an hour.',
            'The services around it and the atmosphere change by day, so keep a backup plan if something is closed.'
          ]
        },
        {
          heading: 'Who it suits',
          paragraphs: [
            'It suits you if you want a short, open stop within a walk through the centre, with room to rest between the market and other points.',
            'It suits you less if you expect a venue with fixed hours and services: it is an open square and its surroundings change by day.'
          ],
          bullets: [
            'For a short stop between the market and the centre.',
            'For anyone wanting an open space to rest.',
            'It is not a venue with gate hours or fixed services.'
          ],
          note: 'Visit guidance; not an official listing for the square.'
        },
        {
          heading: 'What to check before you go',
          paragraphs: [
            'Confirm the state of the square and its surroundings that day. This guide verifies no events, temporary markets or specific services in the square.'
          ],
          note: 'No third-party data presented as our own.'
        }
      ],
      faq: [
        { q: 'Where is the Plaza de Armas relative to La Recova?', a: 'It is in the historic centre of La Serena, within walking distance of the market. The exact route depends on your starting point.' },
        { q: 'Does the square have hours?', a: 'It is an open space with no gate hours. What changes is the surroundings and the services, by day.' },
        { q: 'Can I visit it in an hour along with the market?', a: 'Yes, it is a possible pairing for a short visit, as long as you match the time to what you want to see at each point.' },
        { q: 'Is this an official guide to the square?', a: 'No. It is an independent, non-official guide; it describes the square from regional tourism sources.' }
      ],
      sources: [SRC_EN.sernaturPatrimonio, SRC_EN.sernaturVida, SRC_EN.turismoLaSerena]
    }
  },
  {
  "slug": "museo-arqueologico",
  "enSlug": "archaeological-museum",
  "group": "E",
  "priority": "P1",
  "keyword": "museo arqueológico la serena",
  "keywordEn": "la serena archaeological museum",
  "related": [
    "que-ver-cerca",
    "iglesia-san-agustin",
    "centro-historico",
    "visita-en-dia-de-lluvia"
  ],
  "reviewedOn": "2026-11-30",
  "destination": {
    "name": "Museo Arqueológico de La Serena",
    "address": "Cordovez esquina Cienfuegos, S/N, La Serena",
    "mapUrl": "https://maps.app.goo.gl/fBmMfoNqhw92Y2st9"
  },
  "es": {
    "title": "Museo Arqueológico de La Serena: entrada y salas | La Recova",
    "description": "Entrada por Cienfuegos, horario publicado por el museo y aviso de reparación de la sala Francisco Cornely. El Moai no está en exhibición.",
    "h1": "Museo Arqueológico de La Serena",
    "intro": "A un paseo del mercado, el museo permite acercarse a la arqueología regional. Su dirección es Cordovez esquina Cienfuegos; busca el acceso por Cienfuegos. Antes de ir, ten presente la reparación de la sala Francisco Cornely y consulta qué espacios están disponibles.",
    "sections": [
      {
        "heading": "Antes de salir: sala Cornely y Moai",
        "paragraphs": [
          "El aviso vigente del museo cierra por reparaciones la sala de historia institucional Francisco Cornely hasta nuevo aviso. Sus colecciones, incluido el Moai, están resguardadas. No organices la visita para ver esa pieza.",
          "El aviso se refiere a esa sala: no anuncia el cierre de todo el museo. Confirma con el equipo qué puedes visitar ese día."
        ]
      },
      {
        "heading": "Qué explorar",
        "paragraphs": [
          "Para preparar la visita, el recurso del museo «De Tequirque a la Compañía Baja» explica su vínculo con ese sector y las primeras 130 piezas de su colección. Permite conocer el contexto de El Olivar sin depender de que una pieza esté expuesta.",
          "El museo y el mercado ofrecen experiencias distintas: patrimonio arqueológico y compras de artesanía, respectivamente."
        ]
      },
      {
        "heading": "Horario, entrada y contacto",
        "paragraphs": [
          "La web del museo publica martes a viernes de 09:30 a 17:30 y sábados de 10:30 a 17:30; domingos y lunes cerrado. La entrada general es gratuita. Son datos consultados el 30 de noviembre de 2026, sujetos a cambios y festivos.",
          "La guía turística muestra otros horarios; para planificar, usa el canal del museo. Contacto: +56 512 56 2566 o mals@museoschile.gob.cl."
        ]
      },
      {
        "heading": "Llegar desde La Recova",
        "paragraphs": [
          "Oriéntate por Cienfuegos hacia Cordovez y comprueba los cruces antes de avanzar. El museo está en esa esquina; el mapa de abajo corresponde al museo, no al mercado.",
          "No confundas el acceso público con cualquier puerta del edificio. Sigue la señalización y consulta al personal. No se garantiza una duración de caminata."
        ]
      }
    ],
    "faq": [
      {
        "q": "¿Se puede ver el Moai?",
        "a": "No: el aviso del museo indica que está resguardado mientras se repara la sala Francisco Cornely."
      },
      {
        "q": "¿Está cerrado todo el museo?",
        "a": "El aviso afecta a la sala Francisco Cornely. Confirma las salas disponibles con el museo antes de ir."
      },
      {
        "q": "¿Dónde está la entrada?",
        "a": "En el sector de Cienfuegos con Cordovez. La orientación de Turismo La Serena lleva por Cienfuegos hasta el acceso; sigue la señalización local."
      }
    ],
    "sources": [
      {
        "label": "Museo Arqueológico de La Serena · Visítanos",
        "url": "https://www.museoarqueologicolaserena.gob.cl/servicios/visitanos"
      },
      {
        "label": "Museo Arqueológico de La Serena · Planifica tu visita",
        "url": "https://www.museoarqueologicolaserena.gob.cl/"
      },
      {
        "label": "Museo · De Tequirque a la Compañía Baja",
        "url": "https://www.museoarqueologicolaserena.gob.cl/de-tequirque-la-compania-baja-una-historia-milenaria"
      },
      {
        "label": "Turismo La Serena · Museo Arqueológico",
        "url": "https://turismolaserena.cl/museo-arqueologico-de-la-serena"
      }
    ]
  },
  "en": {
    "title": "La Serena Archaeological Museum: entrance and galleries | La Recova",
    "description": "Find the Cienfuegos entrance, museum-published visiting hours and the Francisco Cornely gallery repair notice. The Moai is currently off display.",
    "h1": "Museo Arqueológico de La Serena",
    "intro": "Pair the market with regional archaeology at the museum on the corner of Cordovez and Cienfuegos. Approach the public entrance along Cienfuegos. Check which spaces are available before visiting: repairs affect the Francisco Cornely gallery.",
    "sections": [
      {
        "heading": "Check the Cornely gallery notice first",
        "paragraphs": [
          "The museum says its Francisco Cornely institutional-history gallery is closed for repairs until further notice. Collections from that space, including the Moai, have been placed in storage. Do not plan around seeing it.",
          "This notice concerns one gallery and does not announce a whole-museum closure. Ask staff which spaces are available on your visit date."
        ]
      },
      {
        "heading": "Explore the regional context",
        "paragraphs": [
          "The museum’s online resource “De Tequirque a la Compañía Baja” traces its connection with that district and the first 130 objects in its collection. It offers a useful introduction to El Olivar without relying on individual objects being on display.",
          "Use the museum for archaeological context and the market for craft shopping; they serve different interests."
        ]
      },
      {
        "heading": "Published hours, admission and contact",
        "paragraphs": [
          "The museum website lists Tuesday–Friday 09:30–17:30 and Saturday 10:30–17:30, closed Sunday and Monday. General admission is free. Checked on 30 November 2026; holidays and operational changes can affect access.",
          "The tourism listing has a different timetable. Use the museum’s own channel for planning: +56 512 56 2566 or mals@museoschile.gob.cl."
        ]
      },
      {
        "heading": "Walk from La Recova",
        "paragraphs": [
          "Follow Cienfuegos towards Cordovez, checking crossings as you go. The museum is at that corner. The map below identifies the museum rather than the market.",
          "Follow entrance signs and ask staff if a door is closed. No fixed walking time is promised."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the Moai on display?",
        "a": "No. The museum says it is in storage during repairs to the Francisco Cornely gallery."
      },
      {
        "q": "Is the entire museum closed?",
        "a": "The notice covers the Francisco Cornely gallery. Confirm the available galleries with the museum before setting out."
      },
      {
        "q": "Where is the public entrance?",
        "a": "At Cienfuegos and Cordovez. Turismo La Serena describes approaching the entrance along Cienfuegos; follow local signs."
      }
    ],
    "sources": [
      {
        "label": "Museo Arqueológico de La Serena · Visítanos",
        "url": "https://www.museoarqueologicolaserena.gob.cl/servicios/visitanos"
      },
      {
        "label": "Museo Arqueológico de La Serena · Planifica tu visita",
        "url": "https://www.museoarqueologicolaserena.gob.cl/"
      },
      {
        "label": "Museo · De Tequirque a la Compañía Baja",
        "url": "https://www.museoarqueologicolaserena.gob.cl/de-tequirque-la-compania-baja-una-historia-milenaria"
      },
      {
        "label": "Turismo La Serena · Museo Arqueológico",
        "url": "https://turismolaserena.cl/museo-arqueologico-de-la-serena"
      }
    ]
  }
},
  {
    slug: 'iglesias-historicas',
    enSlug: 'historic-churches',
    group: 'E',
    priority: 'P1',
    keyword: 'iglesias históricas la serena centro',
    keywordEn: 'historic churches la serena centre',
    related: ['catedral-la-serena', 'iglesia-santo-domingo', 'iglesia-san-agustin', 'que-ver-cerca', 'centro-historico', 'plaza-de-armas', 'museo-arqueologico'],
    es: {
      title: 'Iglesias históricas del centro de La Serena | La Recova La Serena',
      description:
        'Iglesias históricas del centro de La Serena citadas por fuentes regionales, como San Agustín y la Catedral: cómo verlas con respeto y qué confirmar antes de entrar.',
      h1: 'Iglesias históricas del centro de La Serena',
      intro:
        'El portal regional de turismo menciona en el centro de La Serena la Iglesia de San Agustín y la Catedral de La Serena, entre otros puntos del casco antiguo. Son lugares de culto en uso, no solo visitas turísticas: hay que respetar sus horarios y su actividad. Esta página explica cómo verlas con criterio desde La Recova.',
      sections: [
        {
          heading: 'Qué mencionan las fuentes',
          paragraphs: [
            'El portal regional de turismo cita la Iglesia de San Agustín y la Catedral de La Serena dentro del centro histórico.',
            'Son templos en funcionamiento, así que su prioridad es el culto y las visitas se ajustan a ello.'
          ],
          bullets: [
            'Iglesia de San Agustín, citada por fuentes regionales.',
            'Catedral de La Serena, citada por fuentes regionales.',
            'Templos en uso, con actividad propia.'
          ],
          note: 'Mención según fuentes regionales; esta guía no es una ficha oficial de cada iglesia.'
        },
        {
          heading: 'Cómo visitarlas con respeto',
          paragraphs: [
            'Entra sin interrumpir una celebración y guarda silencio. Si hay oficios, espera o vuelve en otro momento.',
            'En algunos templos hay normas sobre vestimenta o sobre tomar fotos; respétalas aunque no estén indicadas a la entrada.'
          ],
          bullets: [
            'No interrumpas celebraciones ni rezos.',
            'Mantén silencio y un ritmo tranquilo.',
            'Respeta las normas sobre vestimenta y fotos.'
          ]
        },
        {
          heading: 'Cómo llegar desde el mercado',
          paragraphs: [
            'Están dentro del centro histórico, a distancia a pie de La Recova. La ruta concreta depende de tu punto de partida y de los cruces habilitados.',
            'Usa el mapa para el trayecto real en lugar de una descripción fija.'
          ],
          note: 'Esta guía no publica minutos de caminata.'
        },
        {
          heading: 'Para quién encaja',
          paragraphs: [
            'Encaja si te interesa el patrimonio religioso y quieres ver templos en uso dentro del centro, respetando su actividad.',
            'Encaja menos si buscas una visita guiada con horario fijo: son lugares de culto y las visitas se ajustan a su actividad.'
          ],
          bullets: [
            'Para quien valora el patrimonio y la arquitectura religiosa.',
            'Para quien acepta ajustarse a la actividad del templo.',
            'No para quien busca una visita con horario y guía fijos.'
          ],
          note: 'Orientación de visita; esta guía no es una ficha oficial de cada iglesia.'
        },
        {
          heading: 'Qué confirmar antes de ir',
          paragraphs: [
            'Confirma horarios de apertura y si hay celebraciones ese día. Esta guía no verifica calendarios de culto ni condiciones de visita.'
          ],
          note: 'Guía independiente y no oficial.'
        }
      ],
      faq: [
        { q: '¿Qué iglesias históricas hay en el centro de La Serena?', a: 'El portal regional de turismo menciona la Iglesia de San Agustín y la Catedral de La Serena, entre otros puntos del centro. Confirma el horario de cada una antes de ir.' },
        { q: '¿Se puede entrar como turista?', a: 'Son templos en uso: se puede entrar con respeto, sin interrumpir celebraciones y siguiendo las normas de cada lugar. Confirma antes si hay oficios ese día.' },
        { q: '¿Se pueden tomar fotos?', a: 'Depende de cada templo. Respeta las indicaciones del lugar y evita fotografiar durante el culto.' },
        { q: '¿Están cerca de La Recova?', a: 'Están en el centro histórico, a distancia a pie del mercado. La ruta concreta depende de tu punto de partida.' }
      ],
      sources: [SRC.sernaturPatrimonio, SRC.turismoLaSerena, SRC.chileTravel]
    },
    en: {
      title: 'Historic churches in the centre of La Serena | La Recova La Serena',
      description:
        'Historic churches in the centre of La Serena mentioned by regional sources, such as San Agustín and the cathedral: how to visit respectfully and what to check first.',
      h1: 'Historic churches in the centre of La Serena',
      intro:
        'The regional tourism portal mentions the Iglesia de San Agustín and the Catedral de La Serena, among other old-town points, in the centre of La Serena. They are places of worship in use, not only tourist sights: respect their hours and their activity. This page explains how to see them well from La Recova.',
      sections: [
        {
          heading: 'What the sources mention',
          paragraphs: [
            'The regional tourism portal cites the Iglesia de San Agustín and the Catedral de La Serena within the historic centre.',
            'They are working churches, so worship comes first and visits adjust to it.'
          ],
          bullets: [
            'Iglesia de San Agustín, mentioned by regional sources.',
            'Catedral de La Serena, mentioned by regional sources.',
            'Working churches with their own activity.'
          ],
          note: 'Mentioned per regional sources; this guide is not an official listing for either church.'
        },
        {
          heading: 'How to visit respectfully',
          paragraphs: [
            'Enter without interrupting a service and keep quiet. If there are services, wait or return another time.',
            'Some churches have rules on dress or on taking photos; follow them even if they are not shown at the entrance.'
          ],
          bullets: [
            'Do not interrupt services or prayer.',
            'Keep quiet and a calm pace.',
            'Follow rules on dress and photos.'
          ]
        },
        {
          heading: 'How to get there from the market',
          paragraphs: [
            'They are inside the historic centre, within walking distance of La Recova. The exact route depends on your starting point and which crossings are open.',
            'Use the map for the real trip rather than a fixed description.'
          ],
          note: 'This guide publishes no walking minutes.'
        },
        {
          heading: 'Who it suits',
          paragraphs: [
            'It suits you if you are interested in religious heritage and want to see working churches in the centre, respecting their activity.',
            'It suits you less if you are after a guided visit with fixed hours: these are places of worship and visits adjust to their activity.'
          ],
          bullets: [
            'For anyone who values religious heritage and architecture.',
            'For anyone willing to adjust to the church’s activity.',
            'Not for anyone wanting a fixed guided-visit slot.'
          ],
          note: 'Visit guidance; this guide is not an official listing for either church.'
        },
        {
          heading: 'What to check before you go',
          paragraphs: [
            'Confirm opening hours and whether there are services that day. This guide verifies no worship calendars or visit conditions.'
          ],
          note: 'Independent, non-official guide.'
        }
      ],
      faq: [
        { q: 'Which historic churches are in the centre of La Serena?', a: 'The regional tourism portal mentions the Iglesia de San Agustín and the Catedral de La Serena, among other central points. Confirm each one’s hours before going.' },
        { q: 'Can I enter as a tourist?', a: 'They are working churches: you may enter respectfully, without interrupting services and following each place’s rules. Check first whether there are services that day.' },
        { q: 'Can I take photos?', a: 'It depends on each church. Follow the indications of the place and avoid photographing during worship.' },
        { q: 'Are they near La Recova?', a: 'They are in the historic centre, within walking distance of the market. The exact route depends on your starting point.' }
      ],
      sources: [SRC_EN.sernaturPatrimonio, SRC_EN.turismoLaSerena, SRC_EN.chileTravel]
    }
  },
  {
    slug: 'centro-historico',
    enSlug: 'historic-centre',
    group: 'E',
    priority: 'P1',
    keyword: 'centro histórico la serena',
    keywordEn: 'la serena historic centre',
    related: ['que-ver-cerca', 'plaza-de-armas', 'paseo-peatonal', 'ruta-fotografica'],
    es: {
      title: 'Centro histórico de La Serena desde La Recova | La Recova La Serena',
      description:
        'El centro histórico de La Serena desde La Recova: qué significa pasear el casco antiguo, qué puntos citan las fuentes y cómo organizar una caminata sin perder tiempo.',
      h1: 'El centro histórico de La Serena desde La Recova',
      intro:
        'La Recova está en el centro histórico de La Serena, en Cienfuegos 563. Pasear el casco antiguo desde el mercado permite ver de cerca el conjunto del centro, no solo un punto aislado. Esta página propone cómo recorrerlo y qué tener en cuenta; no publica rutas ni tiempos cerrados.',
      sections: [
        {
          heading: 'Qué es el centro histórico aquí',
          paragraphs: [
            'Es el casco antiguo de la ciudad, donde se concentran puntos como la Plaza de Armas, el Museo Arqueológico y varios templos citados por el portal regional de turismo.',
            'La Recova forma parte de ese conjunto y funciona bien como punto de inicio o de cierre de una caminata.'
          ],
          bullets: [
            'Concentración de puntos en el casco antiguo.',
            'La Recova como inicio o cierre de la caminata.',
            'Conjunto, no un solo lugar aislado.'
          ],
          note: 'Descripción según fuentes regionales; no es una delimitación oficial.'
        },
        {
          heading: 'Cómo recorrerlo desde el mercado',
          paragraphs: [
            'Empieza en La Recova y avanza por el centro, decidiendo sobre la marcha según lo que esté abierto y la energía que tengas.',
            'Usa el mapa para orientarte entre puntos en lugar de seguir un itinerario rígido.'
          ],
          bullets: [
            'Empieza en el mercado y avanza a pie.',
            'Ajusta según lo que encuentres abierto.',
            'Usa el mapa para orientarte.'
          ],
          note: 'Sin tiempos ni rutas fijas publicadas.'
        },
        {
          heading: 'Cuándo ir y qué llevar',
          paragraphs: [
            'Como es una caminata al aire libre, conviene elegir una franja en la que no haga demasiado calor y llevar agua.',
            'Si el día se complica, un museo cercano es la alternativa de interior.'
          ],
          bullets: [
            'Elige una franja sin calor extremo.',
            'Lleva agua para la caminata.',
            'Ten a mano una opción de interior.'
          ]
        },
        {
          heading: 'Para quién encaja',
          paragraphs: [
            'Encaja si quieres ver el casco antiguo como un conjunto y caminar entre sus puntos a tu ritmo, partiendo del mercado.',
            'Encaja menos si buscas un recorrido cerrado con paradas fijas: aquí se ajusta sobre la marcha según lo que esté abierto.'
          ],
          bullets: [
            'Para quien quiere una idea de conjunto del centro.',
            'Para quien prefiere un ritmo flexible y a pie.',
            'No es un itinerario cerrado con paradas fijas.'
          ],
          note: 'Orientación de visita; no es una delimitación oficial.'
        },
        {
          heading: 'Qué confirmar antes de ir',
          paragraphs: [
            'Confirma el horario de cada punto que quieras visitar dentro del centro. Esta guía no verifica horarios ni tarifas específicas de esos lugares.'
          ],
          note: 'Guía independiente y no oficial.'
        }
      ],
      faq: [
        { q: '¿La Recova está dentro del centro histórico?', a: 'Sí, está en el centro histórico de La Serena, en Cienfuegos 563, junto a otros puntos del casco antiguo.' },
        { q: '¿Cuánto tiempo se necesita para el centro?', a: 'Depende de cuántos puntos quieras ver y de su horario. Esta guía no publica tiempos cerrados; ajusta la caminata a tu ritmo.' },
        { q: '¿Se puede recorrer a pie?', a: 'Sí, los puntos citados están en el casco antiguo a distancia a pie del mercado. El trayecto real depende de tu ruta.' },
        { q: '¿Qué hago si llueve?', a: 'El centro es una caminata al aire libre; si llueve, un museo cercano puede ser mejor opción, siempre que confirmes que abre.' }
      ],
      sources: [SRC.sernaturPatrimonio, SRC.sernaturVida, SRC.turismoLaSerena]
    },
    en: {
      title: 'The historic centre of La Serena from La Recova | La Recova La Serena',
      description:
        'The historic centre of La Serena from La Recova: what walking the old town means, which points the sources mention, and how to plan a walk without wasting time.',
      h1: 'The historic centre of La Serena from La Recova',
      intro:
        'La Recova is in the historic centre of La Serena, at Cienfuegos 563. Walking the old town from the market lets you see the centre as a whole, not just one isolated point. This page suggests how to walk it and what to keep in mind; it publishes no fixed routes or times.',
      sections: [
        {
          heading: 'What the historic centre means here',
          paragraphs: [
            'It is the old town of the city, where points such as the Plaza de Armas, the archaeological museum and several churches mentioned by the regional tourism portal are concentrated.',
            'La Recova is part of that whole and works well as a start or end point for a walk.'
          ],
          bullets: [
            'A cluster of points in the old town.',
            'La Recova as a start or end of the walk.',
            'A whole, not one isolated place.'
          ],
          note: 'Described from regional sources; this is not an official boundary.'
        },
        {
          heading: 'How to walk it from the market',
          paragraphs: [
            'Start at La Recova and move through the centre, deciding as you go by what is open and how much energy you have.',
            'Use the map to orient yourself between points rather than following a rigid itinerary.'
          ],
          bullets: [
            'Start at the market and go on foot.',
            'Adjust to what you find open.',
            'Use the map to orient yourself.'
          ],
          note: 'No fixed times or routes published.'
        },
        {
          heading: 'When to go and what to bring',
          paragraphs: [
            'As it is an outdoor walk, choose a slot that is not too hot and bring water.',
            'If the day turns, a nearby museum is the indoor alternative.'
          ],
          bullets: [
            'Choose a slot without extreme heat.',
            'Bring water for the walk.',
            'Keep an indoor option at hand.'
          ]
        },
        {
          heading: 'Who it suits',
          paragraphs: [
            'It suits you if you want to see the old town as a whole and walk between its points at your own pace, starting from the market.',
            'It suits you less if you are after a closed route with fixed stops: here you adjust as you go, by what is open.'
          ],
          bullets: [
            'For anyone wanting a whole-picture view of the centre.',
            'For anyone preferring a flexible, on-foot pace.',
            'It is not a closed itinerary with fixed stops.'
          ],
          note: 'Visit guidance; not an official boundary.'
        },
        {
          heading: 'What to check before you go',
          paragraphs: [
            'Confirm the hours of each point you want to see inside the centre. This guide verifies no specific hours or rates for those places.'
          ],
          note: 'Independent, non-official guide.'
        }
      ],
      faq: [
        { q: 'Is La Recova inside the historic centre?', a: 'Yes, it is in the historic centre of La Serena, at Cienfuegos 563, next to other old-town points.' },
        { q: 'How much time do I need for the centre?', a: 'It depends on how many points you want to see and their hours. This guide publishes no fixed times; match the walk to your pace.' },
        { q: 'Can I walk it on foot?', a: 'Yes, the points mentioned are in the old town within walking distance of the market. The real trip depends on your route.' },
        { q: 'What if it rains?', a: 'The centre is an outdoor walk; if it rains, a nearby museum may be the better option, as long as you confirm it opens.' }
      ],
      sources: [SRC_EN.sernaturPatrimonio, SRC_EN.sernaturVida, SRC_EN.turismoLaSerena]
    }
  },
  {
    slug: 'paseo-peatonal',
    enSlug: 'pedestrian-walk',
    group: 'E',
    priority: 'P2',
    keyword: 'paseo peatonal la serena centro',
    keywordEn: 'la serena pedestrian walk centre',
    related: ['centro-historico', 'que-ver-cerca', 'plaza-de-armas', 'itinerario-1-hora'],
    es: {
      title: 'Paseo a pie por el centro de La Serena | La Recova La Serena',
      description:
        'Paseo a pie por el centro de La Serena desde La Recova: cómo organizar una caminata tranquila por el casco antiguo, qué llevar y qué confirmar antes de salir.',
      h1: 'Paseo a pie por el centro de La Serena',
      intro:
        'La Recova queda en el centro de La Serena, así que un paseo a pie desde el mercado es la forma natural de conocer el casco antiguo. Esta página trata el paseo en sí: cómo organizarlo, qué llevar y cómo ajustarlo al día, sin publicar rutas ni horarios cerrados.',
      sections: [
        {
          heading: 'Por qué hacerlo a pie',
          paragraphs: [
            'El centro histórico concentra puntos a distancia a pie, así que caminar evita mover el auto entre lugares cercanos.',
            'También permite entrar y salir de comercios y plazas al ritmo que elijas.'
          ],
          bullets: [
            'Puntos concentrados en el casco antiguo.',
            'Sin necesidad de mover el auto.',
            'Ritmo libre, con paradas a tu gusto.'
          ],
          note: 'Esta guía no publica tiempos ni distancias.'
        },
        {
          heading: 'Cómo organizar el paseo',
          paragraphs: [
            'Define un punto de inicio y otro de cierre y deja el medio abierto. La Recova puede ser cualquiera de los dos.',
            'Mira el mapa antes de salir para tener una idea general y no depender del móvil en cada esquina.'
          ],
          bullets: [
            'Define inicio y cierre del paseo.',
            'Deja el recorrido intermedio flexible.',
            'Revisa el mapa antes de salir.'
          ]
        },
        {
          heading: 'Qué llevar y cuándo ir',
          paragraphs: [
            'Lleva agua y calzado cómodo. Si vas a comprar en el mercado, considera cómo cargarás lo que compres durante el resto del paseo.',
            'Conviene elegir una franja en la que no haga demasiado calor, ya que el paseo es al aire libre.'
          ],
          bullets: [
            'Agua y calzado cómodo.',
            'Piensa cómo cargarás tus compras.',
            'Evita las horas de más calor.'
          ]
        },
        {
          heading: 'Para quién encaja',
          paragraphs: [
            'Encaja si quieres conocer el centro caminando y a tu ritmo, con libertad para parar en comercios y plazas.',
            'Encaja menos si buscas un recorrido guiado o con tiempos cerrados: aquí tú defines inicio, cierre y paradas.'
          ],
          bullets: [
            'Para quien disfruta caminar y decidir sobre la marcha.',
            'Para quien quiere libertad de paradas.',
            'No para quien busca un paseo guiado con horario fijo.'
          ],
          note: 'Orientación de visita; esta guía no publica rutas ni duraciones.'
        },
        {
          heading: 'Qué confirmar antes de salir',
          paragraphs: [
            'Comprueba el estado de las calles y el horario de los puntos que quieras visitar. Esta guía no verifica obras, cortes ni eventos del día.'
          ],
          note: 'Guía independiente y no oficial.'
        }
      ],
      faq: [
        { q: '¿Desde dónde empiezo el paseo?', a: 'La Recova puede ser el punto de inicio o de cierre, ya que está en el centro histórico. Define también el otro extremo del paseo.' },
        { q: '¿Cuánto dura el paseo?', a: 'Depende de las paradas que hagas. Esta guía no publica duraciones; ajusta el recorrido a tu ritmo.' },
        { q: '¿Es apto para sillas de ruedas o carritos?', a: 'No se ha verificado la accesibilidad de todo el recorrido. Revisa las condiciones del tramo que elijas antes de salir.' },
        { q: '¿Se puede hacer con calor?', a: 'Es un paseo al aire libre, así que conviene elegir una franja sin calor extremo y llevar agua.' }
      ],
      sources: [SRC.turismoLaSerena, SRC.sernaturVida, SRC.chileTravel]
    },
    en: {
      title: 'A walk on foot through the centre of La Serena | La Recova La Serena',
      description:
        'A walk on foot through the centre of La Serena from La Recova: how to plan a calm walk through the old town, what to bring, and what to check before setting off.',
      h1: 'A walk on foot through the centre of La Serena',
      intro:
        'La Recova sits in the centre of La Serena, so a walk on foot from the market is the natural way to see the old town. This page is about the walk itself: how to plan it, what to bring and how to adjust it to the day, without publishing fixed routes or hours.',
      sections: [
        {
          heading: 'Why do it on foot',
          paragraphs: [
            'The historic centre clusters points within walking distance, so walking avoids moving the car between near places.',
            'It also lets you step in and out of shops and squares at whatever pace you choose.'
          ],
          bullets: [
            'Points clustered in the old town.',
            'No need to move the car.',
            'A free pace, with stops as you like.'
          ],
          note: 'This guide publishes no times or distances.'
        },
        {
          heading: 'How to plan the walk',
          paragraphs: [
            'Set a start point and an end point and leave the middle open. La Recova can be either of the two.',
            'Look at the map before setting off to get the overall picture and avoid depending on your phone at every corner.'
          ],
          bullets: [
            'Set the start and end of the walk.',
            'Keep the middle flexible.',
            'Check the map before setting off.'
          ]
        },
        {
          heading: 'What to bring and when to go',
          paragraphs: [
            'Bring water and comfortable shoes. If you plan to shop at the market, think about how you will carry your purchases for the rest of the walk.',
            'Choose a slot that is not too hot, as the walk is outdoors.'
          ],
          bullets: [
            'Water and comfortable shoes.',
            'Think about carrying your shopping.',
            'Avoid the hottest hours.'
          ]
        },
        {
          heading: 'Who it suits',
          paragraphs: [
            'It suits you if you want to explore the centre on foot at your own pace, free to stop at shops and squares.',
            'It suits you less if you are after a guided route with fixed times: here you set the start, the end and the stops.'
          ],
          bullets: [
            'For anyone who enjoys walking and deciding as they go.',
            'For anyone wanting freedom of stops.',
            'Not for anyone after a guided walk with fixed times.'
          ],
          note: 'Visit guidance; this guide publishes no routes or durations.'
        },
        {
          heading: 'What to check before setting off',
          paragraphs: [
            'Check the state of the streets and the hours of the points you want to see. This guide verifies no works, closures or events of the day.'
          ],
          note: 'Independent, non-official guide.'
        }
      ],
      faq: [
        { q: 'Where do I start the walk?', a: 'La Recova can be the start or the end point, since it is in the historic centre. Also set the other end of the walk.' },
        { q: 'How long does the walk take?', a: 'It depends on the stops you make. This guide publishes no durations; match the route to your pace.' },
        { q: 'Is it suitable for wheelchairs or pushchairs?', a: 'The accessibility of the whole route has not been verified. Check the conditions of the stretch you choose before setting off.' },
        { q: 'Can I do it in the heat?', a: 'It is an outdoor walk, so choose a slot without extreme heat and bring water.' }
      ],
      sources: [SRC_EN.turismoLaSerena, SRC_EN.sernaturVida, SRC_EN.chileTravel]
    }
  },
  {
    slug: 'ruta-fotografica',
    enSlug: 'photo-route',
    group: 'E',
    priority: 'P2',
    keyword: 'lugares para fotos centro la serena',
    keywordEn: 'photo spots la serena centre',
    related: ['fotografias', 'centro-historico', 'que-ver-cerca', 'paseo-peatonal'],
    es: {
      title: 'Lugares para fotos en el centro de La Serena | La Recova La Serena',
      description:
        'Lugares para fotos en el centro de La Serena partiendo de La Recova: qué mirar, cómo fotografiar con respeto y qué evitar al publicar imágenes.',
      h1: 'Lugares para fotos en el centro de La Serena',
      intro:
        'El centro histórico de La Serena, con La Recova en Cienfuegos 563, ofrece escenas para fotografiar: el propio mercado, sus pasillos y puestos, y el entorno del casco antiguo que citan las fuentes regionales. Esta página trata la parte práctica: qué mirar y cómo fotografiar con respeto.',
      sections: [
        {
          heading: 'Qué se puede fotografiar',
          paragraphs: [
            'En el mercado, las escenas habituales son la explanada de ingreso, los pasillos y los puestos de productos. En el centro, los puntos citados por el turismo regional.',
            'La luz y la afluencia cambian según la hora, así que la misma escena no se ve igual todo el día.'
          ],
          bullets: [
            'Explanada de ingreso y exterior del mercado.',
            'Pasillos y puestos por dentro.',
            'Entorno del centro histórico.'
          ],
          note: 'No se publican ubicaciones exactas ni “los mejores” ángulos: cambian con la luz y el día.'
        },
        {
          heading: 'Cómo fotografiar con respeto',
          paragraphs: [
            'Pide permiso antes de fotografiar a personas, sobre todo en puestos y en lugares de culto. Un retrato sin consentimiento es un problema, no una foto.',
            'En templos y espacios con actividad propia, respeta las normas sobre fotos y evita disparar durante el culto.'
          ],
          bullets: [
            'Pide permiso antes de retratar a alguien.',
            'Respeta las normas en templos.',
            'No interrumpas actividades en curso.'
          ]
        },
        {
          heading: 'Publicar imágenes de terceros',
          paragraphs: [
            'Si reutilizas una foto que no es tuya, revisa su licencia y cita autor, fecha y fuente. Citar al autor no reemplaza obtener la licencia.',
            'En la guía hay fotografías históricas de La Recova con su autor, fecha y licencia indicados; puedes tomarlas como referencia de cómo acreditar.'
          ],
          note: 'Citar no equivale a tener permiso: revisa la licencia de cada imagen.'
        },
        {
          heading: 'Para quién encaja',
          paragraphs: [
            'Encaja si te interesa fotografiar el mercado y el centro, y quieres hacerlo con respeto por las personas y los lugares de culto.',
            'Encaja menos si buscas “los mejores” ángulos garantizados: la luz y la afluencia cambian, así que no se publican ubicaciones fijas.'
          ],
          bullets: [
            'Para quien quiere fotografiar el mercado y su entorno.',
            'Para quien respeta el consentimiento y las normas.',
            'No para quien busca ángulos o ubicaciones garantizados.'
          ],
          note: 'Orientación de visita; sin ubicaciones fijas publicadas.'
        },
        {
          heading: 'Qué confirmar antes de ir',
          paragraphs: [
            'Confirma el horario del mercado y de los puntos del centro que quieras incluir. Esta guía no verifica restricciones de fotografía en lugares concretos.'
          ],
          note: 'Guía independiente y no oficial.'
        }
      ],
      faq: [
        { q: '¿Dónde puedo hacer fotos cerca de La Recova?', a: 'En el propio mercado (explanada, pasillos y puestos) y en el entorno del centro histórico. La luz y la afluencia cambian según la hora.' },
        { q: '¿Puedo fotografiar a la gente en los puestos?', a: 'Pide permiso antes. Un retrato sin consentimiento es un problema; hacerlo con permiso es lo correcto.' },
        { q: '¿Puedo usar fotos de otros en mi web?', a: 'Solo si respetas su licencia. Revisa la licencia, cita autor, fecha y fuente, y recuerda que citar no reemplaza obtener el permiso.' },
        { q: '¿Hay restricciones de fotos en las iglesias?', a: 'Depende de cada templo. Respeta las indicaciones del lugar y evita fotografiar durante el culto.' }
      ],
      sources: [SRC.turismoLaSerena, SRC.sernaturPatrimonio, SRC.maps]
    },
    en: {
      title: 'Photo spots in the centre of La Serena | La Recova La Serena',
      description:
        'Photo spots in the centre of La Serena starting from La Recova: what to look for, how to photograph respectfully, and what to avoid when publishing images.',
      h1: 'Photo spots in the centre of La Serena',
      intro:
        'The historic centre of La Serena, with La Recova at Cienfuegos 563, offers scenes to photograph: the market itself, its aisles and stalls, and the old-town surroundings that regional sources mention. This page covers the practical side: what to look for and how to shoot respectfully.',
      sections: [
        {
          heading: 'What you can photograph',
          paragraphs: [
            'In the market the usual scenes are the entrance esplanade, the aisles and the product stalls. In the centre, the points mentioned by regional tourism.',
            'Light and footfall change through the day, so the same scene does not look the same all day.'
          ],
          bullets: [
            'Entrance esplanade and the market exterior.',
            'Aisles and stalls inside.',
            'The surroundings of the historic centre.'
          ],
          note: 'No exact locations or “best” angles are published: they change with light and the day.'
        },
        {
          heading: 'How to photograph respectfully',
          paragraphs: [
            'Ask before photographing people, especially at stalls and in places of worship. A portrait without consent is a problem, not a photo.',
            'In churches and spaces with their own activity, follow the rules on photos and avoid shooting during worship.'
          ],
          bullets: [
            'Ask before photographing someone.',
            'Follow the rules in churches.',
            'Do not interrupt ongoing activity.'
          ]
        },
        {
          heading: 'Publishing third-party images',
          paragraphs: [
            'If you reuse a photo that is not yours, check its licence and credit the author, date and source. Crediting the author does not replace obtaining the licence.',
            'The guide includes historic photographs of La Recova with author, date and licence shown; use them as a reference for how to credit.'
          ],
          note: 'Crediting is not the same as permission: check each image’s licence.'
        },
        {
          heading: 'Who it suits',
          paragraphs: [
            'It suits you if you want to photograph the market and the centre, and want to do it respectfully towards people and places of worship.',
            'It suits you less if you are after guaranteed “best” angles: light and footfall change, so no fixed locations are published.'
          ],
          bullets: [
            'For anyone wanting to photograph the market and its surroundings.',
            'For anyone who respects consent and the rules.',
            'Not for anyone after guaranteed angles or locations.'
          ],
          note: 'Visit guidance; no fixed locations published.'
        },
        {
          heading: 'What to check before you go',
          paragraphs: [
            'Confirm the hours of the market and of the central points you want to include. This guide verifies no photography restrictions at specific places.'
          ],
          note: 'Independent, non-official guide.'
        }
      ],
      faq: [
        { q: 'Where can I take photos near La Recova?', a: 'In the market itself (esplanade, aisles and stalls) and in the surroundings of the historic centre. Light and footfall change through the day.' },
        { q: 'Can I photograph people at the stalls?', a: 'Ask first. A portrait without consent is a problem; doing it with permission is the right way.' },
        { q: 'Can I use other people’s photos on my site?', a: 'Only if you respect their licence. Check the licence, credit the author, date and source, and remember that crediting does not replace getting permission.' },
        { q: 'Are there photo restrictions in the churches?', a: 'It depends on each church. Follow the indications of the place and avoid photographing during worship.' }
      ],
      sources: [SRC_EN.turismoLaSerena, SRC_EN.sernaturPatrimonio, SRC_EN.maps]
    }
  }
];
