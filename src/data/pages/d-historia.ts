import type { ContentPage } from './types';
import { SRC, SRC_EN } from './sources';

export const pagesHistoria: ContentPage[] = [
  {
    slug: 'historia',
    enSlug: 'history',
    group: 'D',
    priority: 'P1',
    keyword: 'historia la recova la serena',
    keywordEn: 'la recova history',
    related: ['arquitectura', 'mercado-municipal', 'tradiciones-comerciales', 'fotografias'],
    es: {
      title: 'Historia La Recova La Serena: qué saber | La Recova La Serena',
      description:
        'Historia verificable de La Recova: mercado del centro histórico, reapertura de 1981 y las 143 tiendas que describe el decreto municipal de 2015.',
      h1: 'Historia de La Recova en La Serena',
      intro:
        'La Recova es un mercado del centro histórico de La Serena. El decreto municipal de 2015 describe la reapertura del edificio en 1981, tras una reconstrucción ligada al terremoto de 1975, y menciona 143 puestos de distinto tipo. Esta guía es independiente y no oficial: separa lo confirmado por fuentes públicas de lo que no está documentado.',
      sections: [
        {
          heading: 'Qué es La Recova y dónde está',
          paragraphs: [
            'La Recova es un mercado del centro histórico de La Serena, en el sector de Cienfuegos con Cantournet. Su dirección pública es Cienfuegos 563, 1700000, y sus coordenadas son -29.9016128, -71.2463272 (Plus Code 3QX3+9F).',
            'Las fuentes regionales de turismo destacan artesanía, fruta y restaurantes para visitantes. Entre los productos característicos se menciona la papaya en almíbar.'
          ],
          bullets: [
            'Artesanía local y piezas de recuerdo.',
            'Fruta y productos regionales.',
            'Restaurantes orientados al visitante.',
            'Papaya en almíbar como producto típico citado.'
          ],
          note: 'Descripción de conjunto según fuentes de turismo regionales; no es un listado de locales ni de precios.'
        },
        {
          heading: 'La reapertura de 1981 y el terremoto de 1975',
          paragraphs: [
            'Un decreto municipal de 2015, publicado en el portal de transparencia de la Municipalidad de La Serena, describe la reapertura del edificio en 1981. Según ese documento, la reapertura se produjo tras una reconstrucción vinculada al terremoto de 1975.',
            'El mismo decreto menciona 143 puestos de distinto tipo, entre ellos restaurantes y artesanía. Es un dato histórico: describe la situación de entonces, no un censo actual de locales.'
          ],
          bullets: [
            '1981: año de reapertura descrito en el decreto.',
            '1975: terremoto al que se vincula la reconstrucción.',
            '143 puestos de distinto tipo, incluidos restaurantes y artesanía.'
          ],
          note: 'Dato tomado de un decreto de 2015 sobre hechos de 1981; no demuestra cuántos puestos funcionan hoy.'
        },
        {
          heading: 'Mercado antiguo y edificio actual',
          paragraphs: [
            'Suele hablarse de un mercado antiguo y del edificio actual como dos momentos distintos. En esta guía no se detalla cómo era el mercado anterior, porque no está documentado en las fuentes consultadas.',
            'Lo que sí puede afirmarse con estas fuentes es que el edificio se describe como reabierto en 1981. Para detalles arquitectónicos o históricos concretos conviene consultar el decreto municipal y las fuentes de patrimonio.'
          ],
          note: 'No se inventan fechas ni autores: lo que no aparece en las fuentes se indica como no documentado aquí.'
        },
        {
          heading: 'Cultura comercial y artesanía local',
          paragraphs: [
            'La Recova se presenta como un lugar donde el comercio y la artesanía forman parte de la vida del centro histórico. Las fuentes regionales de turismo la asocian a artesanía, fruta y gastronomía para visitantes.',
            'Es una tradición comercial viva: cambia con los años y no debe leerse como un conjunto fijo de puestos.'
          ],
          bullets: [
            'Artesanía como parte de la identidad del mercado.',
            'Productos regionales junto a la oferta gastronómica.',
            'Uso turístico dentro del centro histórico.'
          ],
          note: 'Sin leyendas ni fundadores inventados; solo lo que indican las fuentes citadas.'
        },
        {
          heading: 'Qué confirmar antes de visitar',
          paragraphs: [
            'Los horarios, los precios y los locales concretos cambian y no están garantizados por esta guía. Conviene confirmar directamente antes de ir.'
          ],
          note: 'Guía independiente y no oficial; no representa a la Municipalidad ni a los comerciantes.'
        }
      ],
      faq: [
        {
          q: '¿Cuándo se reabrió La Recova?',
          a: 'Un decreto municipal de 2015 describe la reapertura del edificio en 1981, tras una reconstrucción ligada al terremoto de 1975.'
        },
        {
          q: '¿Cuántos puestos tiene La Recova?',
          a: 'El decreto de 2015 menciona 143 puestos de distinto tipo, incluidos restaurantes y artesanía. Es un dato histórico, no un censo actual.'
        },
        {
          q: '¿Dónde está La Recova?',
          a: 'En el centro histórico de La Serena, sector Cienfuegos con Cantournet. Dirección pública: Cienfuegos 563, 1700000.'
        },
        {
          q: '¿Qué se vende en La Recova?',
          a: 'Las fuentes de turismo regional citan artesanía, fruta y restaurantes para visitantes, con la papaya en almíbar como producto característico.'
        },
        {
          q: '¿Esta guía es oficial?',
          a: 'No. Es una guía independiente, no oficial y sin ánimo de lucro; separa lo confirmado por fuentes públicas de lo que no está documentado.'
        }
      ],
      sources: [SRC.decreto, SRC.turismoLaSerena, SRC.sernaturVida]
    },
    en: {
      title: 'La Recova history: market origins | La Recova La Serena',
      description:
        'A source-checked history of La Recova in La Serena: the market in the historic centre, the 1981 reopening and the 143 stalls named in the 2015 municipal decree.',
      h1: 'The history of La Recova in La Serena',
      intro:
        'La Recova is a market in the historic centre of La Serena. A 2015 municipal decree describes the building reopening in 1981, after reconstruction linked to the 1975 earthquake, and mentions 143 stalls of different kinds. This guide is independent and not official: it keeps what public sources confirm separate from what is not documented.',
      sections: [
        {
          heading: 'What La Recova is and where it is',
          paragraphs: [
            'La Recova is a market in the historic centre of La Serena, in the Cienfuegos and Cantournet area. Its public address is Cienfuegos 563, 1700000, with coordinates -29.9016128, -71.2463272 (Plus Code 3QX3+9F).',
            'Regional tourism sources highlight crafts, fruit and restaurants for visitors. Papayas in syrup are mentioned as a characteristic product.'
          ],
          bullets: [
            'Local crafts and souvenirs.',
            'Fruit and regional products.',
            'Visitor-oriented restaurants.',
            'Papayas in syrup cited as a typical product.'
          ],
          note: 'A general description from regional tourism sources, not a list of shops or prices.'
        },
        {
          heading: 'The 1981 reopening and the 1975 earthquake',
          paragraphs: [
            'A 2015 municipal decree, published on the Municipalidad de La Serena transparency portal, describes the building reopening in 1981. According to that document, the reopening followed reconstruction linked to the 1975 earthquake.',
            'The same decree mentions 143 stalls of different kinds, including restaurants and crafts. This is a historical record of that period, not a current census of shops.'
          ],
          bullets: [
            '1981: reopening year described in the decree.',
            '1975: earthquake linked to the reconstruction.',
            '143 stalls of different kinds, including restaurants and crafts.'
          ],
          note: 'Drawn from a 2015 decree about 1981 events; it does not show how many stalls operate today.'
        },
        {
          heading: 'The old market and the current building',
          paragraphs: [
            'People often refer to an old market and to the current building as two different moments. This guide does not describe the earlier market in detail, because it is not documented in the sources consulted.',
            'What these sources do support is that the building is described as reopened in 1981. For specific architectural or historical detail, check the municipal decree and heritage sources.'
          ],
          note: 'No invented dates or authors: anything not in the sources is flagged as not documented here.'
        },
        {
          heading: 'Trading culture and local crafts',
          paragraphs: [
            'La Recova is presented as a place where trade and crafts are part of life in the historic centre. Regional tourism sources link it to crafts, fruit and food for visitors.',
            'It is a living trading tradition: it changes over the years and should not be read as a fixed set of stalls.'
          ],
          bullets: [
            'Crafts as part of the identity of the market.',
            'Regional products alongside food.',
            'Tourist use within the historic centre.'
          ],
          note: 'No invented legends or founders; only what the cited sources state.'
        },
        {
          heading: 'What to confirm before you visit',
          paragraphs: [
            'Opening hours, prices and individual shops change and are not guaranteed by this guide. Confirm directly before you go.'
          ],
          note: 'Independent, non-official guide; it does not represent the municipality or the traders.'
        }
      ],
      faq: [
        {
          q: 'When did La Recova reopen?',
          a: 'A 2015 municipal decree describes the building reopening in 1981, after reconstruction linked to the 1975 earthquake.'
        },
        {
          q: 'How many stalls does La Recova have?',
          a: 'The 2015 decree mentions 143 stalls of different kinds, including restaurants and crafts. It is a historical figure, not a current census.'
        },
        {
          q: 'Where is La Recova?',
          a: 'In the historic centre of La Serena, in the Cienfuegos and Cantournet area. Public address: Cienfuegos 563, 1700000.'
        },
        {
          q: 'What is sold at La Recova?',
          a: 'Regional tourism sources cite crafts, fruit and restaurants for visitors, with papayas in syrup as a characteristic product.'
        },
        {
          q: 'Is this guide official?',
          a: 'No. It is an independent, non-official, non-profit guide that separates what public sources confirm from what is not documented.'
        }
      ],
      sources: [SRC_EN.decreto, SRC_EN.turismoLaSerena, SRC_EN.sernaturVida]
    }
  },
  {
    slug: 'arquitectura',
    enSlug: 'architecture',
    group: 'D',
    priority: 'P2',
    keyword: 'arquitectura la recova',
    keywordEn: 'la recova architecture',
    related: ['historia', 'mercado-municipal', 'centro-historico'],
    es: {
      title: 'Arquitectura La Recova: guía de visita | La Recova La Serena',
      description:
        'Qué se sabe y qué no sobre la arquitectura de La Recova: edificio descrito como reabierto en 1981 y lo que un visitante puede observar, sin datos inventados.',
      h1: 'Arquitectura de La Recova: lo que se puede observar',
      intro:
        'No hay en las fuentes consultadas una ficha arquitectónica de La Recova: no se documentan aquí autores, materiales, estilos ni medidas. Lo que sí puede decirse es que el edificio se describe como reabierto en 1981 y que hoy funciona como mercado. Esta guía separa lo observable de lo que no está verificado.',
      sections: [
        {
          heading: 'Lo que las fuentes describen',
          paragraphs: [
            'El decreto municipal de 2015 describe la reapertura del edificio en 1981, tras una reconstrucción ligada al terremoto de 1975, y menciona 143 puestos. Es una referencia histórica, no una descripción constructiva.'
          ],
          bullets: [
            '1981: año de reapertura citado en el decreto.',
            'Reconstrucción ligada al terremoto de 1975.',
            '143 puestos de distinto tipo en el documento.'
          ],
          note: 'El decreto describe hechos y uso, no materiales ni diseño.'
        },
        {
          heading: 'Lo que puede observar un visitante',
          paragraphs: [
            'Al recorrer el mercado, un visitante puede notar su organización como recinto de puestos, su relación con la calle y su uso continuo como lugar de comercio.',
            'Estas son impresiones de visita, no datos técnicos. No se ofrecen medidas, estilos ni nombres de arquitectos.'
          ],
          bullets: [
            'Recinto de puestos con circulación interior.',
            'Uso comercial dentro de un entorno histórico.',
            'Relación con la trama del centro de La Serena.'
          ],
          note: 'Descripción de observación general; no sustituye una ficha técnica.'
        },
        {
          heading: 'Arquitectura y centro histórico',
          paragraphs: [
            'La Recova se sitúa en el centro histórico, en el sector de Cienfuegos con Cantournet. Las fuentes regionales de patrimonio permiten situarla dentro de ese conjunto, sin detallar su arquitectura.'
          ],
          note: 'No se atribuyen estilos ni época de construcción más allá de lo que indican las fuentes.'
        },
        {
          heading: 'Qué no está documentado aquí',
          paragraphs: [
            'Esta guía no documenta el arquitecto, los materiales, el estilo ni las dimensiones del edificio. Para esos datos hay que acudir a fuentes municipales o de patrimonio.'
          ],
          note: 'Ante cualquier duda, consulta el portal de transparencia municipal y las fuentes de patrimonio citadas.'
        }
      ],
      faq: [
        {
          q: '¿Quién diseñó el edificio de La Recova?',
          a: 'No está documentado en las fuentes consultadas. Esta guía no atribuye arquitectos, estilos, materiales ni medidas.'
        },
        {
          q: '¿De qué año es el edificio actual?',
          a: 'El decreto municipal de 2015 describe la reapertura del edificio en 1981, tras una reconstrucción ligada al terremoto de 1975.'
        },
        {
          q: '¿Qué se puede observar en una visita?',
          a: 'Un recinto de puestos con circulación interior, su uso comercial continuo y su relación con el centro histórico. Son observaciones, no datos técnicos.'
        },
        {
          q: '¿Dónde consulto datos arquitectónicos?',
          a: 'En el portal de transparencia de la Municipalidad de La Serena y en las fuentes regionales de cultura y patrimonio.'
        }
      ],
      sources: [SRC.decreto, SRC.sernaturPatrimonio, SRC.turismoAlma]
    },
    en: {
      title: 'La Recova architecture: what to see | La Recova La Serena',
      description:
        'What is known and what is not about the architecture of La Recova: a building described as reopened in 1981, plus what a visitor can observe, with no invented detail.',
      h1: 'La Recova architecture: what you can observe',
      intro:
        'The sources consulted do not include an architectural record of La Recova: no architects, materials, styles or dimensions are documented here. What can be said is that the building is described as reopened in 1981 and that it works as a market today. This guide keeps what can be observed separate from what is unverified.',
      sections: [
        {
          heading: 'What the sources describe',
          paragraphs: [
            'The 2015 municipal decree describes the building reopening in 1981, after reconstruction linked to the 1975 earthquake, and mentions 143 stalls. It is a historical reference, not a construction description.'
          ],
          bullets: [
            '1981: reopening year cited in the decree.',
            'Reconstruction linked to the 1975 earthquake.',
            '143 stalls of different kinds in the document.'
          ],
          note: 'The decree describes events and use, not materials or design.'
        },
        {
          heading: 'What a visitor can observe',
          paragraphs: [
            'Walking through the market, a visitor can notice how it is organised as an enclosed set of stalls, its relationship with the street and its continuous use as a place of trade.',
            'These are visit impressions, not technical data. No dimensions, styles or architects are offered.'
          ],
          bullets: [
            'An enclosed set of stalls with indoor circulation.',
            'Commercial use within a historic setting.',
            'A relationship with the street layout of central La Serena.'
          ],
          note: 'A general observation, not a substitute for a technical record.'
        },
        {
          heading: 'Architecture and the historic centre',
          paragraphs: [
            'La Recova stands in the historic centre, in the Cienfuegos and Cantournet area. Regional heritage sources allow us to place it within that group of buildings, without detailing its architecture.'
          ],
          note: 'No styles or construction dates are attributed beyond what the sources indicate.'
        },
        {
          heading: 'What is not documented here',
          paragraphs: [
            'This guide does not document the architect, materials, style or dimensions of the building. For those details, turn to municipal or heritage sources.'
          ],
          note: 'If in doubt, check the municipal transparency portal and the heritage sources listed.'
        }
      ],
      faq: [
        {
          q: 'Who designed the La Recova building?',
          a: 'It is not documented in the sources consulted. This guide does not attribute architects, styles, materials or dimensions.'
        },
        {
          q: 'How old is the current building?',
          a: 'The 2015 municipal decree describes the building reopening in 1981, after reconstruction linked to the 1975 earthquake.'
        },
        {
          q: 'What can I observe on a visit?',
          a: 'An enclosed set of stalls with indoor circulation, its continuous commercial use and its relationship with the historic centre. These are observations, not technical data.'
        },
        {
          q: 'Where can I find architectural data?',
          a: 'On the Municipalidad de La Serena transparency portal and in the regional culture and heritage sources.'
        }
      ],
      sources: [SRC_EN.decreto, SRC_EN.sernaturPatrimonio, SRC_EN.turismoAlma]
    }
  },
  {
    slug: 'mercado-municipal',
    enSlug: 'municipal-market',
    group: 'D',
    priority: 'P1',
    keyword: 'mercado municipal la serena',
    keywordEn: 'la serena municipal market',
    related: ['historia', 'tradiciones-comerciales', 'arquitectura'],
    es: {
      title: 'Mercado municipal La Serena: qué es | La Recova La Serena',
      description:
        'Relación entre La Recova y la idea de mercado municipal en La Serena: qué dice el decreto de 2015 y qué no debe darse por cierto sobre propiedad o fechas.',
      h1: 'La Recova y el mercado municipal de La Serena',
      intro:
        'La Recova funciona como mercado en el centro histórico de La Serena. El único documento municipal citado en esta guía es un decreto de 2015, que describe la reapertura de 1981 y menciona 143 puestos. Más allá de ese decreto no se afirman aquí fechas ni datos de propiedad.',
      sections: [
        {
          heading: 'Qué dice el decreto municipal de 2015',
          paragraphs: [
            'El decreto municipal de 2015, disponible en el portal de transparencia, describe la reapertura del edificio en 1981 tras una reconstrucción ligada al terremoto de 1975.',
            'También menciona 143 puestos de distinto tipo, entre ellos restaurantes y artesanía. Es una descripción histórica.'
          ],
          bullets: [
            '1981: reapertura descrita.',
            '1975: terremoto vinculado a la reconstrucción.',
            '143 puestos citados en el documento.'
          ],
          note: 'Dato histórico; no es un censo actual ni una lista de locales.'
        },
        {
          heading: 'Mercado municipal: qué puede afirmarse',
          paragraphs: [
            'La Recova se presenta como un mercado de artesanía, fruta y restaurantes para visitantes, según las fuentes regionales de turismo.',
            'Llamarlo mercado municipal es una forma habitual de hablar de un mercado de la ciudad. En esta guía no se confirma ni se niega la titularidad o la gestión actual, porque no están documentadas en las fuentes citadas.'
          ],
          bullets: [
            'Uso de mercado: artesanía, fruta y gastronomía.',
            'Ubicación dentro del centro histórico.'
          ],
          note: 'No se afirma propiedad municipal ni una gestión concreta sin fuente.'
        },
        {
          heading: 'Qué no debe darse por cierto',
          paragraphs: [
            'No se afirman aquí fechas de fundación, cambios de titularidad ni acuerdos de gestión, salvo lo que describe el decreto de 2015.'
          ],
          note: 'Ante dudas sobre gestión o propiedad, consulta el portal de transparencia municipal.'
        },
        {
          heading: 'Cómo usar esta página',
          paragraphs: [
            'Si buscas un mercado municipal en La Serena, esta página te ayuda a situar La Recova y a distinguir lo que confirman las fuentes de lo que no.'
          ],
          bullets: [
            'Confirmado: reapertura de 1981 y 143 puestos (decreto de 2015).',
            'Confirmado: oferta de artesanía, fruta y restaurantes (turismo regional).',
            'No confirmado aquí: propiedad y gestión actuales.'
          ],
          note: 'Guía independiente y no oficial.'
        }
      ],
      faq: [
        {
          q: '¿La Recova es el mercado municipal de La Serena?',
          a: 'Las fuentes la presentan como un mercado de la ciudad. Esta guía no confirma ni niega la titularidad o la gestión actual, porque no están documentadas en las fuentes citadas.'
        },
        {
          q: '¿Qué dice el decreto municipal de 2015?',
          a: 'Describe la reapertura del edificio en 1981, tras una reconstrucción ligada al terremoto de 1975, y menciona 143 puestos de distinto tipo.'
        },
        {
          q: '¿Los 143 puestos siguen existiendo?',
          a: 'No puede afirmarse. El decreto es una descripción histórica; no es un censo actual de locales.'
        },
        {
          q: '¿Dónde confirmo datos de gestión?',
          a: 'En el portal de transparencia de la Municipalidad de La Serena.'
        }
      ],
      sources: [SRC.decreto, SRC.turismoLaSerena, SRC.chileTravel]
    },
    en: {
      title: 'La Serena municipal market: explained | La Recova La Serena',
      description:
        'How La Recova relates to the idea of a municipal market in La Serena: what the 2015 decree states and what should not be assumed about ownership or dates.',
      h1: 'La Recova and the municipal market of La Serena',
      intro:
        'La Recova works as a market in the historic centre of La Serena. The only municipal document cited in this guide is a 2015 decree, which describes the 1981 reopening and mentions 143 stalls. Beyond that decree, no dates or ownership facts are asserted here.',
      sections: [
        {
          heading: 'What the 2015 municipal decree states',
          paragraphs: [
            'The 2015 municipal decree, available on the transparency portal, describes the building reopening in 1981 after reconstruction linked to the 1975 earthquake.',
            'It also mentions 143 stalls of different kinds, including restaurants and crafts. This is a historical description.'
          ],
          bullets: [
            '1981: reopening described.',
            '1975: earthquake linked to the reconstruction.',
            '143 stalls cited in the document.'
          ],
          note: 'A historical figure; not a current census or a list of shops.'
        },
        {
          heading: 'Municipal market: what can be stated',
          paragraphs: [
            'La Recova is presented as a market of crafts, fruit and restaurants for visitors, according to regional tourism sources.',
            'Calling it a municipal market is a common way of referring to a city market. This guide neither confirms nor denies current ownership or management, because they are not documented in the sources cited.'
          ],
          bullets: [
            'Market use: crafts, fruit and food.',
            'Location within the historic centre.'
          ],
          note: 'No municipal ownership or specific management is stated without a source.'
        },
        {
          heading: 'What should not be assumed',
          paragraphs: [
            'No founding dates, changes of ownership or management agreements are asserted here, beyond what the 2015 decree describes.'
          ],
          note: 'If you have questions about management or ownership, check the municipal transparency portal.'
        },
        {
          heading: 'How to use this page',
          paragraphs: [
            'If you are looking for a municipal market in La Serena, this page helps you place La Recova and tell what the sources confirm from what they do not.'
          ],
          bullets: [
            'Confirmed: 1981 reopening and 143 stalls (2015 decree).',
            'Confirmed: crafts, fruit and restaurants (regional tourism).',
            'Not confirmed here: current ownership and management.'
          ],
          note: 'Independent, non-official guide.'
        }
      ],
      faq: [
        {
          q: 'Is La Recova the municipal market of La Serena?',
          a: 'The sources present it as a city market. This guide neither confirms nor denies current ownership or management, because they are not documented in the sources cited.'
        },
        {
          q: 'What does the 2015 municipal decree say?',
          a: 'It describes the building reopening in 1981, after reconstruction linked to the 1975 earthquake, and mentions 143 stalls of different kinds.'
        },
        {
          q: 'Do the 143 stalls still exist?',
          a: 'That cannot be stated. The decree is a historical description, not a current census of shops.'
        },
        {
          q: 'Where can I confirm management data?',
          a: 'On the Municipalidad de La Serena transparency portal.'
        }
      ],
      sources: [SRC_EN.decreto, SRC_EN.turismoLaSerena, SRC_EN.chileTravel]
    }
  },
  {
    slug: 'tradiciones-comerciales',
    enSlug: 'trading-traditions',
    group: 'D',
    priority: 'P2',
    keyword: 'historia comercio la serena',
    keywordEn: 'la serena trading history',
    related: ['historia', 'mercado-municipal', 'que-comprar'],
    es: {
      title: 'Historia comercio La Serena: artesanía | La Recova La Serena',
      description:
        'El comercio y la artesanía de La Recova como tradición viva en La Serena: qué muestran las fuentes y qué no debe inventarse sobre orígenes o fundadores.',
      h1: 'Comercio y artesanía en La Recova',
      intro:
        'La Recova se presenta como un lugar de comercio y artesanía dentro del centro histórico de La Serena. Esta página trata esa actividad como una tradición viva, sin inventar leyendas, fundadores ni fechas. Solo se recoge lo que indican las fuentes citadas.',
      sections: [
        {
          heading: 'Una tradición comercial viva',
          paragraphs: [
            'Las fuentes regionales de turismo presentan La Recova como un mercado de artesanía, fruta y restaurantes para visitantes. La actividad comercial forma parte de su uso actual.'
          ],
          bullets: [
            'Artesanía local.',
            'Fruta y productos regionales.',
            'Restaurantes para visitantes.',
            'Papaya en almíbar como producto citado.'
          ],
          note: 'Descripción de conjunto según fuentes de turismo; no es un listado de locales.'
        },
        {
          heading: 'Artesanía y oficio',
          paragraphs: [
            'La artesanía aparece como parte central de la oferta del mercado. Se trata de piezas y productos que se venden al visitante, no de un dato histórico cerrado.'
          ],
          note: 'No se atribuyen orígenes, escuelas ni autores de la artesanía, porque no están documentados aquí.'
        },
        {
          heading: 'Lo que no se debe inventar',
          paragraphs: [
            'No hay en las fuentes citadas leyendas, fundadores ni fechas del comercio local. Cualquier relato de ese tipo debe comprobarse en fuentes municipales o de patrimonio.'
          ],
          bullets: [
            'Sin leyendas ni fundadores inventados.',
            'Sin fechas de origen no documentadas.',
            'Sin listas de locales ni precios actuales.'
          ],
          note: 'Regla editorial de esta guía: lo no verificado se declara como no verificado.'
        },
        {
          heading: 'El comercio en el centro histórico',
          paragraphs: [
            'La Recova se sitúa en el centro histórico, en el sector de Cienfuegos con Cantournet, y forma parte de la vida comercial de esa zona.'
          ],
          note: 'Sin afirmaciones sobre propiedad o gestión no documentadas.'
        }
      ],
      faq: [
        {
          q: '¿Qué artesanía se vende en La Recova?',
          a: 'La Recova se presenta como mercado de artesanía local. Esta guía no detalla orígenes ni autores, porque no están documentados en las fuentes citadas.'
        },
        {
          q: '¿Quién fundó el comercio en La Recova?',
          a: 'No está documentado en las fuentes consultadas. Esta guía no inventa fundadores, leyendas ni fechas.'
        },
        {
          q: '¿Sigue siendo una tradición viva?',
          a: 'Sí. Se describe como un mercado activo de artesanía, fruta y gastronomía para visitantes, según las fuentes regionales de turismo.'
        },
        {
          q: '¿Hay productos típicos?',
          a: 'Entre los productos característicos citados por el turismo regional está la papaya en almíbar.'
        }
      ],
      sources: [SRC.turismoLaSerena, SRC.sercotec, SRC.sernaturPatrimonio]
    },
    en: {
      title: 'La Serena trading history: crafts today | La Recova La Serena',
      description:
        'Trade and crafts at La Recova as a living tradition in La Serena: what the sources show and what should not be invented about origins or founders.',
      h1: 'Trade and crafts at La Recova',
      intro:
        'La Recova is presented as a place of trade and crafts within the historic centre of La Serena. This page treats that activity as a living tradition, without inventing legends, founders or dates. Only what the cited sources state is included.',
      sections: [
        {
          heading: 'A living trading tradition',
          paragraphs: [
            'Regional tourism sources present La Recova as a market of crafts, fruit and restaurants for visitors. Trade is part of its current use.'
          ],
          bullets: [
            'Local crafts.',
            'Fruit and regional products.',
            'Restaurants for visitors.',
            'Papayas in syrup cited as a product.'
          ],
          note: 'A general description from tourism sources; not a list of shops.'
        },
        {
          heading: 'Crafts and workmanship',
          paragraphs: [
            'Crafts appear as a central part of the market offer. These are pieces and products sold to visitors, not a closed historical record.'
          ],
          note: 'No origins, schools or authors of the crafts are attributed, because they are not documented here.'
        },
        {
          heading: 'What not to invent',
          paragraphs: [
            'The cited sources contain no legends, founders or dates for local trade. Any such story should be verified in municipal or heritage sources.'
          ],
          bullets: [
            'No invented legends or founders.',
            'No undocumented origin dates.',
            'No lists of shops or current prices.'
          ],
          note: 'Editorial rule of this guide: anything unverified is stated as unverified.'
        },
        {
          heading: 'Trade in the historic centre',
          paragraphs: [
            'La Recova stands in the historic centre, in the Cienfuegos and Cantournet area, and is part of the commercial life of that zone.'
          ],
          note: 'No claims about undocumented ownership or management.'
        }
      ],
      faq: [
        {
          q: 'What crafts are sold at La Recova?',
          a: 'La Recova is presented as a market of local crafts. This guide does not detail origins or authors, because they are not documented in the sources cited.'
        },
        {
          q: 'Who founded trade at La Recova?',
          a: 'It is not documented in the sources consulted. This guide does not invent founders, legends or dates.'
        },
        {
          q: 'Is it still a living tradition?',
          a: 'Yes. It is described as an active market of crafts, fruit and food for visitors, according to regional tourism sources.'
        },
        {
          q: 'Are there typical products?',
          a: 'Among the characteristic products cited by regional tourism is papayas in syrup.'
        }
      ],
      sources: [SRC_EN.turismoLaSerena, SRC_EN.sercotec, SRC_EN.sernaturPatrimonio]
    }
  },
  {
    slug: 'fotografias',
    enSlug: 'photographs',
    group: 'D',
    priority: 'P0',
    keyword: 'la recova fotos',
    keywordEn: 'la recova photos',
    related: ['historia', 'centro-historico', 'ruta-fotografica'],
    es: {
      title: 'La Recova fotos: histórico e imágenes | La Recova La Serena',
      description:
        'Fotografías históricas de La Recova con autor, fecha, fuente y licencia: imágenes de 2013 y 2025 que documentan escenas pasadas, no precios ni locales actuales.',
      h1: 'Fotografías históricas de La Recova',
      intro:
        'Esta página reúne tres fotografías de La Recova con su autor, fecha, fuente y licencia. Son imágenes de 2013 y 2025 que documentan escenas de esos momentos; no demuestran precios, locales ni actividades actuales. Citar al autor no reemplaza obtener la licencia.',
      sections: [
        {
          heading: 'Fotografías disponibles',
          paragraphs: [
            'Hay tres imágenes de La Recova disponibles en Wikimedia Commons. Cada una tiene autor, fecha, fuente y licencia propios.'
          ],
          bullets: [
            'Explanada de ingreso a La Recova — Nicolescribe, 7 de enero de 2025, CC BY-SA 4.0.',
            'Tienda de productos artesanales en La Recova — Nicolescribe, 7 de enero de 2025, CC BY-SA 4.0.',
            'Wiki Tour - Recova (exterior) — Nereidas, 24 de febrero de 2013, CC BY-SA 3.0.'
          ],
          note: 'Citar al autor no reemplaza obtener la licencia; revisa la licencia y su enlace antes de reutilizar.'
        },
        {
          heading: 'Qué muestran y qué no prueban',
          paragraphs: [
            'Las imágenes documentan la explanada de ingreso, un puesto de productos artesanales y el exterior del edificio en las fechas indicadas.',
            'No prueban precios, locales concretos ni actividades actuales. Cualquier dato de hoy debe confirmarse por separado.'
          ],
          bullets: [
            'Muestran escenas de 2013 y 2025.',
            'No prueban precios ni oferta actual.',
            'No identifican locales concretos.'
          ],
          note: 'Uso educativo; verifica siempre la licencia y la fecha de cada imagen.'
        },
        {
          heading: 'Cómo citar cada imagen',
          paragraphs: [
            'Al reutilizar una imagen, indica el autor, la fecha, el nombre del archivo, la fuente y la licencia con su enlace.'
          ],
          note: 'La licencia de cada imagen manda sobre cualquier uso que hagas de ella.'
        },
        {
          heading: 'Imágenes y datos de terceros',
          paragraphs: [
            'La valoración pública del mercado es un dato de terceros: 4,1 sobre 5 con 22.508 reseñas en Google Maps (4 de noviembre de 2026). No es la opinión de este sitio.'
          ],
          note: 'Valoración de terceros mostrada solo como referencia externa.'
        }
      ],
      faq: [
        {
          q: '¿De cuándo son las fotos de La Recova?',
          a: 'Hay tres imágenes: dos de Nicolescribe del 7 de enero de 2025 y una de Nereidas del 24 de febrero de 2013.'
        },
        {
          q: '¿Puedo reutilizar las fotos?',
          a: 'Depende de la licencia de cada imagen: CC BY-SA 4.0 en dos casos y CC BY-SA 3.0 en el otro. Citar al autor no reemplaza obtener la licencia.'
        },
        {
          q: '¿Las fotos prueban los precios actuales?',
          a: 'No. Son imágenes de 2013 y 2025 que documentan escenas de entonces; no prueban precios, locales ni actividades actuales.'
        },
        {
          q: '¿Cuál es la valoración del mercado?',
          a: 'Según Google Maps, 4,1 sobre 5 con 22.508 reseñas (4 de noviembre de 2026). Es una valoración de terceros, no de este sitio.'
        }
      ],
      sources: [
        {
          label: 'Wikimedia Commons — Explanada de ingreso a La Recova',
          url: 'https://commons.wikimedia.org/wiki/File:Explanada_de_ingreso_a_La_Recova.jpg'
        },
        {
          label: 'Wikimedia Commons — Tienda de productos artesanales en La Recova',
          url: 'https://commons.wikimedia.org/wiki/File:Tienda_de_productos_artesanales_en_La_Recova.jpg'
        },
        {
          label: 'Wikimedia Commons — Wiki Tour - Recova',
          url: 'https://commons.wikimedia.org/wiki/File:Wiki_Tour_-_Recova.JPG'
        },
        {
          label: 'Turismo La Serena — La Recova',
          url: 'https://turismolaserena.cl/la-recova'
        }
      ]
    },
    en: {
      title: 'La Recova photos: historic images guide | La Recova La Serena',
      description:
        'Historic La Recova photographs with author, date, source and licence: images from 2013 and 2025 that document earlier scenes and do not prove current prices or shops.',
      h1: 'Historic photographs of La Recova',
      intro:
        'This page lists three photographs of La Recova with their author, date, source and licence. They are 2013 and 2025 images that document scenes from those moments; they do not prove current prices, shops or activities. Crediting the author does not replace obtaining the licence.',
      sections: [
        {
          heading: 'Available photographs',
          paragraphs: [
            'Three images of La Recova are available on Wikimedia Commons. Each has its own author, date, source and licence.'
          ],
          bullets: [
            'Explanada de ingreso a La Recova — Nicolescribe, 7 January 2025, CC BY-SA 4.0.',
            'Tienda de productos artesanales en La Recova — Nicolescribe, 7 January 2025, CC BY-SA 4.0.',
            'Wiki Tour - Recova (exterior) — Nereidas, 24 February 2013, CC BY-SA 3.0.'
          ],
          note: 'Crediting the author does not replace obtaining the licence; check the licence and its link before reuse.'
        },
        {
          heading: 'What they show and what they do not prove',
          paragraphs: [
            'The images document the entrance esplanade, a craft product stall and the exterior of the building on the dates given.',
            'They do not prove prices, specific shops or current activities. Any today figure must be confirmed separately.'
          ],
          bullets: [
            'They show scenes from 2013 and 2025.',
            'They do not prove current prices or offer.',
            'They do not identify specific shops.'
          ],
          note: 'Educational use; always verify the licence and date of each image.'
        },
        {
          heading: 'How to credit each image',
          paragraphs: [
            'When reusing an image, state the author, the date, the file name, the source and the licence with its link.'
          ],
          note: 'The licence of each image governs any use you make of it.'
        },
        {
          heading: 'Images and third-party data',
          paragraphs: [
            'The public rating of the market is third-party data: 4.1 out of 5 with 22,508 reviews on Google Maps (4 November 2026). It is not the opinion of this site.'
          ],
          note: 'A third-party rating shown only as external reference.'
        }
      ],
      faq: [
        {
          q: 'When are the La Recova photos from?',
          a: 'There are three images: two by Nicolescribe dated 7 January 2025 and one by Nereidas dated 24 February 2013.'
        },
        {
          q: 'Can I reuse the photos?',
          a: 'It depends on the licence of each image: CC BY-SA 4.0 in two cases and CC BY-SA 3.0 in the other. Crediting the author does not replace obtaining the licence.'
        },
        {
          q: 'Do the photos prove current prices?',
          a: 'No. They are 2013 and 2025 images that document scenes from then; they do not prove prices, shops or current activities.'
        },
        {
          q: 'What is the market rating?',
          a: 'According to Google Maps, 4.1 out of 5 with 22,508 reviews (4 November 2026). It is a third-party rating, not the opinion of this site.'
        }
      ],
      sources: [
        {
          label: 'Wikimedia Commons — Explanada de ingreso a La Recova',
          url: 'https://commons.wikimedia.org/wiki/File:Explanada_de_ingreso_a_La_Recova.jpg'
        },
        {
          label: 'Wikimedia Commons — Tienda de productos artesanales en La Recova',
          url: 'https://commons.wikimedia.org/wiki/File:Tienda_de_productos_artesanales_en_La_Recova.jpg'
        },
        {
          label: 'Wikimedia Commons — Wiki Tour - Recova',
          url: 'https://commons.wikimedia.org/wiki/File:Wiki_Tour_-_Recova.JPG'
        },
        {
          label: 'Turismo La Serena — La Recova',
          url: 'https://turismolaserena.cl/la-recova'
        }
      ]
    }
  }
];
