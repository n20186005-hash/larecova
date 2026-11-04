import type { ContentPage } from './types';
import { SRC, SRC_EN } from './sources';

export const pagesCompras: ContentPage[] = [
  {
    slug: 'artesanias',
    enSlug: 'crafts',
    group: 'B',
    priority: 'P0',
    keyword: 'artesanías la recova',
    keywordEn: 'la recova crafts',
    related: ['que-comprar', 'artesania-regional', 'productos-tipicos', 'souvenirs-la-serena'],
    es: {
      title: 'Artesanías en La Recova: cómo mirar y preguntar | La Recova La Serena',
      description:
        'Artesanía en La Recova de La Serena: qué describen las fuentes, cómo valorar una pieza hecha a mano y qué preguntar sobre material, origen y precio antes de comprar.',
      h1: 'Artesanía en La Recova',
      intro:
        'Las fuentes de turismo regional describen artesanía dentro de La Recova, un mercado del centro histórico de La Serena. Esta guía no publica un catálogo ni precios: te ayuda a mirar las piezas y a preguntar lo correcto antes de comprar.',
      sections: [
        {
          heading: 'Qué se puede esperar',
          paragraphs: [
            'La Recova se presenta como un mercado con artesanía junto a fruta y restaurantes para visitantes. No es una galería única, sino varios puestos con criterios propios.',
            'Por eso la oferta cambia: no hay un inventario fijo ni una lista de precios publicada aquí.'
          ],
          bullets: [
            'Puestos de artesanía citados por el turismo regional.',
            'Oferta variable según el puesto y la fecha.',
            'Sin catálogo ni precios verificados en esta guía.'
          ],
          note: 'No se garantiza stock ni disponibilidad de una pieza concreta.'
        },
        {
          heading: 'Cómo valorar una pieza hecha a mano',
          paragraphs: [
            'Mira el acabado, la regularidad y los detalles donde se nota el trabajo manual. Una pieza hecha a mano no es idéntica a otra, y esa diferencia es parte de su valor.',
            'Pregunta por el material y por cómo cuidarla. Si algo se va a transportar, revisa también su fragilidad.'
          ],
          bullets: [
            'Revisa acabados y detalles de fabricación.',
            'Pregunta por el material y su cuidado.',
            'Considera el tamaño y la fragilidad para el viaje.'
          ]
        },
        {
          heading: 'Origen y autenticidad',
          paragraphs: [
            'Preguntar por el origen no es desconfiar: es la forma de saber qué compras. Consulta quién hizo la pieza y con qué material.',
            'Esta guía no repite etiquetas como “lo más auténtico” o “el mejor precio”, porque no hay una verificación que las sostenga.'
          ],
          note: 'Sin superlativos ni afirmaciones no verificadas.'
        },
        {
          heading: 'Antes de pagar',
          paragraphs: [
            'Confirma precio, condiciones y, si aplica, si hay factura o comprobante. Guarda lo que se acuerde por escrito cuando corresponda.'
          ]
        }
      ],
      faq: [
        { q: '¿Qué tipo de artesanía hay en La Recova?', a: 'Las fuentes regionales describen artesanía dentro del mercado, junto a fruta y restaurantes para visitantes. No hay un catálogo publicado, así que la oferta varía por puesto y por fecha.' },
        { q: '¿Cómo sé si una pieza es hecha a mano?', a: 'Mira acabados y detalles, y pregunta directamente quién la hizo y con qué material. Es la forma de saber qué compras.' },
        { q: '¿Hay precios fijos?', a: 'No. Cada vendedor fija el precio de sus piezas y esta guía no publica precios.' },
        { q: '¿Puedo llevar artesanía en el equipaje?', a: 'Depende del tamaño, del material y de su fragilidad. Revisa esos puntos con el vendedor antes de comprar.' }
      ],
      sources: [SRC.turismoLaSerena, SRC.sernaturVida, SRC.sercotec]
    },
    en: {
      title: 'Crafts at La Recova: how to look and ask | La Recova La Serena',
      description:
        'Crafts at La Recova in La Serena: what the sources describe, how to judge a handmade piece, and what to ask about material, origin and price before buying.',
      h1: 'Crafts at La Recova',
      intro:
        'Regional tourism sources describe crafts inside La Recova, a market in the historic centre of La Serena. This guide prints no catalogue and no prices: it helps you look at pieces and ask the right questions before buying.',
      sections: [
        {
          heading: 'What to expect',
          paragraphs: [
            'La Recova is presented as a market with crafts alongside fruit and visitor restaurants. It is not a single gallery but several stalls with their own approaches.',
            'So the offer changes: there is no fixed inventory and no price list published here.'
          ],
          bullets: [
            'Craft stalls mentioned by regional tourism.',
            'An offer that varies by stall and date.',
            'No catalogue or verified prices in this guide.'
          ],
          note: 'No stock or availability of a specific piece is guaranteed.'
        },
        {
          heading: 'How to judge a handmade piece',
          paragraphs: [
            'Look at the finish, the regularity and the details where the hand shows. A handmade piece is not identical to another, and that difference is part of its value.',
            'Ask about the material and how to care for it. If you will transport it, check how fragile it is too.'
          ],
          bullets: [
            'Check finishes and making details.',
            'Ask about the material and its care.',
            'Consider size and fragility for travel.'
          ]
        },
        {
          heading: 'Origin and authenticity',
          paragraphs: [
            'Asking about origin is not distrust: it is how you know what you are buying. Ask who made the piece and with what material.',
            'This guide repeats no labels such as “the most authentic” or “the best price”, because nothing verifies them.'
          ],
          note: 'No superlatives and no unverified claims.'
        },
        {
          heading: 'Before you pay',
          paragraphs: [
            'Confirm the price, the conditions and, where relevant, whether a receipt is available. Keep anything agreed in writing when it applies.'
          ]
        }
      ],
      faq: [
        { q: 'What kind of crafts are sold at La Recova?', a: 'Regional sources describe crafts inside the market, alongside fruit and visitor restaurants. No catalogue is published, so the offer varies by stall and date.' },
        { q: 'How do I know a piece is handmade?', a: 'Look at the finishes and details, and ask directly who made it and with what material. That is how you know what you are buying.' },
        { q: 'Are prices fixed?', a: 'No. Each seller sets the price of their pieces and this guide publishes no prices.' },
        { q: 'Can I take crafts in my luggage?', a: 'It depends on size, material and fragility. Check those points with the seller before buying.' }
      ],
      sources: [SRC_EN.turismoLaSerena, SRC_EN.sernaturVida, SRC_EN.sercotec]
    }
  },
  {
    slug: 'que-comprar',
    enSlug: 'what-to-buy',
    group: 'B',
    priority: 'P0',
    keyword: 'que comprar en la recova',
    keywordEn: 'what to buy at la recova',
    related: ['artesanias', 'productos-tipicos', 'dulces-de-papaya', 'regalos-y-recuerdos'],
    es: {
      title: 'Qué comprar en La Recova: guía de productos | La Recova La Serena',
      description:
        'Qué comprar en La Recova de La Serena: artesanía, productos regionales y papaya en almíbar, con criterios para elegir y qué revisar antes de pagar.',
      h1: 'Qué comprar en La Recova',
      intro:
        'En La Recova puedes encontrar artesanía y productos regionales, y las fuentes de turismo destacan la papaya en almíbar como producto característico. Esta guía no vende nada ni publica precios: te da criterios para elegir bien y para preguntar antes de pagar.',
      sections: [
        {
          heading: 'Dos grandes grupos: comida y no comida',
          paragraphs: [
            'Antes de mirar piezas concretas, decide qué tipo de recuerdo buscas. Comida y artesanía tienen lógicas distintas de transporte, conservación y precio.',
            'Separarlas evita compras impulsivas que luego no puedes llevar.'
          ],
          bullets: [
            'Comida: papaya en almíbar, dulces y productos regionales.',
            'No comida: artesanía, piezas de recuerdo y objetos para llevar.',
            'Cada grupo tiene su propio criterio de elección.'
          ]
        },
        {
          heading: 'Productos característicos',
          paragraphs: [
            'El turismo regional menciona la papaya en almíbar como producto característico de La Recova. También se describe fruta y productos regionales dentro del mercado.',
            'Comprueba ingredientes, envase y condiciones de transporte antes de elegir, sobre todo si viajas con la compra.'
          ],
          bullets: [
            'Papaya en almíbar: producto característico citado.',
            'Fruta y productos regionales.',
            'Revisa envase y transporte si viajas.'
          ],
          note: 'No se publican precios ni marcas: cada vendedor fija sus condiciones.'
        },
        {
          heading: 'Cómo elegir artesanía',
          paragraphs: [
            'En artesanía, el criterio no es solo estético: pregunta quién hizo la pieza, con qué material y cómo cuidarla.',
            'Si buscas un regalo, piensa primero en quién lo recibirá y en el espacio que tiene.'
          ],
          bullets: [
            'Pregunta autor y material.',
            'Piensa en el uso o el destinatario.',
            'Revisa tamaño y peso para el regreso.'
          ]
        },
        {
          heading: 'Qué revisar antes de pagar',
          paragraphs: [
            'Confirma precio, condiciones y comprobante. Si algo se acuerda por escrito, guárdalo.',
            'Esta guía no garantiza que un producto concreto esté disponible el día de tu visita.'
          ],
          note: 'Guía independiente y no oficial.'
        }
      ],
      faq: [
        { q: '¿Qué es lo más típico para comprar en La Recova?', a: 'Las fuentes regionales destacan la papaya en almíbar como producto característico, además de fruta, productos regionales y artesanía. No hay un producto único "obligatorio".' },
        { q: '¿Se pueden llevar los dulces de viaje?', a: 'Depende del envase y del transporte. Revisa ingredientes, sellado y condiciones antes de elegir, y pregunta al vendedor si viajas.' },
        { q: '¿Cómo elijo una buena pieza de artesanía?', a: 'Pregunta quién la hizo y con qué material, revisa acabados y piensa en el uso o el destinatario.' },
        { q: '¿Hay precios publicados?', a: 'No. Cada vendedor fija sus precios y esta guía no los publica.' }
      ],
      sources: [SRC.turismoLaSerena, SRC.sernaturVida, SRC.sercotec, SRC.chileTravel]
    },
    en: {
      title: 'What to buy at La Recova: a product guide | La Recova La Serena',
      description:
        'What to buy at La Recova in La Serena: crafts, regional produce and papayas in syrup, with criteria for choosing and what to check before paying.',
      h1: 'What to buy at La Recova',
      intro:
        'At La Recova you can find crafts and regional produce, and tourism sources highlight papayas in syrup as a characteristic product. This guide sells nothing and prints no prices: it gives you criteria to choose well and questions to ask before paying.',
      sections: [
        {
          heading: 'Two big groups: food and non-food',
          paragraphs: [
            'Before looking at specific pieces, decide what kind of souvenir you want. Food and crafts follow different logic for transport, storage and price.',
            'Separating them avoids impulse buys you then cannot carry.'
          ],
          bullets: [
            'Food: papayas in syrup, sweets and regional produce.',
            'Non-food: crafts, souvenirs and objects to take home.',
            'Each group has its own criteria.'
          ]
        },
        {
          heading: 'Characteristic products',
          paragraphs: [
            'Regional tourism mentions papayas in syrup as a characteristic product of La Recova. Fruit and regional produce are also described inside the market.',
            'Check ingredients, packaging and transport conditions before choosing, especially if you are travelling with the purchase.'
          ],
          bullets: [
            'Papayas in syrup: a characteristic product mentioned.',
            'Fruit and regional produce.',
            'Check packaging and transport if you travel.'
          ],
          note: 'No prices or brands are published: each seller sets their own terms.'
        },
        {
          heading: 'How to choose crafts',
          paragraphs: [
            'With crafts, the criterion is not only aesthetic: ask who made the piece, with what material and how to care for it.',
            'If you are buying a gift, think first about who will receive it and the space they have.'
          ],
          bullets: [
            'Ask about maker and material.',
            'Think about use or the recipient.',
            'Check size and weight for the trip home.'
          ]
        },
        {
          heading: 'What to check before paying',
          paragraphs: [
            'Confirm price, conditions and receipt. If anything is agreed in writing, keep it.',
            'This guide does not guarantee that a specific product is available on the day of your visit.'
          ],
          note: 'Independent, non-official guide.'
        }
      ],
      faq: [
        { q: 'What is the most typical thing to buy at La Recova?', a: 'Regional sources highlight papayas in syrup as a characteristic product, along with fruit, regional produce and crafts. There is no single "must-buy" item.' },
        { q: 'Can I take sweets travelling?', a: 'It depends on packaging and transport. Check ingredients, sealing and conditions before choosing, and ask the seller if you are travelling.' },
        { q: 'How do I choose a good craft piece?', a: 'Ask who made it and with what material, check the finish and think about the use or the recipient.' },
        { q: 'Are prices published?', a: 'No. Each seller sets their own prices and this guide does not publish them.' }
      ],
      sources: [SRC_EN.turismoLaSerena, SRC_EN.sernaturVida, SRC_EN.sercotec, SRC_EN.chileTravel]
    }
  },
  {
    slug: 'souvenirs-la-serena',
    enSlug: 'la-serena-souvenirs',
    group: 'B',
    priority: 'P1',
    keyword: 'souvenirs la serena',
    keywordEn: 'la serena souvenirs',
    related: ['artesanias', 'regalos-y-recuerdos', 'que-comprar'],
    es: {
      title: 'Souvenirs en La Serena: qué buscar en La Recova | La Recova La Serena',
      description:
        'Souvenirs en La Serena: qué tipo de recuerdo buscar en La Recova, cómo distinguir comida de objeto y qué preguntar para no llevarte una compra que no sirva.',
      h1: 'Souvenirs en La Recova, La Serena',
      intro:
        'Si buscas un recuerdo de La Serena, La Recova es un punto razonable dentro del centro histórico: reúne artesanía y productos regionales. Esta guía no publica listas de tiendas ni precios; te ayuda a decidir qué tipo de souvenir buscar.',
      sections: [
        {
          heading: 'Qué se entiende por souvenir aquí',
          paragraphs: [
            'Un souvenir puede ser un objeto o un producto comestible, y cada uno tiene sus límites: el objeto ocupa espacio y el alimento caduca.',
            'Definir primero el tipo evita comprar algo que no puedas llevar o conservar.'
          ],
          bullets: [
            'Objeto: se conserva, ocupa espacio, puede ser frágil.',
            'Alimento: caduca y depende del transporte.',
            'Regalo: depende de la persona que lo recibe.'
          ]
        },
        {
          heading: 'Recuerdos con identidad local',
          paragraphs: [
            'Las fuentes regionales asocian La Recova a la artesanía y a productos como la papaya en almíbar. Un recuerdo con identidad local suele apoyarse en estas referencias.',
            'Aun así, la oferta real varía por puesto: no hay un catálogo publicado.'
          ],
          note: 'No se garantiza la presencia de un artículo concreto el día de tu visita.'
        },
        {
          heading: 'Errores frecuentes al comprar souvenirs',
          paragraphs: [
            'Comprar lo primero que se ve, no revisar el tamaño o no pensar en el viaje de vuelta son los fallos más habituales.',
            'Pregunta por material, conservación y condiciones antes de pagar.'
          ],
          bullets: [
            'Revisa tamaño y peso antes de pagar.',
            'Confirma cómo se conserva si es comestible.',
            'Pregunta por el material si es un objeto.'
          ]
        },
        {
          heading: 'Cómo cerrar la compra',
          paragraphs: ['Confirma el precio y pide comprobante si corresponde. Guarda lo acordado por escrito cuando se pacte así.']
        }
      ],
      faq: [
        { q: '¿Dónde compro souvenirs en La Serena?', a: 'La Recova, en el centro histórico, es un punto razonable: las fuentes regionales describen artesanía y productos regionales. Esta guía no publica un listado de tiendas.' },
        { q: '¿Qué souvenir conviene evitar?', a: 'Más que evitar uno concreto, revisa el tamaño, la fragilidad y la caducidad. Un recuerdo que no puedes transportar o conservar no sirve.' },
        { q: '¿Los souvenirs alimentarios se pueden llevar?', a: 'Depende del envase y del transporte. Pregunta al vendedor por la conservación y revisa el sellado antes de comprar.' },
        { q: '¿Hay precios de referencia?', a: 'No. Esta guía no publica precios porque cambian y no están verificados.' }
      ],
      sources: [SRC.turismoLaSerena, SRC.sercotec, SRC.sernaturVida]
    },
    en: {
      title: 'Souvenirs in La Serena: what to look for at La Recova | La Recova La Serena',
      description:
        'Souvenirs in La Serena: what kind of memento to look for at La Recova, how to tell food from objects, and what to ask so you do not buy something useless.',
      h1: 'Souvenirs at La Recova, La Serena',
      intro:
        'If you want a memento of La Serena, La Recova is a reasonable stop in the historic centre: it brings together crafts and regional produce. This guide lists no shops and no prices; it helps you decide what kind of souvenir to look for.',
      sections: [
        {
          heading: 'What counts as a souvenir here',
          paragraphs: [
            'A souvenir can be an object or an edible product, and each has limits: an object takes space and food expires.',
            'Deciding the type first prevents buying something you cannot carry or keep.'
          ],
          bullets: [
            'Object: lasts, takes space, may be fragile.',
            'Food: expires and depends on transport.',
            'Gift: depends on the person receiving it.'
          ]
        },
        {
          heading: 'Mementos with local identity',
          paragraphs: [
            'Regional sources link La Recova to crafts and to products such as papayas in syrup. A memento with local identity usually draws on these references.',
            'Even so, the real offer varies by stall: there is no published catalogue.'
          ],
          note: 'The presence of a specific item on the day of your visit is not guaranteed.'
        },
        {
          heading: 'Common mistakes when buying souvenirs',
          paragraphs: [
            'Buying the first thing you see, not checking the size, or forgetting the trip home are the most common mistakes.',
            'Ask about material, storage and conditions before paying.'
          ],
          bullets: [
            'Check size and weight before paying.',
            'Confirm how to store it if it is edible.',
            'Ask about the material if it is an object.'
          ]
        },
        {
          heading: 'How to close the purchase',
          paragraphs: ['Confirm the price and ask for a receipt where relevant. Keep anything agreed in writing when it is agreed that way.']
        }
      ],
      faq: [
        { q: 'Where do I buy souvenirs in La Serena?', a: 'La Recova, in the historic centre, is a reasonable stop: regional sources describe crafts and regional produce. This guide lists no shops.' },
        { q: 'What souvenir should I avoid?', a: 'Rather than a specific item, check size, fragility and expiry. A memento you cannot carry or keep is of no use.' },
        { q: 'Can I travel with food souvenirs?', a: 'It depends on packaging and transport. Ask the seller about storage and check the sealing before buying.' },
        { q: 'Are there reference prices?', a: 'No. This guide publishes no prices because they change and are not verified.' }
      ],
      sources: [SRC_EN.turismoLaSerena, SRC_EN.sercotec, SRC_EN.sernaturVida]
    }
  },
  {
    slug: 'productos-tipicos',
    enSlug: 'local-products',
    group: 'B',
    priority: 'P1',
    keyword: 'productos tipicos la serena',
    keywordEn: 'typical products la serena',
    related: ['dulces-de-papaya', 'comprar-papaya-la-serena', 'que-comprar'],
    es: {
      title: 'Productos típicos de La Serena en La Recova | La Recova La Serena',
      description:
        'Productos típicos de La Serena que puedes encontrar en La Recova: papaya en almíbar, fruta y productos regionales, con criterios de compra y transporte.',
      h1: 'Productos típicos de La Serena en La Recova',
      intro:
        'Entre los productos típicos asociados a La Recova, las fuentes regionales destacan la papaya en almíbar, junto a fruta y productos regionales. Aquí se explica qué mirar al comprar y cómo pensar el transporte, sin publicar precios ni marcas.',
      sections: [
        {
          heading: 'La referencia regional',
          paragraphs: [
            'El portal regional de turismo presenta La Recova como un mercado de artesanía, fruta y restaurantes para visitantes, y menciona la papaya en almíbar como producto característico.',
            'Esa referencia sirve para orientar la visita, no para listar qué habrá ese día.'
          ],
          bullets: [
            'Papaya en almíbar como producto característico citado.',
            'Fruta y productos regionales.',
            'Artesanía junto a la oferta de comida.'
          ],
          note: 'Descripción general; no es un inventario del día.'
        },
        {
          heading: 'Qué revisar en un producto alimentario',
          paragraphs: [
            'En alimentos importan el ingrediente, el envase y la conservación. Un producto bien sellado viaja mejor que uno abierto o artesanal sin cierre.',
            'Revisa la fecha y las condiciones si vas a llevarlo de viaje.'
          ],
          bullets: [
            'Revisa ingredientes y sellado.',
            'Confirma la conservación.',
            'Piensa en el transporte antes de comprar.'
          ]
        },
        {
          heading: 'Comprar para regalar',
          paragraphs: [
            'Si compras para regalar, elige productos que se conserven bien y que sean fáciles de explicar a quien los reciba.',
            'No hace falta gastar mucho: importa más que el producto llegue en buen estado.'
          ],
          note: 'No se publican precios: cada vendedor fija los suyos.'
        },
        {
          heading: 'Cómo cerrar la compra',
          paragraphs: ['Confirma precio y condiciones, y pide comprobante si corresponde.']
        }
      ],
      faq: [
        { q: '¿Cuál es el producto típico más citado de La Recova?', a: 'La papaya en almíbar, mencionada por el turismo regional como producto característico. También se describe fruta y productos regionales.' },
        { q: '¿Los productos típicos se pueden llevar de viaje?', a: 'Depende del envase y de la conservación. Revisa el sellado y pregunta al vendedor por el transporte.' },
        { q: '¿Hay productos sin azúcar o alternativas?', a: 'Esta guía no verifica opciones específicas. Pregunta directamente en el puesto por lo que necesitas.' },
        { q: '¿Se publican precios?', a: 'No. Cada vendedor fija sus precios y esta guía no los publica.' }
      ],
      sources: [SRC.sernaturVida, SRC.turismoLaSerena, SRC.chileTravel]
    },
    en: {
      title: 'Typical products of La Serena at La Recova | La Recova La Serena',
      description:
        'Typical products of La Serena you can find at La Recova: papayas in syrup, fruit and regional produce, with buying and transport criteria.',
      h1: 'Typical products of La Serena at La Recova',
      intro:
        'Among the typical products linked to La Recova, regional sources highlight papayas in syrup, along with fruit and regional produce. This page explains what to look at when buying and how to think about transport, without publishing prices or brands.',
      sections: [
        {
          heading: 'The regional reference',
          paragraphs: [
            'The regional tourism portal presents La Recova as a market of crafts, fruit and visitor restaurants, and mentions papayas in syrup as a characteristic product.',
            'That reference orients your visit; it does not list what will be there that day.'
          ],
          bullets: [
            'Papayas in syrup as a characteristic product mentioned.',
            'Fruit and regional produce.',
            'Crafts alongside the food offer.'
          ],
          note: 'A general description, not a stock list for the day.'
        },
        {
          heading: 'What to check in a food product',
          paragraphs: [
            'With food, ingredients, packaging and storage matter. A well-sealed product travels better than one that is open or hand-made without a closure.',
            'Check the date and conditions if you will take it travelling.'
          ],
          bullets: [
            'Check ingredients and sealing.',
            'Confirm storage.',
            'Think about transport before buying.'
          ]
        },
        {
          heading: 'Buying to give as a gift',
          paragraphs: [
            'If you are buying a gift, choose products that keep well and are easy to explain to the recipient.',
            'You do not need to spend much: it matters more that the product arrives in good condition.'
          ],
          note: 'No prices are published: each seller sets their own.'
        },
        {
          heading: 'How to close the purchase',
          paragraphs: ['Confirm price and conditions, and ask for a receipt where relevant.']
        }
      ],
      faq: [
        { q: 'What is the most frequently mentioned typical product of La Recova?', a: 'Papayas in syrup, mentioned by regional tourism as a characteristic product. Fruit and regional produce are also described.' },
        { q: 'Can typical products be taken travelling?', a: 'It depends on packaging and storage. Check the sealing and ask the seller about transport.' },
        { q: 'Are there sugar-free products or alternatives?', a: 'This guide does not verify specific options. Ask directly at the stall for what you need.' },
        { q: 'Are prices published?', a: 'No. Each seller sets their own prices and this guide does not publish them.' }
      ],
      sources: [SRC_EN.sernaturVida, SRC_EN.turismoLaSerena, SRC_EN.chileTravel]
    }
  },
  {
    slug: 'dulces-de-papaya',
    enSlug: 'papaya-sweets',
    group: 'B',
    priority: 'P1',
    keyword: 'dulces de papaya la serena',
    keywordEn: 'papaya sweets la serena',
    related: ['comprar-papaya-la-serena', 'productos-tipicos', 'que-comprar'],
    es: {
      title: 'Dulces de papaya en La Serena: qué son y dónde | La Recova La Serena',
      description:
        'Dulces de papaya en La Serena: diferencia entre papaya confitada, mermelada, néctar y bombones, y qué revisar al comprarlos en La Recova.',
      h1: 'Dulces de papaya en La Serena',
      intro:
        'La papaya en almíbar es el producto que el turismo regional destaca de La Recova. Bajo ese nombre conviven varias preparaciones distintas: confitada, mermelada, néctar y dulces o bombones. Aquí se explican las diferencias y qué revisar al comprar, sin publicar precios.',
      sections: [
        {
          heading: 'No todo lo dulce de papaya es lo mismo',
          paragraphs: [
            'La papaya confitada es fruta cocida en almíbar, con textura firme. La mermelada es untable y el néctar es líquido.',
            'Los bombones y dulces son preparaciones de confitería. Saber qué buscas evita confusiones en el puesto.'
          ],
          bullets: [
            'Papaya confitada: fruta en almíbar, textura firme.',
            'Mermelada de papaya: untable.',
            'Néctar de papaya: bebida líquida.',
            'Dulces y bombones: confitería.'
          ],
          note: 'Descripciones generales de producto; no sustituyen la etiqueta de cada envase.'
        },
        {
          heading: 'Qué mirar antes de comprar',
          paragraphs: [
            'Revisa el envase, el sellado y las condiciones de conservación. Si es para regalo, comprueba que viaje bien.',
            'Pregunta por los ingredientes si tienes restricciones alimentarias.'
          ],
          bullets: [
            'Envase y sellado.',
            'Condiciones de conservación.',
            'Ingredientes y posibles alérgenos.'
          ]
        },
        {
          heading: 'Dónde encontrarlos',
          paragraphs: [
            'Las fuentes regionales asocian la papaya en almíbar a La Recova, en el centro histórico de La Serena. Esta guía no publica nombres de tiendas ni marcas.'
          ],
          note: 'No se garantiza disponibilidad de un producto concreto.'
        },
        {
          heading: 'Antes de pagar',
          paragraphs: ['Confirma precio y condiciones, y pide comprobante si corresponde. Si algo se acuerda por escrito, guárdalo.']
        }
      ],
      faq: [
        { q: '¿Qué es la papaya confitada?', a: 'Es fruta de papaya cocida en almíbar, con textura más firme que una mermelada. No es lo mismo que el néctar ni que los bombones.' },
        { q: '¿Cuál es la diferencia entre mermelada y néctar?', a: 'La mermelada es untable y el néctar es una bebida líquida. Ambas se elaboran a partir de papaya, pero se usan de forma distinta.' },
        { q: '¿Dónde compro dulces de papaya?', a: 'El turismo regional asocia la papaya en almíbar a La Recova, en el centro histórico. Esta guía no publica nombres de tiendas.' },
        { q: '¿Hay precios de referencia?', a: 'No. Esta guía no publica precios porque cambian y no están verificados.' }
      ],
      sources: [SRC.sernaturVida, SRC.turismoLaSerena, SRC.chileTravel]
    },
    en: {
      title: 'Papaya sweets in La Serena: what they are | La Recova La Serena',
      description:
        'Papaya sweets in La Serena: the difference between candied papaya, jam, nectar and chocolates, and what to check when buying them at La Recova.',
      h1: 'Papaya sweets in La Serena',
      intro:
        'Papayas in syrup are the product regional tourism highlights at La Recova. Under that name sit several different preparations: candied, jam, nectar and sweets or chocolates. This page explains the differences and what to check when buying, without publishing prices.',
      sections: [
        {
          heading: 'Not everything sweet with papaya is the same',
          paragraphs: [
            'Candied papaya is fruit cooked in syrup, with a firm texture. Jam is spreadable and nectar is liquid.',
            'Chocolates and sweets are confectionery. Knowing what you want avoids confusion at the stall.'
          ],
          bullets: [
            'Candied papaya: fruit in syrup, firm texture.',
            'Papaya jam: spreadable.',
            'Papaya nectar: a liquid drink.',
            'Sweets and chocolates: confectionery.'
          ],
          note: 'General product descriptions; they do not replace each pack’s label.'
        },
        {
          heading: 'What to look at before buying',
          paragraphs: [
            'Check the packaging, the sealing and the storage conditions. If it is a gift, make sure it travels well.',
            'Ask about ingredients if you have dietary restrictions.'
          ],
          bullets: [
            'Packaging and sealing.',
            'Storage conditions.',
            'Ingredients and possible allergens.'
          ]
        },
        {
          heading: 'Where to find them',
          paragraphs: [
            'Regional sources link papayas in syrup to La Recova, in the historic centre of La Serena. This guide publishes no shop names or brands.'
          ],
          note: 'Availability of a specific product is not guaranteed.'
        },
        {
          heading: 'Before you pay',
          paragraphs: ['Confirm price and conditions, and ask for a receipt where relevant. If anything is agreed in writing, keep it.']
        }
      ],
      faq: [
        { q: 'What is candied papaya?', a: 'It is papaya fruit cooked in syrup, with a firmer texture than jam. It is not the same as nectar or chocolates.' },
        { q: 'What is the difference between jam and nectar?', a: 'Jam is spreadable and nectar is a liquid drink. Both are made from papaya but used differently.' },
        { q: 'Where do I buy papaya sweets?', a: 'Regional tourism links papayas in syrup to La Recova, in the historic centre. This guide publishes no shop names.' },
        { q: 'Are there reference prices?', a: 'No. This guide publishes no prices because they change and are not verified.' }
      ],
      sources: [SRC_EN.sernaturVida, SRC_EN.turismoLaSerena, SRC_EN.chileTravel]
    }
  },
  {
    slug: 'artesania-regional',
    enSlug: 'regional-crafts',
    group: 'B',
    priority: 'P1',
    keyword: 'artesania region de coquimbo',
    keywordEn: 'coquimbo region crafts',
    related: ['artesanias', 'que-comprar', 'souvenirs-la-serena'],
    es: {
      title: 'Artesanía de la Región de Coquimbo en La Recova | La Recova La Serena',
      description:
        'Artesanía de la Región de Coquimbo que puedes ver en La Recova, en el centro de La Serena: cómo reconocer piezas locales y qué preguntar al vendedor.',
      h1: 'Artesanía de la Región de Coquimbo en La Recova',
      intro:
        'La Recova, en el centro histórico de La Serena, reúne artesanía de la zona junto a productos regionales. Esta página se centra en lo que puedes encontrar en el mercado y su entorno inmediato, no en un directorio de toda la región.',
      sections: [
        {
          heading: 'Artesanía local en el centro histórico',
          paragraphs: [
            'Las fuentes regionales describen artesanía dentro de La Recova. Es una oferta de puestos, no de una sola tienda, así que varía.',
            'Mantener el foco en el mercado y su entorno evita confundir esta página con un directorio regional.'
          ],
          bullets: [
            'Puestos de artesanía en el mercado.',
            'Oferta variable por puesto y fecha.',
            'Foco: La Recova y su entorno inmediato.'
          ],
          note: 'No es un listado de talleres ni de artesanos de toda la región.'
        },
        {
          heading: 'Cómo reconocer una pieza de trabajo local',
          paragraphs: [
            'Pregunta por el material y por el proceso: si una pieza se produce en serie, el vendedor te lo puede decir.',
            'El acabado irregular o los detalles propios suelen indicar trabajo manual, aunque la mejor prueba sigue siendo preguntar.'
          ],
          bullets: [
            'Consulta material y proceso.',
            'Observa acabados y detalles.',
            'Pregunta si hay variantes de la misma pieza.'
          ]
        },
        {
          heading: 'Comprar sin caer en etiquetas vacías',
          paragraphs: [
            'Frases como “típico de aquí” o “hecho por artesanos” no están reguladas en una conversación de mercado. Pide detalles concretos.',
            'Esta guía no repite superlativos ni certificaciones que no pueda verificar.'
          ],
          note: 'Sin superlativos ni certificaciones no verificadas.'
        },
        {
          heading: 'Antes de pagar',
          paragraphs: ['Confirma precio, condiciones y comprobante. Si vas a transportar la pieza, revisa su fragilidad.']
        }
      ],
      faq: [
        { q: '¿Hay artesanía de toda la Región de Coquimbo en La Recova?', a: 'Las fuentes describen artesanía en el mercado, junto a productos regionales. Esta guía no puede confirmar el origen exacto de cada pieza: pregúntalo en el puesto.' },
        { q: '¿Cómo sé si una pieza es de trabajo local?', a: 'Pregunta por el material y el proceso, y observa acabados y detalles. La conversación con el vendedor es la mejor fuente.' },
        { q: '¿Hay certificados de origen?', a: 'No se ha verificado un sistema de certificación en el mercado. Pide información concreta al vendedor.' },
        { q: '¿Se publican precios?', a: 'No. Cada vendedor fija sus precios y esta guía no los publica.' }
      ],
      sources: [SRC.sercotec, SRC.turismoLaSerena, SRC.sernaturVida]
    },
    en: {
      title: 'Coquimbo Region crafts at La Recova | La Recova La Serena',
      description:
        'Crafts from the Coquimbo Region that you can see at La Recova, in central La Serena: how to recognise local pieces and what to ask the seller.',
      h1: 'Coquimbo Region crafts at La Recova',
      intro:
        'La Recova, in the historic centre of La Serena, brings together crafts from the area alongside regional produce. This page focuses on what you can find in the market and its immediate surroundings, not on a directory for the whole region.',
      sections: [
        {
          heading: 'Local crafts in the historic centre',
          paragraphs: [
            'Regional sources describe crafts inside La Recova. It is a stall offer, not a single shop, so it varies.',
            'Keeping the focus on the market and its surroundings avoids confusing this page with a regional directory.'
          ],
          bullets: [
            'Craft stalls in the market.',
            'An offer that varies by stall and date.',
            'Focus: La Recova and its immediate surroundings.'
          ],
          note: 'This is not a list of workshops or artisans across the whole region.'
        },
        {
          heading: 'How to recognise local work',
          paragraphs: [
            'Ask about the material and the process: if a piece is mass-produced, the seller can tell you.',
            'An uneven finish or individual details usually point to handwork, although the best test is still to ask.'
          ],
          bullets: [
            'Ask about material and process.',
            'Look at finishes and details.',
            'Ask whether there are versions of the same piece.'
          ]
        },
        {
          heading: 'Buying without falling for empty labels',
          paragraphs: [
            'Phrases like “typical of here” or “made by artisans” are not regulated in a market conversation. Ask for specific details.',
            'This guide repeats no superlatives or certifications it cannot verify.'
          ],
          note: 'No superlatives and no unverified certifications.'
        },
        {
          heading: 'Before you pay',
          paragraphs: ['Confirm price, conditions and receipt. If you will transport the piece, check how fragile it is.']
        }
      ],
      faq: [
        { q: 'Is there crafts from the whole Coquimbo Region at La Recova?', a: 'Sources describe crafts in the market, alongside regional produce. This guide cannot confirm the exact origin of each piece: ask at the stall.' },
        { q: 'How do I know a piece is local work?', a: 'Ask about the material and the process, and look at finishes and details. Talking to the seller is the best source.' },
        { q: 'Are there certificates of origin?', a: 'No certification scheme has been verified in the market. Ask the seller for specific information.' },
        { q: 'Are prices published?', a: 'No. Each seller sets their own prices and this guide does not publish them.' }
      ],
      sources: [SRC_EN.sercotec, SRC_EN.turismoLaSerena, SRC_EN.sernaturVida]
    }
  },
  {
    slug: 'regalos-y-recuerdos',
    enSlug: 'gifts-and-souvenirs',
    group: 'B',
    priority: 'P2',
    keyword: 'regalos tipicos la serena',
    keywordEn: 'traditional gifts la serena',
    related: ['souvenirs-la-serena', 'artesanias', 'que-comprar'],
    es: {
      title: 'Regalos típicos de La Serena desde La Recova | La Recova La Serena',
      description:
        'Ideas para regalos típicos de La Serena comprados en La Recova: cómo elegir según el destinatario y qué revisar para que el regalo llegue bien.',
      h1: 'Regalos típicos de La Serena desde La Recova',
      intro:
        'Un regalo comprado en La Recova funciona mejor cuando se piensa en quien lo recibe. Aquí se dan criterios para elegir entre artesanía y productos regionales, sin publicar precios ni nombres de tiendas.',
      sections: [
        {
          heading: 'Empieza por el destinatario',
          paragraphs: [
            'Un objeto que ocupa poco y no caduca funciona bien para casi cualquier persona. Un producto comestible funciona mejor si sabes que se va a consumir pronto.',
            'Pensar primero en quien recibe evita una compra que no encaje.'
          ],
          bullets: [
            'Para quien viaja: objetos pequeños y resistentes.',
            'Para quien cocina: productos regionales bien sellados.',
            'Para un recuerdo colectivo: algo fácil de compartir.'
          ]
        },
        {
          heading: 'Opciones que resisten el viaje',
          paragraphs: [
            'La artesanía bien embalada suele aguantar mejor que un producto frágil. Revisa el material y cómo se protege.',
            'Si eliges comida, comprueba sellado y conservación.'
          ],
          note: 'No se garantiza que un producto lleve bien un viaje largo.'
        },
        {
          heading: 'Lo que conviene evitar',
          paragraphs: [
            'Evita regalos que dependan de una explicación larga o que sean demasiado frágiles para el transporte.',
            'Tampoco conviene dar por segura una preferencia: ante la duda, elige algo neutro.'
          ],
          bullets: [
            'Objetos muy frágiles sin protección.',
            'Alimentos con conservación delicada.',
            'Piezas muy grandes para el equipaje.'
          ]
        },
        {
          heading: 'Antes de pagar',
          paragraphs: ['Confirma precio y condiciones, y pide comprobante si corresponde.']
        }
      ],
      faq: [
        { q: '¿Qué regalo típico puedo comprar en La Recova?', a: 'Artesanía y productos regionales, entre ellos la papaya en almíbar que citan las fuentes. La elección depende de quien recibe el regalo.' },
        { q: '¿Qué regalo aguanta mejor un viaje?', a: 'Los objetos pequeños, bien embalados y poco frágiles suelen aguantar mejor que un alimento con conservación delicada.' },
        { q: '¿Los productos alimentarios sirven como regalo?', a: 'Sí, si se van a consumir pronto y el envase está bien sellado. Revisa la conservación antes de comprar.' },
        { q: '¿Hay precios publicados?', a: 'No. Esta guía no publica precios porque cambian y no están verificados.' }
      ],
      sources: [SRC.turismoLaSerena, SRC.sercotec, SRC.chileTravel]
    },
    en: {
      title: 'Traditional gifts from La Serena, bought at La Recova | La Recova La Serena',
      description:
        'Ideas for traditional gifts from La Serena bought at La Recova: how to choose for the recipient and what to check so the gift arrives well.',
      h1: 'Traditional gifts from La Serena, from La Recova',
      intro:
        'A gift bought at La Recova works better when you think about who receives it. Here are criteria for choosing between crafts and regional produce, without publishing prices or shop names.',
      sections: [
        {
          heading: 'Start with the recipient',
          paragraphs: [
            'An object that takes little space and does not expire works well for almost anyone. An edible product works better if you know it will be eaten soon.',
            'Thinking of the recipient first avoids a purchase that does not fit.'
          ],
          bullets: [
            'For a traveller: small, sturdy objects.',
            'For someone who cooks: well-sealed regional produce.',
            'For a shared memento: something easy to share.'
          ]
        },
        {
          heading: 'Options that survive the trip',
          paragraphs: [
            'Well-packed crafts usually hold up better than a fragile product. Check the material and how it is protected.',
            'If you choose food, check sealing and storage.'
          ],
          note: 'A product is not guaranteed to survive a long journey.'
        },
        {
          heading: 'What to avoid',
          paragraphs: [
            'Avoid gifts that need a long explanation or that are too fragile to transport.',
            'It is also unwise to assume a preference: when in doubt, choose something neutral.'
          ],
          bullets: [
            'Very fragile objects without protection.',
            'Foods with delicate storage needs.',
            'Pieces too large for luggage.'
          ]
        },
        {
          heading: 'Before you pay',
          paragraphs: ['Confirm price and conditions, and ask for a receipt where relevant.']
        }
      ],
      faq: [
        { q: 'What traditional gift can I buy at La Recova?', a: 'Crafts and regional produce, including the papayas in syrup the sources mention. The choice depends on who receives it.' },
        { q: 'Which gift travels best?', a: 'Small, well-packed, not-too-fragile objects usually hold up better than food with delicate storage needs.' },
        { q: 'Do food products work as gifts?', a: 'Yes, if they will be eaten soon and the packaging is well sealed. Check storage before buying.' },
        { q: 'Are prices published?', a: 'No. This guide publishes no prices because they change and are not verified.' }
      ],
      sources: [SRC_EN.turismoLaSerena, SRC_EN.sercotec, SRC_EN.chileTravel]
    }
  },
  {
    slug: 'comprar-papaya-la-serena',
    enSlug: 'where-to-buy-papaya',
    group: 'B',
    priority: 'P1',
    keyword: 'donde comprar papaya la serena',
    keywordEn: 'where to buy papaya la serena',
    related: ['dulces-de-papaya', 'productos-tipicos', 'que-comprar'],
    es: {
      title: 'Dónde comprar papaya en La Serena: La Recova | La Recova La Serena',
      description:
        'Dónde comprar papaya en La Serena: la papaya en almíbar que destaca el turismo regional en La Recova, en sus variantes confitada, mermelada y néctar.',
      h1: 'Dónde comprar papaya en La Serena',
      intro:
        'El turismo regional destaca la papaya en almíbar como producto característico de La Recova, en el centro histórico de La Serena. Aquí se explica qué variantes existen, qué revisar al comprar y cómo pensar el transporte, sin publicar precios ni nombres de tiendas.',
      sections: [
        {
          heading: 'La referencia del producto',
          paragraphs: [
            'La papaya en almíbar aparece citada por el portal regional de turismo como un clásico de La Recova.',
            'Eso orienta la búsqueda hacia el mercado, pero no confirma qué envases concretos habrá ese día.'
          ],
          bullets: [
            'Producto característico citado por el turismo regional.',
            'Se encuentra en el contexto del mercado, no en una tienda única.',
            'Disponibilidad variable por fecha.'
          ],
          note: 'No se garantiza la disponibilidad de un envase concreto.'
        },
        {
          heading: 'Variantes que conviene distinguir',
          paragraphs: [
            'La papaya confitada es la presentación más tradicional en almíbar. También existen mermeladas y néctares.',
            'Los dulces y bombones son otra categoría, más de confitería que de conserva.'
          ],
          bullets: [
            'Confitada: fruta en almíbar.',
            'Mermelada: para untar.',
            'Néctar: bebida.',
            'Bombones y dulces: confitería.'
          ]
        },
        {
          heading: 'Viajar con alimentos: lo práctico',
          paragraphs: [
            'Antes de comprar para llevar, revisa el sellado y el tamaño del envase. Un formato pequeño viaja mejor.',
            'Si vas a cruzar una frontera, comprueba las normas aplicables antes de comprar; esta guía no las detalla.'
          ],
          note: 'Esta guía no asesora sobre normativa aduanera.'
        },
        {
          heading: 'Cómo cerrar la compra',
          paragraphs: ['Confirma precio y condiciones, y pregunta por la conservación del producto.']
        }
      ],
      faq: [
        { q: '¿Dónde compro papaya en almíbar en La Serena?', a: 'El turismo regional asocia la papaya en almíbar a La Recova, en el centro histórico. Esta guía no publica nombres de tiendas ni garantiza un envase concreto.' },
        { q: '¿Qué diferencia hay entre confitada y mermelada?', a: 'La confitada es fruta en almíbar con textura firme; la mermelada es untable. Son usos distintos del mismo producto base.' },
        { q: '¿Puedo llevar papaya en almíbar de viaje?', a: 'Depende del envase y del sellado. Revisa ambos y, si cruzas fronteras, comprueba las normas aplicables antes de comprar.' },
        { q: '¿Hay precios publicados?', a: 'No. Cada vendedor fija sus precios y esta guía no los publica.' }
      ],
      sources: [SRC.turismoLaSerena, SRC.sernaturVida, SRC.chileTravel]
    },
    en: {
      title: 'Where to buy papaya in La Serena: La Recova | La Recova La Serena',
      description:
        'Where to buy papaya in La Serena: the papayas in syrup regional tourism highlights at La Recova, in candied, jam and nectar forms.',
      h1: 'Where to buy papaya in La Serena',
      intro:
        'Regional tourism highlights papayas in syrup as a characteristic product of La Recova, in the historic centre of La Serena. This page explains the variants, what to check when buying and how to think about transport, without publishing prices or shop names.',
      sections: [
        {
          heading: 'The product reference',
          paragraphs: [
            'Papayas in syrup are cited by the regional tourism portal as a classic of La Recova.',
            'That points the search towards the market, but it does not confirm which specific packs will be there that day.'
          ],
          bullets: [
            'A characteristic product mentioned by regional tourism.',
            'Found in the market context, not a single shop.',
            'Availability varies by date.'
          ],
          note: 'Availability of a specific pack is not guaranteed.'
        },
        {
          heading: 'Variants worth telling apart',
          paragraphs: [
            'Candied papaya is the most traditional form in syrup. Jams and nectars also exist.',
            'Sweets and chocolates are a different category, closer to confectionery than to preserves.'
          ],
          bullets: [
            'Candied: fruit in syrup.',
            'Jam: for spreading.',
            'Nectar: a drink.',
            'Chocolates and sweets: confectionery.'
          ]
        },
        {
          heading: 'Travelling with food: the practical side',
          paragraphs: [
            'Before buying to take away, check the sealing and the size of the pack. A small format travels better.',
            'If you will cross a border, check the applicable rules before buying; this guide does not detail them.'
          ],
          note: 'This guide does not advise on customs rules.'
        },
        {
          heading: 'How to close the purchase',
          paragraphs: ['Confirm price and conditions, and ask about the product’s storage.']
        }
      ],
      faq: [
        { q: 'Where do I buy papayas in syrup in La Serena?', a: 'Regional tourism links papayas in syrup to La Recova, in the historic centre. This guide publishes no shop names and does not guarantee a specific pack.' },
        { q: 'What is the difference between candied and jam?', a: 'Candied is fruit in syrup with a firm texture; jam is spreadable. They are different uses of the same base product.' },
        { q: 'Can I travel with papayas in syrup?', a: 'It depends on the packaging and sealing. Check both, and if you cross borders, check the applicable rules before buying.' },
        { q: 'Are prices published?', a: 'No. Each seller sets their own prices and this guide does not publish them.' }
      ],
      sources: [SRC_EN.turismoLaSerena, SRC_EN.sernaturVida, SRC_EN.chileTravel]
    }
  }
];
