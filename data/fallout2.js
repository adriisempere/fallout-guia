/*
  Fallout 2. Todo el contenido de la web sale de este archivo.
  Para añadir los pasos de una misión, escribe dentro de su "como": ["paso 1", "paso 2"].
  No cambies los "id": son los que recuerdan qué tienes marcado.
*/
window.GUIA = window.GUIA || {};

window.GUIA.f2 = {
  nombre: "Fallout 2",
  inicio: "2241-07-25",
  maximoRegla: 120,
  duracion: { historia: 31, todo: 80 },
  plazos: [
    {
      id: "p-arroyo",
      dia: 90,
      texto: "Arroyo: haz antes las misiones del perro de Nagor, el pedernal y las plantas"
    }
  ],
  avisos: [
    "Arroyo, 90 días: pasado ese plazo ya no puedes hacer las misiones del perro de Nagor, el pedernal ni las plantas. El día 91 pierdes también la cantimplora y el dinero de la Anciana.",
    "Recibe el entrenamiento de Cameron antes de hablar con Hakunin (hay un bug).",
    "Salir del Refugio 13 tras encontrarlo, o de San Francisco con el petrolero listo, salta al último sueño de Hakunin (la aldea se muere). Cierra antes lo de Arroyo.",
    "Sin retorno: al zarpar el petrolero no vuelves al continente hasta acabar el juego.",
    "Límite total: 13 años.",
    "Si en tu versión no hay niños, te faltan misiones (se arregla con el \"children patch\")."
  ],
  consejos: [],
  enObras: "De momento Fallout 2 tiene la lista y los avisos. Los pasos de cada misión se irán añadiendo al jugarlo.",
  zonas: [
    {
      id: "f2-templo-de-las-pruebas",
      nombre: "Templo de las Pruebas",
      intro: "",
      misiones: [
        { id: "f2-templo-de-las-pruebas-superar-el-templo-no-se-puede-volver-coge-todo", t: "Superar el templo (no se puede volver: coge todo)", como: [] }
      ],
      extras: []
    },
    {
      id: "f2-arroyo",
      nombre: "Arroyo",
      intro: "",
      misiones: [
        { id: "f2-arroyo-rescatar-a-smoke-el-perro-de-nagor", t: "Rescatar a Smoke, el perro de Nagor", plazo: "Antes del día 90", como: [] },
        { id: "f2-arroyo-conseguir-pedernal-para-que-mynoc-afile-tu-lanza", t: "Conseguir pedernal para que Mynoc afile tu lanza", plazo: "Antes del día 90", como: [] },
        { id: "f2-arroyo-matar-las-plantas-del-jardin-de-hakunin", t: "Matar las plantas del jardín de Hakunin", plazo: "Antes del día 90", como: [] },
        { id: "f2-arroyo-encontrar-a-vic-el-comerciante", t: "Encontrar a Vic, el comerciante", como: [] },
        { id: "f2-arroyo-conseguir-el-geck", t: "Conseguir el GECK", como: [] }
      ],
      extras: []
    },
    {
      id: "f2-klamath",
      nombre: "Klamath",
      intro: "",
      misiones: [
        { id: "f2-klamath-reabastecer-el-alambique", t: "Reabastecer el alambique", como: [] },
        { id: "f2-klamath-rescatar-a-smiley-el-trampero", t: "Rescatar a Smiley el trampero", como: [] },
        { id: "f2-klamath-rescatar-a-torr", t: "Rescatar a Torr", como: [] },
        { id: "f2-klamath-matar-al-dios-rata", t: "Matar al dios rata", como: [] },
        { id: "f2-klamath-vigilar-los-brahmanes", t: "Vigilar los brahmanes", bando: "Choca con otra", como: [] },
        { id: "f2-klamath-robar-los-brahmanes", t: "Robar los brahmanes", bando: "Choca con otra", como: [] }
      ],
      extras: []
    },
    {
      id: "f2-cuevas-toxicas",
      nombre: "Cuevas tóxicas",
      intro: "",
      misiones: [],
      extras: [
        { id: "f2-cuevas-toxicas-explorar", t: "Explorar", como: [] }
      ]
    },
    {
      id: "f2-la-guarida-the-den",
      nombre: "La Guarida (The Den)",
      intro: "",
      misiones: [
        { id: "f2-la-guarida-the-den-cobrar-el-dinero-de-fred", t: "Cobrar el dinero de Fred", como: [] },
        { id: "f2-la-guarida-the-den-recuperar-el-libro-de-derek", t: "Recuperar el libro de Derek", como: [] },
        { id: "f2-la-guarida-the-den-averiguar-que-se-guarda-en-la-iglesia-lara", t: "Averiguar qué se guarda en la iglesia (Lara)", como: [] },
        { id: "f2-la-guarida-the-den-conseguir-permiso-de-metzger-para-la-guerra-de-bandas", t: "Conseguir permiso de Metzger para la guerra de bandas", como: [] },
        { id: "f2-la-guarida-the-den-encontrar-el-punto-debil-de-la-banda-de-tyler", t: "Encontrar el punto débil de la banda de Tyler", como: [] },
        { id: "f2-la-guarida-the-den-ayudar-a-lara-a-atacar-a-tyler", t: "Ayudar a Lara a atacar a Tyler", como: [] },
        { id: "f2-la-guarida-the-den-llevar-la-comida-de-mom-a-smitty", t: "Llevar la comida de Mom a Smitty", como: [] },
        { id: "f2-la-guarida-the-den-liberar-a-vic-de-su-deuda-su-radio-y-pagar-a-metzger", t: "Liberar a Vic de su deuda (su radio y pagar a Metzger)", como: [] },
        { id: "f2-la-guarida-the-den-sabotear-el-alambique-de-becky", t: "Sabotear el alambique de Becky", como: [] },
        { id: "f2-la-guarida-the-den-conseguir-la-pieza-del-coche-para-smitty", t: "Conseguir la pieza del coche para Smitty", como: [] },
        { id: "f2-la-guarida-the-den-devolver-el-medallon-de-anna", t: "Devolver el medallón de Anna", como: [] }
      ],
      extras: []
    },
    {
      id: "f2-modoc",
      nombre: "Modoc",
      intro: "",
      misiones: [
        { id: "f2-modoc-limpiar-la-plaga-del-huerto-de-farrel", t: "Limpiar la plaga del huerto de Farrel", como: [] },
        { id: "f2-modoc-devolver-el-reloj-de-oro-a-cornelius", t: "Devolver el reloj de oro a Cornelius", bando: "Choca con otra", como: [] },
        { id: "f2-modoc-entregar-el-reloj-de-cornelius-a-farrel", t: "Entregar el reloj de Cornelius a Farrel", bando: "Choca con otra", como: [] },
        { id: "f2-modoc-encontrar-a-jonny-el-hijo-de-balthas", t: "Encontrar a Jonny, el hijo de Balthas", como: [] },
        { id: "f2-modoc-sacar-a-jonny-de-las-cuevas-de-los-slags", t: "Sacar a Jonny de las cuevas de los Slags", como: [] },
        { id: "f2-modoc-investigar-la-granja-al-noreste-de-modoc", t: "Investigar la granja al noreste de Modoc", como: [] },
        { id: "f2-modoc-llevar-el-mensaje-de-los-slags-a-jo", t: "Llevar el mensaje de los Slags a Jo", como: [] },
        { id: "f2-modoc-averiguar-que-paso-en-la-granja-fantasma-y-que-fue-de-karl", t: "Averiguar qué pasó en la Granja Fantasma y qué fue de Karl", como: [] }
      ],
      extras: []
    },
    {
      id: "f2-granja-fantasma",
      nombre: "Granja Fantasma",
      intro: "",
      misiones: [],
      extras: [
        { id: "f2-granja-fantasma-explorar-la-reputacion-aqui-no-pasa-de-neutral", t: "Explorar (la reputación aquí no pasa de neutral)", como: [] }
      ]
    },
    {
      id: "f2-ciudad-refugio-vault-city",
      nombre: "Ciudad Refugio (Vault City)",
      intro: "",
      misiones: [
        { id: "f2-ciudad-refugio-vault-city-llevar-el-maletin-de-moore-a-mr-bishop-en-new-reno", t: "Llevar el maletín de Moore a Mr. Bishop en New Reno", como: [] },
        { id: "f2-ciudad-refugio-vault-city-conseguir-un-arado-para-mr-smith", t: "Conseguir un arado para Mr. Smith", como: [] },
        { id: "f2-ciudad-refugio-vault-city-llevar-una-muestra-de-jet-al-dr-troy", t: "Llevar una muestra de Jet al Dr. Troy", como: [] },
        { id: "f2-ciudad-refugio-vault-city-resolver-el-problema-de-la-central-de-gecko", t: "Resolver el problema de la central de Gecko", como: [] },
        { id: "f2-ciudad-refugio-vault-city-llevar-el-holodisco-de-lynette-a-westin-en-la-ncr", t: "Llevar el holodisco de Lynette a Westin en la NCR", como: [] },
        { id: "f2-ciudad-refugio-vault-city-rescatar-a-joshua-el-marido-de-amanda", t: "Rescatar a Joshua, el marido de Amanda", como: [] },
        { id: "f2-ciudad-refugio-vault-city-llevar-10-cervezas-y-10-botellas-de-licor-a-lydia", t: "Llevar 10 cervezas y 10 botellas de licor a Lydia", como: [] },
        { id: "f2-ciudad-refugio-vault-city-llevar-alicates-y-llave-inglesa-a-valerie", t: "Llevar alicates y llave inglesa a Valerie", como: [] },
        { id: "f2-ciudad-refugio-vault-city-entrar-en-la-ncr-y-volver-con-stark", t: "Entrar en la NCR y volver con Stark", como: [] }
      ],
      extras: [
        { id: "f2-ciudad-refugio-vault-city-explorar-los-ocho-sectores-alrededor-de-gecko-stark", t: "Explorar los ocho sectores alrededor de Gecko (Stark)", como: [] }
      ]
    },
    {
      id: "f2-gecko",
      nombre: "Gecko",
      intro: "",
      misiones: [
        { id: "f2-gecko-optimizar-la-central", t: "Optimizar la central", como: [] },
        { id: "f2-gecko-kit-de-superreparacion-para-skeeter", t: "Kit de superreparación para Skeeter", como: [] },
        { id: "f2-gecko-transformador-de-plasma-de-3-fases-para-skeeter", t: "Transformador de plasma de 3 fases para Skeeter", como: [] },
        { id: "f2-gecko-encontrar-a-woody-para-percy-prueba-en-la-guarida", t: "Encontrar a Woody para Percy (prueba en la Guarida)", como: [] }
      ],
      extras: []
    },
    {
      id: "f2-saqueadores-raiders",
      nombre: "Saqueadores (Raiders)",
      intro: "",
      misiones: [
        { id: "f2-saqueadores-raiders-romper-su-fuerza-deja-4-o-menos-vivos", t: "Romper su fuerza (deja 4 o menos vivos)", como: [] }
      ],
      extras: []
    },
    {
      id: "f2-broken-hills",
      nombre: "Broken Hills",
      intro: "",
      misiones: [
        { id: "f2-broken-hills-arreglar-el-purificador-de-aire-de-la-mina", t: "Arreglar el purificador de aire de la mina", bando: "Choca con otra", como: [] },
        { id: "f2-broken-hills-volar-el-purificador-de-aire-de-la-mina", t: "Volar el purificador de aire de la mina", bando: "Choca con otra", como: [] },
        { id: "f2-broken-hills-encontrar-a-los-desaparecidos-para-marcus", t: "Encontrar a los desaparecidos para Marcus", como: [] },
        { id: "f2-broken-hills-ganar-a-francis-al-pulso", t: "Ganar a Francis al pulso", como: [] },
        { id: "f2-broken-hills-sacar-a-manson-y-franc-de-la-carcel", t: "Sacar a Manson y Franc de la cárcel", como: [] },
        { id: "f2-broken-hills-desviar-mas-electricidad-a-casa-de-eric", t: "Desviar más electricidad a casa de Eric", como: [] }
      ],
      extras: []
    },
    {
      id: "f2-redding",
      nombre: "Redding",
      intro: "",
      misiones: [
        { id: "f2-redding-matar-a-frog-morton", t: "Matar a Frog Morton", como: [] },
        { id: "f2-redding-averiguar-quien-ataco-a-la-prostituta", t: "Averiguar quién atacó a la prostituta", como: [] },
        { id: "f2-redding-encontrar-el-chip-de-la-excavadora", t: "Encontrar el chip de la excavadora", como: [] },
        { id: "f2-redding-parar-la-pelea-del-bar", t: "Parar la pelea del bar", como: [] }
      ],
      extras: []
    },
    {
      id: "f2-new-reno",
      nombre: "New Reno",
      intro: "Las familias: puedes completar sus misiones y no cobrar la última para no convertirte en \"Made Man\". Consigue de Mordino el encargo contra Salvatore antes de entrar en los Salvatore. Si juegas de bueno, deja a los Wright para el final.",
      misiones: [
        { id: "f2-new-reno-encontrar-como-entrar-en-la-base-del-ejercito-sierra", t: "Encontrar cómo entrar en la base del ejército Sierra", como: [] },
        { id: "f2-new-reno-recuperar-tu-coche-robado", t: "Recuperar tu coche robado", como: [] },
        { id: "f2-new-reno-investigar-la-sobredosis-de-richard-wright", t: "Investigar la sobredosis de Richard Wright", como: [] },
        { id: "f2-new-reno-destruir-el-alambique-de-wright-bajo-la-estacion", t: "Destruir el alambique de Wright bajo la estación", como: [] },
        { id: "f2-new-reno-localizar-a-pretty-boy-lloyd-recuperar-el-dinero-y-darle-un-escarmiento", t: "Localizar a Pretty Boy Lloyd, recuperar el dinero y darle un escarmiento", como: [] },
        { id: "f2-new-reno-cobrar-el-tributo-de-1000-a-renesco", t: "Cobrar el tributo de 1000 $ a Renesco", como: [] },
        { id: "f2-new-reno-vigilar-una-transaccion-secreta-en-el-desierto", t: "Vigilar una transacción secreta en el desierto", como: [] },
        { id: "f2-new-reno-cobrar-el-tributo-de-los-hermanos-corsican", t: "Cobrar el tributo de los hermanos Corsican", como: [] },
        { id: "f2-new-reno-encontrar-bloqueadores-de-endorfinas-para-curar-el-jet", t: "Encontrar bloqueadores de endorfinas para curar el Jet", como: [] },
        { id: "f2-new-reno-matar-a-westin-en-la-ncr-sin-que-parezca-un-asesinato", t: "Matar a Westin en la NCR sin que parezca un asesinato", como: [] },
        { id: "f2-new-reno-matar-a-carlson-en-la-ncr", t: "Matar a Carlson en la NCR", como: [] },
        { id: "f2-new-reno-llevar-10-revistas-cat-s-paw-a-miss-kitty", t: "Llevar 10 revistas Cat's Paw a Miss Kitty", como: [] },
        { id: "f2-new-reno-llevar-una-pistola-laser-a-eldridge", t: "Llevar una pistola láser a Eldridge", como: [] },
        { id: "f2-new-reno-llevar-el-paquete-de-big-jesus-a-ramirez-en-los-establos", t: "Llevar el paquete de Big Jesus a Ramírez en los Establos", como: [] },
        { id: "f2-new-reno-asesinar-a-salvatore-para-big-jesus-mordino", t: "Asesinar a Salvatore para Big Jesus Mordino", como: [] }
      ],
      extras: []
    },
    {
      id: "f2-golgotha",
      nombre: "Golgotha",
      intro: "",
      misiones: [],
      extras: [
        { id: "f2-golgotha-explorar", t: "Explorar", como: [] }
      ]
    },
    {
      id: "f2-los-establos",
      nombre: "Los Establos",
      intro: "",
      misiones: [],
      extras: [
        { id: "f2-los-establos-explorar", t: "Explorar", como: [] }
      ]
    },
    {
      id: "f2-base-del-ejercito-sierra",
      nombre: "Base del ejército Sierra",
      intro: "",
      misiones: [],
      extras: [
        { id: "f2-base-del-ejercito-sierra-explorar", t: "Explorar", como: [] }
      ]
    },
    {
      id: "f2-nueva-republica-de-california-ncr",
      nombre: "Nueva República de California (NCR)",
      intro: "",
      misiones: [
        { id: "f2-nueva-republica-de-california-ncr-recuperar-los-papeles-del-dr-henry", t: "Recuperar los papeles del Dr. Henry", como: [] },
        { id: "f2-nueva-republica-de-california-ncr-probar-el-suero-mutageno-en-un-supermutante-broken-hills", t: "Probar el suero mutágeno en un supermutante (Broken Hills)", como: [] },
        { id: "f2-nueva-republica-de-california-ncr-llevar-el-holodisco-de-westin-a-lynette", t: "Llevar el holodisco de Westin a Lynette", como: [] },
        { id: "f2-nueva-republica-de-california-ncr-conseguir-el-mapa-de-los-rangers-para-vortis-el-esclavista", t: "Conseguir el mapa de los Rangers para Vortis, el esclavista", bando: "Choca con otra", como: [] },
        { id: "f2-nueva-republica-de-california-ncr-liberar-a-los-esclavos-del-corral-para-los-rangers", t: "Liberar a los esclavos del corral para los Rangers", bando: "Choca con otra", como: [] },
        { id: "f2-nueva-republica-de-california-ncr-llevar-el-informe-de-campo-del-hubologista-a-ahs-9", t: "Llevar el informe de campo del Hubologista a AHS-9", como: [] },
        { id: "f2-nueva-republica-de-california-ncr-matar-al-hubologista-de-la-ncr-para-merk", t: "Matar al Hubologista de la NCR para Merk", como: [] },
        { id: "f2-nueva-republica-de-california-ncr-parar-los-robos-de-brahmanes", t: "Parar los robos de brahmanes", como: [] },
        { id: "f2-nueva-republica-de-california-ncr-eliminar-a-mr-bishop", t: "Eliminar a Mr. Bishop", como: [] },
        { id: "f2-nueva-republica-de-california-ncr-conseguir-las-piezas-o-el-acceso-al-refugio-15", t: "Conseguir las piezas o el acceso al Refugio 15", como: [] },
        { id: "f2-nueva-republica-de-california-ncr-encargarte-del-agente-jack-para-mira", t: "\"Encargarte\" del agente Jack para Mira", como: [] },
        { id: "f2-nueva-republica-de-california-ncr-completar-el-transporte-de-brahmanes", t: "Completar el transporte de brahmanes", como: [] }
      ],
      extras: []
    },
    {
      id: "f2-refugio-15",
      nombre: "Refugio 15",
      intro: "",
      misiones: [
        { id: "f2-refugio-15-entregar-el-holodisco-espia-a-la-autoridad-de-la-ncr", t: "Entregar el holodisco espía a la autoridad de la NCR", como: [] },
        { id: "f2-refugio-15-matar-a-darion", t: "Matar a Darion", como: [] },
        { id: "f2-refugio-15-rescatar-a-chrissy", t: "Rescatar a Chrissy", como: [] },
        { id: "f2-refugio-15-cerrar-el-trato-con-la-ncr", t: "Cerrar el trato con la NCR", como: [] }
      ],
      extras: []
    },
    {
      id: "f2-refugio-13",
      nombre: "Refugio 13",
      intro: "",
      misiones: [
        { id: "f2-refugio-13-arreglar-el-ordenador", t: "Arreglar el ordenador", como: [] },
        { id: "f2-refugio-13-hablar-con-goris", t: "Hablar con Goris", como: [] }
      ],
      extras: []
    },
    {
      id: "f2-base-militar",
      nombre: "Base militar",
      intro: "",
      misiones: [],
      extras: [
        { id: "f2-base-militar-explorar", t: "Explorar", como: [] }
      ]
    },
    {
      id: "f2-san-francisco",
      nombre: "San Francisco",
      intro: "Solo puedes robar los planos del vertibird a una facción: Shi o Hubologistas.",
      misiones: [
        { id: "f2-san-francisco-robar-los-planos-a-los-hubologistas", t: "Robar los planos a los Hubologistas", bando: "Choca con otra", como: [] },
        { id: "f2-san-francisco-robar-los-planos-a-los-shi", t: "Robar los planos a los Shi", bando: "Choca con otra", como: [] },
        { id: "f2-san-francisco-planos-de-navarro-para-los-hubologistas", t: "Planos de Navarro para los Hubologistas", bando: "Choca con otra", como: [] },
        { id: "f2-san-francisco-planos-de-navarro-para-los-shi", t: "Planos de Navarro para los Shi", bando: "Choca con otra", como: [] },
        { id: "f2-san-francisco-combustible-para-la-nave-de-los-hubologistas", t: "Combustible para la nave de los Hubologistas", como: [] },
        { id: "f2-san-francisco-combustible-para-el-petrolero", t: "Combustible para el petrolero", como: [] },
        { id: "f2-san-francisco-conseguir-la-pieza-navcomp-para-el-ordenador-de-navegacion", t: "Conseguir la pieza NavComp para el ordenador de navegación", como: [] },
        { id: "f2-san-francisco-usar-un-fob-para-acceder-al-ordenador-de-navegacion", t: "Usar un FOB para acceder al ordenador de navegación", como: [] },
        { id: "f2-san-francisco-matar-al-emperador-shi", t: "Matar al emperador Shi", como: [] },
        { id: "f2-san-francisco-matar-a-ahs-9", t: "Matar a AHS-9", como: [] },
        { id: "f2-san-francisco-matar-a-badger", t: "Matar a Badger", como: [] },
        { id: "f2-san-francisco-encontrar-a-la-novia-de-badger-en-la-bodega", t: "Encontrar a la novia de Badger en la bodega", como: [] },
        { id: "f2-san-francisco-vencer-a-lo-pan-sin-armas-para-el-dragon", t: "Vencer a Lo Pan sin armas (para el Dragón)", bando: "Choca con otra", como: [] },
        { id: "f2-san-francisco-vencer-al-dragon-sin-armas-para-lo-pan", t: "Vencer al Dragón sin armas (para Lo Pan)", bando: "Choca con otra", como: [] },
        { id: "f2-san-francisco-conseguir-el-bazo-de-chip", t: "Conseguir el bazo de Chip", como: [] },
        { id: "f2-san-francisco-armadura-reforzada-de-crockett", t: "Armadura reforzada de Crockett", como: [] },
        { id: "f2-san-francisco-planos-del-vertibird-para-la-hermandad", t: "Planos del vertibird para la Hermandad", como: [] }
      ],
      extras: []
    },
    {
      id: "f2-navarro",
      nombre: "Navarro",
      intro: "",
      misiones: [
        { id: "f2-navarro-encargarte-del-sanguinario-deathclaw", t: "Encargarte del sanguinario (deathclaw)", como: [] },
        { id: "f2-navarro-arreglar-a-k-9", t: "Arreglar a K-9", como: [] },
        { id: "f2-navarro-conseguir-el-fob-del-comandante", t: "Conseguir el FOB del comandante", como: [] }
      ],
      extras: []
    },
    {
      id: "f2-el-enclave",
      nombre: "El Enclave",
      intro: "",
      misiones: [],
      extras: [
        { id: "f2-el-enclave-completar", t: "Completar la zona final", como: [] }
      ]
    },
    {
      id: "f2-companeros-y-acompanantes",
      nombre: "Compañeros y acompañantes",
      intro: "",
      misiones: [],
      extras: [
        { id: "f2-companeros-y-acompanantes-sulik", t: "Sulik", como: [] },
        { id: "f2-companeros-y-acompanantes-vic", t: "Vic", como: [] },
        { id: "f2-companeros-y-acompanantes-cassidy", t: "Cassidy", como: [] },
        { id: "f2-companeros-y-acompanantes-marcus", t: "Marcus", como: [] },
        { id: "f2-companeros-y-acompanantes-lenny", t: "Lenny", como: [] },
        { id: "f2-companeros-y-acompanantes-myron", t: "Myron", como: [] },
        { id: "f2-companeros-y-acompanantes-goris", t: "Goris", como: [] },
        { id: "f2-companeros-y-acompanantes-k-9", t: "K-9", como: [] },
        { id: "f2-companeros-y-acompanantes-brain-bot", t: "Brain Bot", como: [] },
        { id: "f2-companeros-y-acompanantes-perro-robot", t: "Perro robot", como: [] },
        { id: "f2-companeros-y-acompanantes-dogmeat", t: "Dogmeat", como: [] },
        { id: "f2-companeros-y-acompanantes-laddie", t: "Laddie", como: [] },
        { id: "f2-companeros-y-acompanantes-miria-o-davin", t: "Miria o Davin", bando: "Choca con otra", como: [] }
      ]
    },
    {
      id: "f2-coche",
      nombre: "Coche",
      intro: "",
      misiones: [],
      extras: [
        { id: "f2-coche-conseguir-el-highwayman-smitty-la-guarida", t: "Conseguir el Highwayman (Smitty, la Guarida)", como: [] },
        { id: "f2-coche-mejorarlo", t: "Mejorarlo", como: [] }
      ]
    },
    {
      id: "f2-encuentros-especiales",
      nombre: "Encuentros especiales",
      intro: "",
      misiones: [],
      extras: [
        { id: "f2-encuentros-especiales-portal-guardian", t: "Portal guardián", como: [] },
        { id: "f2-encuentros-especiales-el-guardian-del-puente", t: "El guardián del puente", como: [] },
        { id: "f2-encuentros-especiales-cabeza-de-piedra-gigante", t: "Cabeza de piedra gigante", como: [] },
        { id: "f2-encuentros-especiales-el-hombre-de-hojalata", t: "El hombre de hojalata", como: [] },
        { id: "f2-encuentros-especiales-cafe-de-los-suenos-rotos", t: "Café de los Sueños Rotos", como: [] },
        { id: "f2-encuentros-especiales-aldeanos-cazando-a-un-spammer", t: "Aldeanos cazando a un spammer", como: [] },
        { id: "f2-encuentros-especiales-lanzadera-estrellada", t: "Lanzadera estrellada", como: [] },
        { id: "f2-encuentros-especiales-caballeros-del-rey-arturo", t: "Caballeros del rey Arturo", como: [] },
        { id: "f2-encuentros-especiales-restos-de-una-ballena", t: "Restos de una ballena", como: [] },
        { id: "f2-encuentros-especiales-perro-superviviente-solitario", t: "Perro superviviente solitario", como: [] },
        { id: "f2-encuentros-especiales-vertido-toxico", t: "Vertido tóxico", como: [] },
        { id: "f2-encuentros-especiales-rebano-de-brahmanes", t: "Rebaño de brahmanes", como: [] }
      ]
    }
  ],
  finales: []
};
