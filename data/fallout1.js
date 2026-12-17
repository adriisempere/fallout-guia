/*
  Fallout 1. Todo el contenido de la web sale de este archivo.
  Para añadir tus notas, edita los textos de "como" o de "nota".
  No cambies los "id": son los que recuerdan qué tienes marcado.
*/
window.GUIA = window.GUIA || {};

window.GUIA.f1 = {
  nombre: "Fallout",
  inicio: "2161-12-05",
  maximoRegla: 260,
  duracion: { historia: 16, todo: 32 },
  plazos: [
    { id: "p-boneyard", dia: 90,  texto: "Boneyard: entra antes en el mapa de los Blades o los Seguidores mueren" },
    { id: "p-rebeldes", resuelve: "v13-rebeldes", dia: 100, texto: "Refugio 13: calma a los rebeldes antes o desaparecen" },
    { id: "p-necro", dia: 110, texto: "Necrópolis: entra antes o la arrasan los mutantes" },
    { id: "p-eje", dia: 140, texto: "El Eje: entra antes o sufre la invasión" },
    { id: "p-chip", resuelve: "v13-chip", amplia: "hub-agua", dia: 150, texto: "Refugio 13: entrega el chip de agua o se acaba la partida" },
    { id: "p-shady", dia: 230, texto: "Shady Sands: entra antes o la arrasan los mutantes" }
  ],

  avisos: [
    "Tienes 150 días del juego para el chip de agua. En el Eje puedes pagar a los mercaderes de agua y ganar 100 días.",
    "Cierra las misiones del Refugio 13 (rebeldes y ladrón de agua) antes de entregar el chip.",
    "Guarda en ranuras distintas. Muchas conversaciones solo se pueden hacer una vez y algunas tiradas son al azar."
  ],

  consejos: [
    "Guarda el arma antes de hablar con la gente.",
    "De noche mucha gente duerme o no quiere hablar.",
    "Con Inteligencia 7 tienes disponibles casi todos los diálogos importantes. Los Mentats ayudan si te quedas corto.",
    "Los objetos que dejas en el suelo no desaparecen.",
    "Al hacer trueque no cuenta el peso."
  ],

  zonas: [
    {
      id: "v13",
      nombre: "Refugio 13",
      intro: "Antes de salir, coge el cuchillo y la munición del cadáver de la entrada. La puerta del refugio vuelve a abrirse a partir de medianoche (descansa o viaja hasta entonces).",
      misiones: [
        {
          id: "v13-rebeldes", t: "Calma a la facción rebelde", en: "Calm rebel faction", plazo: "Antes del día 100",
          como: [
            "Ve a ver a Theresa, en el nivel 2. El juego dice que a las 17:00, pero vale a cualquier hora.",
            "Guarda antes: solo tienes un intento. Necesitas Inteligencia 6 y algo de Conversación.",
            "Matarla también cierra el asunto, pero no da experiencia."
          ],
          premio: "750 XP"
        },
        {
          id: "v13-chip", t: "Encuentra el chip de agua", en: "Find the water chip", plazo: "150 días (250 si pagas en el Eje)",
          como: [
            "El chip está en Necrópolis, bajo la potabilizadora. Mira los pasos en esa zona.",
            "Antes de entregarlo, termina los rebeldes y el ladrón de agua: después ya no podrás.",
            "Al entregarlo se abren las dos misiones finales."
          ],
          premio: "7500 XP"
        },
        {
          id: "v13-ladron", t: "Encuentra al ladrón de agua", en: "Find the water thief",
          como: [
            "Cuando hayan pasado 30 días o más, habla con Lyle o Cindy (nivel 2) o con el guardia del agua (nivel 3) y ofrécete a ayudar.",
            "Ve al nivel 3 y descansa hasta medianoche. El sospechoso sale del ascensor.",
            "Deja que coja el agua y después abórdalo y regístralo."
          ],
          premio: "1000 XP (500 si falla la tirada de Carisma y acabáis peleando)"
        },
        {
          id: "v13-amo", t: "Destruye al líder mutante", en: "Destroy the leader of the mutants",
          como: ["Se hace en la Catedral, bajo el suelo. Mira esa zona."]
        },
        {
          id: "v13-origen", t: "Destruye el origen de los mutantes", en: "Destroy the source of the mutants",
          como: ["Se hace en la Base militar. Mira esa zona."]
        }
      ],
      extras: [
        {
          id: "v13-ordenadores", t: "Usa los ordenadores del nivel 3",
          como: ["Cada uno da experiencia con la habilidad Ciencia."],
          premio: "350 XP cada uno"
        },
        {
          id: "v13-supervisor", t: "Pide equipo extra",
          como: [
            "Tras hablar unas cuantas veces con el Supervisor, te da 48 balas de 10 mm JHP y 2 estimulantes.",
            "En la armería, con Inteligencia 6 y Conversación, el guardia te deja coger cosas."
          ]
        }
      ]
    },

    {
      id: "shady",
      nombre: "Shady Sands",
      intro: "Primer pueblo. Coge las cuerdas (hay dos gratis) antes de ir al Refugio 15.",
      misiones: [
        {
          id: "ss-radscorpiones", t: "Acaba con los radscorpiones", en: "Stop the radscorpions",
          como: [
            "Habla con Seth para que te lleve a las cuevas.",
            "Mata a los 9 y recoge las colas, los cargadores de 10 mm y el estimulante.",
            "Después puedes volar con dinamita la pared débil junto a la entrada: matarlos antes da más experiencia. No te quedes dentro."
          ],
          premio: "500 XP"
        },
        {
          id: "ss-tandi", t: "Rescata a Tandi", en: "Rescue Tandi from the Raiders",
          como: [
            "Se la llevan si pasas dos días fuera después de resolver lo de los escorpiones y Garl sigue vivo. Aradesh te da una lanza.",
            "Antes de irte, habla con Razlo: te da estimulantes, fruta y antídoto si le llevaste una cola.",
            "En el campamento de los Saqueadores puedes: convencer a Garl hablando, comprarla (400 a 1100 chapas), retarle a un duelo sin armas, o liberarla con sigilo o a tiros.",
            "Si sales del trueque sin comprarla, os atacan. En el duelo, si caes inconsciente te mata."
          ],
          premio: "Hasta 500 XP (resta 50 por saqueador muerto), más 400 XP y 500 chapas al devolverla"
        }
      ],
      extras: [
        {
          id: "ss-katrina", t: "Agota el diálogo de Katrina en la puerta",
          como: ["Hazlo todo en la misma conversación. Sus pistas sobre las dos misiones están cambiadas entre sí."],
          premio: "250 XP"
        },
        {
          id: "ss-antidoto", t: "Consigue el antídoto y cura a Jarvis",
          como: [
            "Lleva una cola de escorpión a Razlo (casa del suroeste) y te hace un antídoto.",
            "Úsalo sobre Jarvis, en la habitación del fondo.",
            "La estantería de Razlo tiene objetos. Avisa dos veces antes de enfadarse, así que guarda."
          ],
          premio: "250 XP por la cola y 400 XP por curar"
        },
        {
          id: "ss-ian", t: "Recluta a Ian",
          como: [
            "Está en la casa del noreste. Pide 100 chapas.",
            "Gratis si le ofreces parte del botín (Inteligencia 6 y Conversación), o con Carisma 9 y diciendo que sientes lo de su herida.",
            "Te descubre Junktown y el Eje en el mapa."
          ],
          premio: "100 XP"
        },
        {
          id: "ss-curtis", t: "Enseña a Curtis a rotar los cultivos",
          como: ["Necesitas Ciencia 40%. Si no llegas, prueba abriendo el trueque o la opción de preguntar por temas."],
          premio: "500 XP"
        },
        {
          id: "ss-cocinero", t: "Habla con el cocinero",
          como: ["Depende de una tirada de Suerte."],
          premio: "+1 de karma"
        }
      ]
    },

    {
      id: "v15",
      nombre: "Refugio 15",
      intro: "Lleva cuerda (mejor dos).",
      misiones: [],
      extras: [
        {
          id: "v15-explorar", t: "Explora el refugio entero",
          como: [
            "Baja por la alcantarilla, pasa las ratas y revisa las taquillas y el suelo.",
            "Usa la cuerda en el hueco del ascensor. En una sala del suroeste hay chaqueta de cuero y rifle de caza.",
            "Usa la segunda cuerda en el otro hueco para llegar al subfusil de 10 mm.",
            "Acércate a la puerta derrumbada de la derecha: confirma que aquí no hay chip."
          ],
          premio: "500 XP"
        }
      ]
    },

    {
      id: "raiders",
      nombre: "Saqueadores",
      intro: "No atacan si llevas el arma guardada. Si registras sus casas, sí.",
      misiones: [],
      extras: [
        {
          id: "rd-decidir", t: "Decide qué hacer con los Khans", bando: "Elige bando",
          como: [
            "Antes de que secuestren a Tandi puedes unirte a ellos (camino malvado: matar prisioneros, 500 XP).",
            "Si los combates, cada prisionero que siga vivo da 200 XP. Consigue antes el subfusil del Refugio 15 o a Ian.",
            "Para que el final los dé por destruidos: mata a Garl y a 8 más, o a 13 sin Garl."
          ]
        }
      ]
    },

    {
      id: "junktown",
      nombre: "Junktown",
      intro: "Si llegas de noche, pídele a Kalnor con amabilidad que te abra (Inteligencia 5 y Conversación) o espera a la mañana. Ve con el arma guardada.",
      misiones: [
        {
          id: "jt-sinthia", t: "Rescata a Sinthia", en: "Rescue Sinthia",
          como: [
            "Alquila una habitación en el Crash House, entra en la de la derecha y descansa. Marcelles te pide ayuda.",
            "Si te niegas, mueren los dos.",
            "Mejor opción: convencer al secuestrador a lo largo de tres diálogos (100 chapas, o sin pagar con Conversación; si pide 200, dáselas). No guardes ni cargues entre diálogos.",
            "Otras: matarlo (a veces él la mata antes) o dejarlo inconsciente con sigilo y sin armas."
          ],
          premio: "1000 XP hablando, 400 XP por las otras vías, y la noche gratis"
        },
        {
          id: "jt-gizmo", t: "Para a Gizmo", en: "Stop Gizmo", bando: "Elige bando",
          como: [
            "Habla con Killian y, al salir de la conversación, ataca Kenji. Dale al menos un golpe (400 XP).",
            "Killian te pide pruebas: graba a Gizmo con la grabadora (dile que mataste a Killian, o pregúntale por qué lo quiere muerto) o ponle el micrófono con Robar.",
            "Recibes 500 XP y eliges entre escopeta con cartuchos, armadura de cuero, maletín médico o 5 estimulantes.",
            "Después avisa a Lars y ataca a Gizmo: 600 XP y 500 chapas. El casino cierra.",
            "Camino malvado: aceptar el encargo de Gizmo de matar a Killian (1000 chapas, 1500 con Inteligencia 6). Si aceptas antes, Kenji no aparece.",
            "Para el buen final, mata a Gizmo y deja vivo a Killian. Si matas a Gizmo por tu cuenta, Lars no te hablará."
          ]
        },
        {
          id: "jt-skulz", t: "Acaba con la banda Skulz", en: "Bust the Skulz",
          como: [
            "Te la encarga Lars.",
            "Vía A: convence a Sherry de dejar la banda, vuelve al día siguiente, pídele que declare y avisa a Lars (500 XP).",
            "Vía B: después de las 16:00 habla con Neal en el Skum Pitt. Cuando mate a Trish, dile a Vinnie que quieres unirte y enséñale la urna de Neal (400 XP). Luego avisa a Lars y pelea junto a los guardias (300 + 500 XP). Ataca tú primero.",
            "Tienes dos días para prepararte. Matar a la banda en el Crash House no completa la misión."
          ]
        }
      ],
      extras: [
        {
          id: "jt-saul", t: "Dile a Saul que Trish está preocupada",
          como: ["Habla antes con Trish y luego con Saul, el boxeador."],
          premio: "250 XP"
        },
        {
          id: "jt-tycho", t: "Recluta a Tycho",
          como: [
            "Está en el Skum Pitt (abre a las 16:00), con un rifle, cerca de la cantante. Invítale a una copa y sube un 5% Supervivencia.",
            "Se une si has aceptado tenderle la trampa a Gizmo."
          ],
          premio: "300 XP"
        },
        {
          id: "jt-dogmeat", t: "Recluta a Dogmeat",
          como: [
            "Está en la puerta de Phil, en el tercer mapa de Junktown.",
            "Ve con la chaqueta de cuero puesta o dale una iguana en un palo.",
            "Hazlo ya: si vuelves mucho más tarde puede que te siga solo en ese mapa y ya no se pueda reclutar."
          ],
          premio: "100 XP"
        },
        {
          id: "jt-cantante", t: "Halaga a la cantante",
          como: ["Te marca en el mapa el Eje, Adytum y la Hermandad."]
        }
      ]
    },

    {
      id: "hub",
      nombre: "El Eje",
      intro: "Entra antes del día 140. Mat, en la entrada, te marca casi todo el mapa. Las escoltas de caravana dan dinero pero gastan hasta 20 días de calendario.",
      misiones: [
        {
          id: "hub-caravanas", t: "Encuentra las caravanas desaparecidas", en: "Find missing caravans",
          como: [
            "Ve a Far Go Traders: habla con Rutger y luego con Butch.",
            "Pregunta a Beth, que te manda a Harold y a Slappy. Slappy te lleva hasta el sanguinario (matarlo da 800 XP; tiene 225 de vida).",
            "Coge el holodisco al explorador mutante, cuéntaselo a Butch y enseña el disco a Rutger."
          ],
          premio: "800 chapas y 1000 XP"
        },
        {
          id: "hub-collar", t: "Roba el collar", en: "Steal necklace from merchant",
          como: [
            "La guarida de ladrones está al sur de la tienda de Vance: baja las escaleras, fuerza las puertas y evita las trampas del suelo.",
            "Habla con Loxley (900 XP y ganzúas). Recoge lo que te da Jasmine antes de entregar el collar o lo pierdes.",
            "De noche, cuando el guardia se va, entra por la esquina sur de la casa de Hightower. El collar está en una caja fuerte con trampa."
          ],
          premio: "500 XP, 3000 chapas y ganzúa electrónica"
        },
        {
          id: "hub-mercader", t: "Deshazte del mercader", en: "Dispose of merchant", bando: "Camino malvado",
          como: [
            "Decker (bajo el Maltese Falcon; pide ver a Kane) te encarga matar a Hightower y a su mujer. Habla con Kane antes de tocarlos.",
            "Hay que matarlos a los dos: si huyen heridos, la misión queda imposible."
          ],
          premio: "2500 chapas y 600 XP"
        },
        {
          id: "hub-jain", t: "Deshazte de Jain", en: "Dispose of Jain", bando: "Camino malvado",
          como: [
            "Segundo encargo de Decker. Jain está en el hospital.",
            "Alternativa buena: cuando tengas un encargo de Decker, cuéntaselo al sheriff Greene (tiradas de Conversación) y ayúdale a acabar con Decker y Kane. Es duro: ve con armadura de combate o Psycho. Da 300 + 1000 chapas y 1400 XP."
          ],
          premio: "1000 chapas por adelantado, 4000 después y 700 XP"
        }
      ],
      extras: [
        {
          id: "hub-agua", t: "Paga a los mercaderes de agua",
          como: [
            "Están al sur del Eje. Cuesta 2000, 1000 o 500 chapas según tu Trueque.",
            "Cuidado: no vuelvas a hablar de caravanas de agua después de entregar el chip, porque reactiva el contador por un fallo del juego."
          ],
          premio: "+100 días y 1000 XP"
        },
        {
          id: "hub-prisionero", t: "Libera al prisionero del sur",
          como: ["Lo retienen cuatro matones al sur de la salida. Habla con él: cuenta para la misión de la Hermandad."]
        },
        {
          id: "hub-chatarra", t: "Coge las piezas de chatarra (Junk)",
          como: ["Están en la caja a la derecha de Jacob, en el casco antiguo. Las necesitas para la bomba de Necrópolis."]
        },
        {
          id: "hub-compras", t: "Haz las compras para lo que viene",
          como: [
            "Jacob vende armadura de combate y rifle de francotirador. Pregúntale por algo con más pegada.",
            "Vance vende Rad-X para el Resplandor; consigue que Jacob te recomiende preguntando por RadAway.",
            "Mitch tiene estimulantes baratos. La bibliotecaria vende el holodisco con la situación de un refugio."
          ]
        },
        {
          id: "hub-irwin", t: "Limpia la granja de Irwin",
          como: [
            "Edificio de abajo. A partir de nivel 5, mejor 9. Una vez allí no puedes volverte, así que no guardes dentro si vas justo.",
            "Cuenta unas tres semanas de calendario, pero solo 2 días para el chip."
          ],
          premio: "Pistola .223 y 500 XP"
        }
      ]
    },

    {
      id: "necro",
      nombre: "Necrópolis",
      intro: "Entra antes del día 110. Baja por las alcantarillas del primer mapa, junto al hotel, y busca al líder de los necrófagos hacia el norte.",
      misiones: [
        {
          id: "nc-bomba", t: "Arregla la bomba de agua", en: "Fix broken water pump",
          como: [
            "Lleva la chatarra (Junk) del Eje o búscala en la esquina noreste de las alcantarillas.",
            "Úsala en la maquinaria, en la esquina noreste de la sala del agua, y supera una tirada de Reparar. Una pifia la destruye: guarda antes.",
            "Si te llevas el chip sin arreglarla, los necrófagos mueren en 7 días."
          ],
          premio: "1000 XP"
        },
        {
          id: "nc-mutantes", t: "Destruye a los supermutantes", en: "Destroy the Super Mutants at the watershed",
          como: [
            "Te la da Set, en la Sala de los Muertos. No saquees el mapa central hasta acabar con él.",
            "Con el chip ya en la mano, mata a los seis y vuelve a ver a Set de noche.",
            "Desde ese momento Necrópolis solo aguanta 30 días antes de que la arrasen."
          ]
        }
      ],
      extras: [
        {
          id: "nc-chip", t: "Coge el chip de agua",
          como: [
            "En la potabilizadora, libera al necrófago encerrado (500 XP) y baja dos veces por la alcantarilla.",
            "En el ascensor del refugio: el nivel 2 tiene 2 Rad-X en una taquilla; en el nivel 3, el ordenador que funciona tiene el chip.",
            "La experiencia baja 250 XP por cada supermutante que hayas matado antes."
          ],
          premio: "2500 XP"
        },
        {
          id: "nc-harry", t: "Pasa los controles sin pelear",
          como: ["A Harry, el mutante, dile que eres un necrófago o un robot (Conversación). Si dices que vas a ver a Lou acabas capturado en la Base militar."]
        }
      ]
    },

    {
      id: "glow",
      nombre: "El Resplandor",
      intro: "Lleva cuerda y 2 Rad-X. Tómalos antes de entrar; la radiación solo está en estos mapas. Ata la cuerda a la viga de la izquierda.",
      misiones: [
        {
          id: "gl-energia", t: "Devuelve la energía", en: "Turn on the power",
          como: [
            "Nivel 1: coge del cadáver con servoarmadura la cinta de la Hermandad y la tarjeta amarilla. Activa la energía de emergencia en el ordenador y usa la tarjeta en el ascensor.",
            "Nivel 2: tarjeta roja en el cadáver del noreste. Nivel 3: úsala en el otro ascensor.",
            "Nivel 4: tarjeta azul y habla con Zax (Inteligencia 5) para activar la energía principal.",
            "Nivel 6: repara el generador. El primer intento es gratis con la herramienta; después pide Reparar 36%."
          ],
          premio: "1000 XP, y acceso al nivel 5 (otros 1000 XP, rifle de plasma, minigun y armadura de combate)"
        },
        {
          id: "gl-trampas", t: "Desactiva las trampas", en: "Disarm the traps",
          como: [
            "Pide a Zax desactivar los robots de seguridad (Ciencia 40% o más). Guarda: si fallas pierdes 5 horas.",
            "Esta entrada no se tacha nunca en el diario, aunque la hagas."
          ]
        }
      ],
      extras: []
    },

    {
      id: "bos",
      nombre: "Hermandad del Acero",
      intro: "Habla con Cabbot en la puerta.",
      misiones: [
        {
          id: "bs-iniciado", t: "Conviértete en Iniciado", en: "Become an Initiate",
          como: [
            "Te piden la cinta que hay en el Resplandor.",
            "Con la ganzúa electrónica también puedes forzar la puerta y te tratan como iniciado."
          ],
          premio: "2000 XP por traer la cinta"
        },
        {
          id: "bs-rescate", t: "Rescata al Iniciado", en: "Rescue Initiate from the Hub",
          como: [
            "Es el prisionero del sur del Eje. Vale aunque lo liberaras antes de tener la misión.",
            "Habla con Talus para cobrar. La servoarmadura pide karma 16 o más."
          ],
          premio: "1500 XP y un arma pesada o servoarmadura a elegir"
        }
      ],
      extras: [
        {
          id: "bs-gimnasio", t: "Entrena en el gimnasio",
          como: ["Nivel 1. Quédate toda la sesión."],
          premio: "+5% a Sin armas y Cuerpo a cuerpo, y 500 XP"
        },
        {
          id: "bs-armadura", t: "Repara la servoarmadura de Kyle",
          como: [
            "Consigue el motivador sistólico de Michael (farolea sin mencionar a Kyle) o de la taquilla de Rhombus.",
            "Dáselo a Kyle y usa Reparar o la herramienta sobre la armadura. Si fallas, después necesitas 75%."
          ],
          premio: "500 XP y servoarmadura"
        },
        {
          id: "bs-vree", t: "Habla con Vree",
          como: ["Coge el disco de la autopsia: es la clave para vencer al Amo hablando. También puedes subir Ciencia un 15% en su ordenador."]
        },
        {
          id: "bs-maxson", t: "Explora la Base militar para Maxson",
          como: [
            "Visita la base y vuelve a informar (1500 XP).",
            "Di que la Hermandad debe atacar y convence a los Ancianos: otros 1500 XP y 3 paladines en la base."
          ]
        },
        {
          id: "bs-implantes", t: "Ponte implantes (opcional)",
          como: ["En el nivel 2 suben atributos a cambio de dinero y de 1 a 3 semanas. Vigila el plazo del chip."]
        }
      ]
    },

    {
      id: "boneyard",
      nombre: "Boneyard",
      intro: "Entra en el mapa de los Blades antes del día 90. Guarda en una ranura nueva antes de la batalla por Adytum: el juego puede colgarse.",
      misiones: [
        {
          id: "by-granjas", t: "Arregla las granjas hidropónicas", en: "Fix farms at Adytum",
          como: [
            "Habla con Miles, el científico, en Adytum.",
            "Las piezas están en un cadáver en el terreno de los sanguinarios. Vuelve con Miles.",
            "Acepta llevarle las piezas a Smitty."
          ],
          premio: "5 estimulantes y 250 chapas"
        },
        {
          id: "by-espia", t: "Encuentra al espía de los Hijos", en: "Find the spy among the Followers",
          como: [
            "Solo aparece si acusas a Talius. No hay espía y no se puede completar.",
            "Además Talius deja de hablarte: si quieres la misión en el diario, coge antes su lanzallamas."
          ]
        }
      ],
      extras: [
        {
          id: "by-razor", t: "Libera Adytum con los Blades",
          como: [
            "Zimmerman pide matar a Razor. En vez de eso, habla con ella con sensatez, ofrece hablar con él y coge el holodisco.",
            "Ve a los Gun Runners (al este). Gabriel pide matar a los sanguinarios; después pídele armas para los Blades.",
            "Vuelve con Razor y ayuda en la batalla. Si le enseñas el holodisco a Zimmerman, se desencadena.",
            "Miles y Smitty pueden morir: haz antes todo lo suyo."
          ],
          premio: "2000 XP"
        },
        {
          id: "by-sanguinarios", t: "Acaba con los sanguinarios",
          como: ["Siguen saliendo hasta que matas a la madre y destruyes los huevos, en el sótano del noroeste."],
          premio: "1000 XP cada uno"
        },
        {
          id: "by-katja", t: "Recluta a Katja",
          como: [
            "En el mapa de los Seguidores. Pregúntale qué hay por la ciudad y dile que no piensas quedarte.",
            "Es la única que marca la Catedral en el mapa."
          ],
          premio: "200 XP"
        },
        {
          id: "by-lanzallamas", t: "Consigue el lanzallamas de Talius",
          como: ["En el sótano. Dile que has matado, o vas a matar, a los mutantes."]
        },
        {
          id: "by-mejoras", t: "Mejora tu equipo",
          como: [
            "Tras las granjas, Smitty convierte el rifle de plasma en turbo (descárgalo antes).",
            "Con los diarios de química del Eje (750 chapas), Miles endurece tu servoarmadura."
          ]
        }
      ]
    },

    {
      id: "base",
      nombre: "Base militar",
      intro: "Con la Catedral, es uno de los dos objetivos finales. Lo que dejes en el mapa de entrada se pierde cuando explota.",
      misiones: [],
      extras: [
        {
          id: "mb-entrar", t: "Entra sin que salte la alarma",
          como: [
            "Hay cuatro guardias. Con el truco de la radio (responde «Four miles, south-southwest») ganas 1500 XP.",
            "Fuerza la puerta (mejor con ganzúa electrónica) o examina la cinta del guardia para sacar el código.",
            "Las peleas largas activan la alarma."
          ]
        },
        {
          id: "mb-seguridad", t: "Desactiva la seguridad",
          como: [
            "Usa Ciencia en el ordenador del nivel 1: 800 XP.",
            "La radio con Reparar apaga y enciende los campos de fuerza amarillos. Los rojos hacen daño (ojo con Dogmeat).",
            "Las trampas del nivel 3 solo están activas si ha saltado la alarma."
          ]
        },
        {
          id: "mb-volar", t: "Vuela la base",
          como: [
            "Llegar al nivel 4 sin alarma ni captura da 2000 XP. Repara y usa Ciencia en Mr. Handy: 1000 XP.",
            "Activa la autodestrucción en la sala de control (Ciencia o tarjeta de los técnicos). No rompas el ordenador.",
            "Elige el contador de 300 segundos y corre a la salida.",
            "Si el Teniente te captura, no reveles nunca dónde está el Refugio 13."
          ],
          premio: "10 000 XP"
        }
      ]
    },

    {
      id: "catedral",
      nombre: "Catedral",
      intro: "Para que los Nightkin no te ataquen necesitas la túnica o la insignia, e ir solo (sin compañeros).",
      misiones: [],
      extras: [
        {
          id: "ct-acceso", t: "Consigue las insignias",
          como: [
            "Con la contraseña de Nicole, Laura abre la primera puerta.",
            "Insignia roja: te la da Lasher si pides ver al que manda, o cómprala.",
            "Insignia negra (para bajar): mata a Morpheus en la tercera planta (1000 XP y armadura tesla), o fuerza la puerta con Forzar cerraduras 100%."
          ]
        },
        {
          id: "ct-sotano", t: "Llega al sótano",
          como: [
            "Hay una puerta secreta al fondo a la derecha: revisa la estantería, sigue a Jeremiah o usa explosivos.",
            "Convencer a los dos guardias del refugio da 750 XP. El ordenador da 1250 XP y la posición de la Base militar."
          ]
        },
        {
          id: "ct-anulador", t: "Consigue el anulador psíquico",
          como: [
            "Nivel 2: Gideon lo entrega si preguntas por la protección con Inteligencia 8, o róbalo.",
            "Sin él (o sin Bloqueo mental) el pasillo de carne te quita atributos para siempre."
          ],
          premio: "1000 XP"
        },
        {
          id: "ct-presos", t: "Libera a los prisioneros", como: ["Usa la consola del nivel 2 para abrir las celdas del sur."], premio: "2000 XP"
        },
        {
          id: "ct-bomba", t: "Activa la bomba atómica",
          como: [
            "Nivel 4. Usa Ciencia 70%, Forzar cerraduras o la llave de la Base militar.",
            "Tienes 4 minutos para salir. No te quites la túnica."
          ]
        },
        {
          id: "ct-amo", t: "Enfréntate al Amo", bando: "Elige cómo",
          como: [
            "Hablando: lleva leído el informe de la autopsia de Vree, con Inteligencia 7 y buena Conversación, y explícale el fallo de su plan.",
            "Peleando: tiene 500 de vida y le acompañan 12 mutantes. Usa las columnas y el rifle turbo de plasma.",
            "Unirte a él es el mal final."
          ],
          premio: "10 000 XP al salir"
        }
      ]
    },

    {
      id: "encuentros",
      nombre: "Encuentros especiales",
      intro: "Salen al azar viajando por el mapa. Con Suerte alta aparecen más.",
      misiones: [],
      extras: [
        { id: "en-camion", t: "Camión volcado", como: [] },
        { id: "en-brahman", t: "Brahmán parlante", como: [] },
        { id: "en-huella", t: "Huella gigante", como: [], premio: "Stealth Boy" },
        { id: "en-coches", t: "Concesionario de Bob", como: [] },
        { id: "en-cabina", t: "Cabina de policía", como: [], premio: "Sensor de movimiento" },
        { id: "en-nave", t: "Platillo estrellado", como: [], premio: "Alien Blaster" },
        { id: "en-patrick", t: "Patrick el Celta", como: ["Acierta la canción."], premio: "+1 de Carisma" }
      ]
    }
  ],

  finales: [
    { lugar: "Necrópolis", texto: "Mala suerte si entras pasado el día 110 o 30 días después de limpiar la potabilizadora. Si coges el chip, arregla la bomba." },
    { lugar: "Seguidores", texto: "No entres en el mapa de los Blades pasado el día 90." },
    { lugar: "Shady Sands", texto: "No mates a Aradesh ni a Tandi, rescátala y no entres pasado el día 230." },
    { lugar: "Junktown", texto: "Mata a Gizmo y deja vivo a Killian." },
    { lugar: "Hermandad", texto: "No mates a Rhombus." },
    { lugar: "El Eje", texto: "No entres pasado el día 140." },
    { lugar: "Saqueadores", texto: "Mata a Garl y al menos a 8 más, o a 13 en total sin él." }
  ]
};
