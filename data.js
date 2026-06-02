// Base de Datos de Mobile Legends: Bang Bang (MLBB)

const HEROES_DATA = [
  {
    id: "tigreal",
    name: "Tigreal",
    role: "Tank",
    roleSecondary: "Support",
    difficulty: "Fácil",
    difficultyLevel: 4, // de 10
    specialty: "Iniciación / Control de Masas",
    image: "assets/tigreal.webp",
    lore: "Líder de los Caballeros de la Luz del Imperio Moniyan. Fiel seguidor del honor y la justicia, Tigreal juró defender su patria y erradicar la oscuridad del Abismo. Armado con su escudo y martillo sagrado, es el pilar defensivo inquebrantable en el frente de batalla.",
    stats: {
      durability: 9.5,
      offense: 3.5,
      control: 9.0,
      difficulty: 3.0
    },
    skills: [
      {
        name: "Intrepidez",
        type: "Pasiva",
        description: "Cada vez que Tigreal usa una habilidad o recibe un ataque básico, obtiene una carga de bendición física/mágica. Al alcanzar 4 cargas, bloquea el siguiente ataque básico enemigo por completo. Su defensa física y mágica escala con su vida total."
      },
      {
        name: "Ola de Ataque",
        type: "Habilidad 1",
        description: "Golpea el suelo con fuerza y envía una onda de choque en una dirección designada. Inflige daño físico a los enemigos en su camino y reduce su velocidad de movimiento en un 30% durante 1.5 segundos."
      },
      {
        name: "Martillo Sagrado",
        type: "Habilidad 2",
        description: "Arremete en una dirección especificada, empujando a todos los enemigos a su paso e infligiendo daño físico. Al reactivar la habilidad, Tigreal golpea el suelo lanzando a los enemigos por los aires (Knock-up) y aturdiéndolos por 1 segundo."
      },
      {
        name: "Implosión",
        type: "Definitiva (Ultimate)",
        description: "Comienza a canalizar y clava su espada en el suelo, atrayendo magnéticamente a todos los enemigos circundantes hacia él. Tras un breve retraso, inflige daño físico masivo y los aturde durante 1.5 segundos. Esta habilidad interrumpe canalizaciones enemigas."
      }
    ],
    strategy: "Como Tigreal, tu rol principal es iniciar las peleas. Utiliza tu Habilidad 2 (Martillo Sagrado) para empujar a los enemigos clave hacia tu equipo, o usa el combo Shunpo (Flicker) + Ultimate (Implosión) para atrapar por sorpresa a todo el equipo enemigo y asegurar la victoria en las batallas grupales.",
    build: ["Botas de Guerrero", "Dominio del Hielo", "Escudo de Atenea", "Coraza Antigua", "Inmortalidad", "Casco del Guardián"]
  },
  {
    id: "gusion",
    name: "Gusion",
    role: "Assassin",
    roleSecondary: "Mage",
    difficulty: "Difícil",
    difficultyLevel: 9,
    specialty: "Daño de Ráfaga / Movilidad",
    image: "assets/gusion.webp",
    lore: "Miembro de la prestigiosa familia Paxley, una dinastía de magos de alto linaje. A diferencia de sus hermanos que se enfocaban en la magia a distancia pura, Gusion combinó la energía mágica con la agilidad física y el lanzamiento de dagas veloces, rebelándose contra los métodos tradicionales de su clan.",
    stats: {
      durability: 3.0,
      offense: 9.0,
      control: 3.0,
      difficulty: 9.0
    },
    skills: [
      {
        name: "Especialista en Dagas",
        type: "Pasiva",
        description: "Cada vez que Gusion lanza una habilidad, obtiene una carga. Al llegar a 4 cargas, su siguiente ataque básico inflige daño adicional equivalente al 15% de los puntos de vida perdidos del objetivo y restaura su propia vida."
      },
      {
        name: "Pico de Espada",
        type: "Habilidad 1",
        description: "Lanza una daga en una dirección, infligiendo daño mágico al primer objetivo golpeado y marcándolo. Al reactivar la habilidad, Gusion se desplaza instantáneamente detrás del objetivo marcado, infligiendo daño mágico adicional."
      },
      {
        name: "Matanza de Dagas",
        type: "Habilidad 2",
        description: "Lanza 5 dagas hacia adelante en forma de abanico, infligiendo daño mágico y ralentizando a los enemigos. Al reactivar la habilidad, Gusion recupera las 5 dagas, infligiendo daño mágico a los enemigos golpeados en su trayectoria de regreso."
      },
      {
        name: "Incandescente",
        type: "Definitiva (Ultimate)",
        description: "Realiza un parpadeo hacia una dirección designada, restableciendo inmediatamente los tiempos de reutilización de la Habilidad 1 y la Habilidad 2. Al reactivar, realiza un segundo parpadeo y le permite lanzar y recuperar otras 5 dagas adicionales."
      }
    ],
    strategy: "Gusion brilla eliminando objetivos frágiles (tiradores y magos). El combo clásico es: Habilidad 2 -> Ultimate (para resetear) -> Habilidad 2 -> Habilidad 1 -> Lanzarse con Habilidad 1 -> Reactivar Habilidad 2 para retirar todas las dagas a quemarropa. Requiere reflejos extremadamente rápidos y precisión.",
    build: ["Botas Arcanas", "Varita del Genio", "Varita Brillante", "Santo Cristal", "Glaive Divino", "Alas de Sangre"]
  },
  {
    id: "miya",
    name: "Miya",
    role: "Marksman",
    roleSecondary: "",
    difficulty: "Fácil",
    difficultyLevel: 3,
    specialty: "Daño Continuo / Velocidad",
    image: "assets/miya.webp",
    lore: "Nacida en el Templo de la Luna y criada en el bosque de los elfos. Tras la invasión del Abismo que destruyó su hogar, Miya rezó a la Diosa de la Luna por salvación. Fue bendecida con un arco sagrado y flechas de luz plateada para defender a su gente y restaurar la paz en las tierras élficas.",
    stats: {
      durability: 2.0,
      offense: 9.5,
      control: 4.0,
      difficulty: 3.0
    },
    skills: [
      {
        name: "Bendición de la Luna",
        type: "Pasiva",
        description: "Cada ataque básico otorga a Miya un incremento del 5% en velocidad de ataque por 4 segundos (acumulable hasta 5 veces). Al alcanzar el máximo de cargas, invoca una Sombra de la Luna que dispara flechas adicionales junto con sus ataques."
      },
      {
        name: "Flecha de la Luna",
        type: "Habilidad 1",
        description: "Miya divide sus flechas de ataque básico, permitiéndole disparar a tres objetivos simultáneamente. El objetivo principal recibe el daño completo, mientras que los objetivos secundarios reciben una porción del daño físico."
      },
      {
        name: "Flecha del Caos",
        type: "Habilidad 2",
        description: "Lanza una lluvia de flechas sobre un área objetivo, infligiendo daño físico y ralentizando a los enemigos. Los enemigos atrapados en el centro de la zona son inmovilizados por 1.2 segundos."
      },
      {
        name: "Luz de Luna Oculta",
        type: "Definitiva (Ultimate)",
        description: "Miya se purifica de todos los efectos de control de masas, se vuelve invisible y obtiene un 35% de velocidad de movimiento adicional por 2 segundos. Además, obtiene instantáneamente el máximo de cargas de su pasiva al activarse."
      }
    ],
    strategy: "En la fase de líneas, concéntrate en cosechar oro. En las batallas de equipo, posicionate con cuidado. Si eres emboscado, usa tu Ultimate para escapar de los controles de masas y reposicionarte en la sombra, luego activa tu Habilidad 1 para aniquilar a los enemigos con tu altísima velocidad de ataque.",
    build: ["Botas de Prisa", "Hablador del Viento", "Furia del Berserker", "Garras de Haas", "Rugido Maléfico", "Meteoro de Oro Rosa"]
  },
  {
    id: "esmeralda",
    name: "Esmeralda",
    role: "Mage",
    roleSecondary: "Tank",
    difficulty: "Medio",
    difficultyLevel: 6,
    specialty: "Regeneración / Escudo",
    image: "assets/esmeralda.webp",
    lore: "Una joven astróloga de las tierras del desierto occidental encargada de vigilar el Cofre de la Luna Estelar. Esmeralda aprendió a canalizar el poder del espacio y la gravedad, combinando el misticismo del firmamento con el combate físico directo para defender los secretos del desierto.",
    stats: {
      durability: 8.5,
      offense: 6.5,
      control: 5.0,
      difficulty: 5.5
    },
    skills: [
      {
        name: "Cofre de la Luna Estelar",
        type: "Pasiva",
        description: "Esmeralda manipula la energía de las estrellas y la luna. Sus ataques infligen daño físico y mágico simultáneamente. Además, otorga escudos a sus enemigos, pero tiene la capacidad única de ignorar dichos escudos al atacarlos y absorberlos como propios."
      },
      {
        name: "Escudo de la Luna Helada",
        type: "Habilidad 1",
        description: "Genera un escudo de 400 a 850 puntos para sí misma y aumenta su velocidad de movimiento en un 40%. Durante este tiempo, absorbe gradualmente los escudos de los enemigos cercanos y los convierte en su propio escudo protector."
      },
      {
        name: "Danza del Polvo Estelar",
        type: "Habilidad 2",
        description: "Gira sobre sí misma agitando sus mantos mágicos, infligiendo daño físico y mágico a los enemigos circundantes. Cada enemigo golpeado reduce el tiempo de reutilización de la Habilidad 1 en 1.3 segundos."
      },
      {
        name: "Luna Estelar Caída",
        type: "Definitiva (Ultimate)",
        description: "Esmeralda acumula energía astronómica y salta hacia una ubicación designada, infligiendo daño físico y mágico en el área de impacto, inmovilizando a los enemigos golpeados durante 1.2 segundos."
      }
    ],
    strategy: "Esmeralda es excelente para peleas prolongadas. Tu objetivo es spamear Habilidad 1 y Habilidad 2 constantemente para mantener tus escudos al máximo mientras succionas la vida de tus oponentes. Es el counter directo de héroes que dependen de escudos como Harith, Lolita o Angela.",
    build: ["Botas de Guerrero", "Libro de Hechizos (Enchanted Talisman)", "Pluma del Cielo", "Santo Cristal", "Oráculo", "Varita de la Reina del Hielo"]
  },
  {
    id: "chou",
    name: "Chou",
    role: "Fighter",
    roleSecondary: "Tank",
    difficulty: "Difícil",
    difficultyLevel: 7,
    specialty: "Iniciación / Alta Movilidad",
    image: "assets/chou.webp",
    lore: "Nacido en los barrios bajos y marginados de Antoinerei. Chou creció luchando por sobrevivir hasta que conoció a un sabio maestro de artes marciales que le enseñó el ancestral estilo del Kung Fu. Dedica su vida a defender a los oponentes más débiles y a llevar la justicia callejera.",
    stats: {
      durability: 7.0,
      offense: 8.0,
      control: 8.0,
      difficulty: 7.0
    },
    skills: [
      {
        name: "Solo Veloz",
        type: "Pasiva",
        description: "Después de moverse una distancia acumulada de 8 yardas, el siguiente ataque básico de Chou infligirá 180% de daño físico adicional y ralentizará al objetivo enemigo en un 60% durante 1 segundo."
      },
      {
        name: "Jeet Kune Do",
        type: "Habilidad 1",
        description: "Lanza tres golpes rápidos hacia adelante. Los primeros dos infligen daño físico menor. El tercer golpe inflige daño físico, derriba a los enemigos golpeados (Knock-up) y restablece instantáneamente el tiempo de reutilización de Shunpo (Habilidad 2)."
      },
      {
        name: "Shunpo",
        type: "Habilidad 2",
        description: "Se desliza hacia adelante, volviéndose inmune a todos los efectos de control de masas (CC) durante la animación del deslizamiento. Tras el desplazamiento, obtiene un escudo físico y 40 puntos de penetración física por 2 segundos."
      },
      {
        name: "El Camino del Dragón",
        type: "Definitiva (Ultimate)",
        description: "Lanza una patada giratoria devastadora que patea a un enemigo hacia atrás, infligiendo daño físico. Al reactivar la habilidad, Chou persigue al enemigo suspendido en el aire, propinándole una ráfaga de golpes rápidos y masivos."
      }
    ],
    strategy: "Chou puede jugarse como asesino/daño o como tanque/soporte iniciador. Su combo principal consiste en preparar dos cargas de su Habilidad 1, usar Habilidad 2 (Shunpo) o Flicker para posicionarse detrás del enemigo, asestar el tercer golpe de Habilidad 1 para levantarlo, y patearlo hacia tu torreta o equipo con la Ultimate.",
    build: ["Botas Rápidas", "Espada de los Siete Mares", "Filo de la Desesperación", "Batalla Sin Fin", "Rugido Maléfico", "Inmortalidad"]
  },
  {
    id: "angela",
    name: "Angela",
    role: "Support",
    roleSecondary: "",
    difficulty: "Fácil",
    difficultyLevel: 4,
    specialty: "Guardia / Curación / Escudo",
    image: "assets/angela.webp",
    lore: "Creada por el brillante inventor Dr. Baker como una marioneta mecánica con conciencia propia. Tras huir de las fuerzas imperiales que buscaban militarizar los inventos del doctor, Angela vaga por la Tierra del Amanecer con el propósito de propagar el amor y proteger a las almas nobles.",
    stats: {
      durability: 4.0,
      offense: 4.0,
      control: 6.0,
      difficulty: 4.0
    },
    skills: [
      {
        name: "Corazón Inteligente",
        type: "Pasiva",
        description: "Cada vez que Angela usa una habilidad, aumenta su velocidad de movimiento en un 15% durante 4 segundos. Si está unida a un aliado mediante su Ultimate, el aliado recibe el mismo aumento de velocidad de movimiento."
      },
      {
        name: "Ondas de Amor",
        type: "Habilidad 1",
        description: "Lanza una ráfaga de ondas de amor en una dirección. Cura a los aliados golpeados y daña mágicamente a los enemigos, aplicando la Marca del Amante (acumulable hasta 5 veces). Cada marca aumenta el daño recibido por el enemigo."
      },
      {
        name: "Títere de Hilos",
        type: "Habilidad 2",
        description: "Lanza un hilo que se conecta al enemigo objetivo, infligiendo daño mágico y ralentizándolo de forma progresiva. Si el hilo permanece conectado durante 3 segundos, el enemigo recibe daño adicional y es inmovilizado por 1.5 segundos."
      },
      {
        name: "Protección del Corazón",
        type: "Definitiva (Ultimate)",
        description: "Angela canaliza y se teletransporta instantáneamente al interior del aliado seleccionado en cualquier parte del mapa. Le otorga un escudo masivo de absorción durante 6 segundos. Mientras está acoplada, puede usar sus Habilidades 1 y 2 sin coste de maná."
      }
    ],
    strategy: "Angela requiere un gran mapa-conciencia. Mantén un ojo constante en las barras de vida de tus compañeros. Cuando comience una pelea de líneas o una emboscada, usa tu Ultimate en tu combatiente o asesino principal para darle un escudo enorme e iniciar el contraataque directamente desde su cuerpo.",
    build: ["Zapatos Mágicos (Favor de Roaming)", "Frasco del Oasis", "Varita de la Reina del Hielo", "Varita Brillante", "Oráculo", "Inmortalidad"]
  },
  {
    id: "lancelot",
    name: "Lancelot",
    role: "Assassin",
    roleSecondary: "",
    difficulty: "Difícil",
    difficultyLevel: 8,
    specialty: "Daño de Ráfaga / Persecución",
    image: "assets/lancelot.webp",
    lore: "El elegante y narcisista espadachín heredero de la influyente familia Baroque. Tras ser gravemente herido en combate contra hordas salvajes, fue rescatado y curado por la princesa Odette. Inspirado por su gracia, Lancelot perfeccionó su esgrima artística combinando la belleza y la letalidad.",
    stats: {
      durability: 3.5,
      offense: 9.0,
      control: 2.5,
      difficulty: 8.0
    },
    skills: [
      {
        name: "Cortador de Almas",
        type: "Pasiva",
        description: "Cada vez que Lancelot realiza un deslizamiento o dash, su daño físico infligido se incrementa en un 7.5% durante 4 segundos. Este efecto puede acumularse hasta 4 veces para obtener un máximo de 30% de daño incrementado."
      },
      {
        name: "Punción",
        type: "Habilidad 1",
        description: "Se desliza hacia adelante infligiendo daño físico al enemigo en su trayectoria y aplicándole una marca de espada. Si el objetivo golpeado no tenía marca previa, el tiempo de reutilización de la Habilidad 1 se restablece de inmediato."
      },
      {
        name: "Rosa de Espinas",
        type: "Habilidad 2",
        description: "Realiza una técnica de espada de tres cortes en un área triangular, infligiendo daño físico masivo a los enemigos en el centro y ralentizándolos en un 30%. Durante la ejecución de esta habilidad, Lancelot es completamente inmune a todo daño y control."
      },
      {
        name: "Ejecución Fantasma",
        type: "Definitiva (Ultimate)",
        description: "Carga su estoque por un breve instante y arremete con fuerza en línea recta, infligiendo daño físico devastador a los enemigos en su camino. Lancelot es invulnerable y obtiene inmunidad total a los efectos enemigos durante el recorrido."
      }
    ],
    strategy: "Lancelot es extremadamente escurridizo. Utiliza tu Habilidad 1 (Punción) en minions, monstruos de la jungla y enemigos no marcados para moverte a la velocidad de la luz y acumular tu pasiva de daño. Esquiva los ataques y habilidades definitivas de tus enemigos utilizando la invulnerabilidad temporal de tu Habilidad 2.",
    build: ["Botas de Guerrero", "Golpe de Cazador", "Espada de los Siete Mares", "Filo de la Desesperación", "Batalla Sin Fin", "Rugido Maléfico"]
  },
  {
    id: "kagura",
    name: "Kagura",
    role: "Mage",
    roleSecondary: "",
    difficulty: "Difícil",
    difficultyLevel: 8,
    specialty: "Daño en Área / Movilidad",
    image: "assets/kagura.webp",
    lore: "La actual Maestra del Paraguas Onmyouji proveniente de las Tierras del Río Cadia. Heredera del mítico Paraguas Seimei, un artefacto mágico de gran poder que contiene almas cautivas, Kagura viaja en busca de su amigo de la infancia, Hayabusa, utilizando su magia espiritual para purificar el mal en su camino.",
    stats: {
      durability: 4.0,
      offense: 9.0,
      control: 7.0,
      difficulty: 8.0
    },
    skills: [
      {
        name: "Reunión de Yin Yang",
        type: "Pasiva",
        description: "Cuando Kagura recupera el Paraguas Seimei o se fusiona con él, obtiene un escudo que absorbe daño, aturde a los enemigos cercanos por 0.5 segundos y los ralentiza en un 60% durante 2 segundos. Se activa cada 4.5 segundos."
      },
      {
        name: "Apertura del Paraguas Seimei",
        type: "Habilidad 1",
        description: "Lanza el Paraguas Seimei a un área designada, infligiendo daño mágico a los enemigos en su camino y ralentizándolos en un 60%. Kagura puede mover el paraguas de manera constante a diferentes puntos del área."
      },
      {
        name: "Escape del Paraguas Rasho",
        type: "Habilidad 2",
        description: "Con paraguas: Se desplaza hacia adelante purificando todos los efectos de control de masas que la afecten, dejando el paraguas atrás. Sin paraguas: Se teletransporta a la ubicación del paraguas, infligiendo daño mágico a los enemigos cercanos y aturdiéndolos."
      },
      {
        name: "Trastorno de Yin Yang",
        type: "Definitiva (Ultimate)",
        description: "Con paraguas: Inflige daño mágico y empuja (Knockback) a los enemigos que rodeen a Kagura. Sin paraguas: Inflige daño mágico en el área del paraguas, conecta líneas de energía espiritual con los enemigos cercanos y, tras 3 segundos, tira de ellos hacia el paraguas, infligiendo daño masivo."
      }
    ],
    strategy: "Kagura es una maga sumamente versátil con 6 habilidades en total. Lanza el paraguas con Habilidad 1 detrás del enemigo, activa el Ultimate (sin paraguas) para unirlos, teletranspórtate con Habilidad 2 para aturdirlos, activa de nuevo la Ultimate para explotar el daño y escapa usando tu Habilidad 2 con paraguas.",
    build: ["Botas Arcanas", "Reloj del Destino", "Tridente del Rayo (Lightning Truncheon)", "Varita del Genio", "Santo Cristal", "Glaive Divino"]
  }
];

const ITEMS_DATA = [
  {
    name: "Filo de la Desesperación",
    category: "Physical",
    price: 3010,
    stats: "+160 Ataque Físico, +5% Velocidad de Movimiento",
    passive: "Desesperación: Atacar a unidades enemigas que tengan menos del 50% de HP aumentará el daño físico del héroe en un 25% durante 2 segundos.",
    synergies: "Combina excelentemente con asesinos de ráfaga (como Lancelot o Natalia) y combatientes con daño verdadero (como Chou) para asegurar remates instantáneos.",
    idealHeroes: ["Chou", "Lancelot", "Miya"]
  },
  {
    name: "Santo Cristal",
    category: "Magic",
    price: 2180,
    stats: "+100 Poder Mágico",
    passive: "Misterio: Aumenta el ataque mágico del héroe entre un 21% y un 35% de forma progresiva, escalando directamente con el nivel del héroe.",
    synergies: "Un pilar absoluto para potenciar el daño mágico total. Potencia cualquier objeto de daño previo como el Reloj del Destino o la Vara del Genio.",
    idealHeroes: ["Gusion", "Kagura", "Esmeralda"]
  },
  {
    name: "Escudo de Atenea",
    category: "Defense",
    price: 2150,
    stats: "+900 PS (Puntos de Salud), +62 Defensa Mágica, +4 Regeneración de PS",
    passive: "Escudo: Al recibir daño mágico, reduce el daño mágico recibido en un 25% durante 3 segundos. Este efecto vuelve a activarse tras 5 segundos fuera de combate.",
    synergies: "El mejor item defensivo del juego para mitigar ráfagas mágicas instantáneas de campeones asesinos o magos de combo explosivo.",
    idealHeroes: ["Tigreal", "Chou", "Angela", "Esmeralda"]
  },
  {
    name: "Inmortalidad",
    category: "Defense",
    price: 2120,
    stats: "+800 PS, +20 Defensa Física",
    passive: "Inmortal: Resucita 2.5 segundos después de morir, otorgando al héroe un 16% de HP máximo y un escudo de hasta 1200 puntos que dura 3 segundos. Cooldown: 210 segundos.",
    synergies: "Item indispensable para el juego tardío (late game). Te permite cometer errores ofensivos o salvar partidas reviviendo para defender el nexo.",
    idealHeroes: ["Tigreal", "Chou", "Gusion", "Lancelot", "Angela"]
  },
  {
    name: "Garras de Haas",
    category: "Physical",
    price: 2020,
    stats: "+30 Ataque Físico, +20% Probabilidad de Golpe Crítico, +20% Robo de Vida Físico",
    passive: "Locura: Obtiene un 10% adicional de robo de vida físico cuando el HP del héroe cae por debajo del 50%. Aumenta la velocidad de ataque tras golpes críticos.",
    synergies: "Item fundamental para tiradores de daño sostenido que dependen de su salud en peleas grupales prolongadas.",
    idealHeroes: ["Miya"]
  },
  {
    name: "Varita Brillante",
    category: "Magic",
    price: 2200,
    stats: "+75 Poder Mágico, +400 PS, +5% Velocidad de Movimiento",
    passive: "Quemadura: El daño por habilidad quemará a los objetivos durante 3 segundos, infligiendo daño mágico continuo equivalente al 1.5% de los PS del objetivo por segundo y reduciendo los efectos de curación y escudos en un 50%.",
    synergies: "Excelente para desgastar tanques enemigos de alta salud y contrarrestar héroes de alta regeneración como Esmeralda o curadores.",
    idealHeroes: ["Angela", "Gusion", "Esmeralda"]
  },
  {
    name: "Dominio del Hielo",
    category: "Defense",
    price: 2010,
    stats: "+500 Maná, +70 Defensa Física, +5% Velocidad de Movimiento",
    passive: "Frío Ártico: Reduce la velocidad de ataque de los héroes enemigos cercanos al 70%, y reduce su regeneración de vida y efecto de escudo al 50%.",
    synergies: "Item contrarrestador básico para tanques contra combatientes de alta curación física o tiradores veloces.",
    idealHeroes: ["Tigreal", "Esmeralda"]
  },
  {
    name: "Hablador del Viento",
    category: "Physical",
    price: 1820,
    stats: "+40% Velocidad de Ataque, +20 Velocidad de Movimiento, +10% Probabilidad de Crítico",
    passive: "Tifón: Cada 3-5 segundos, el siguiente ataque básico golpeará a 3 unidades enemigas infligiendo daño mágico. Incrementa la velocidad de movimiento al activarse.",
    synergies: "Acelera drásticamente la limpieza de oleadas de esbirros y otorga la velocidad necesaria para cometas constantes en combate.",
    idealHeroes: ["Miya"]
  }
];

const ROLES_DATA = [
  {
    name: "Tank",
    icon: "🛡️",
    description: "Héroes diseñados para absorber daño masivo y proteger a su equipo. Suelen contar con potentes habilidades de control de masas e iniciación.",
    strengths: "Altísima salud y defensa, excelentes capacidades para controlar peleas y absorber habilidades enemigas clave.",
    weaknesses: "Daño ofensivo muy bajo, poca movilidad para escapes y dependencia total de que su equipo haga el daño.",
    lane: "Línea de Experiencia (EXP Lane) o como Roamer (Vagabundo) protegiendo el mapa.",
    topHeroes: ["Tigreal", "Esmeralda", "Grock"]
  },
  {
    name: "Assassin",
    icon: "🗡️",
    description: "Héroes sumamente ágiles especializados en infiltrar la línea trasera enemiga para aniquilar objetivos frágiles rápidamente.",
    strengths: "Movilidad inigualable, daño de ráfaga instantáneo devastador y gran capacidad de snowballing (acumular ventajas).",
    weaknesses: "Puntos de vida y defensas extremadamente bajos. Muy vulnerables al control de masas fuerte (Stuns/Inmovilización).",
    lane: "Jungla (Jungle), recolectando buffs y emboscando constantemente.",
    topHeroes: ["Gusion", "Lancelot", "Ling"]
  },
  {
    name: "Fighter",
    icon: "⚔️",
    description: "Combatientes equilibrados de corto alcance que combinan resistencia física moderada con una producción de daño continuo sólida.",
    strengths: "Excelentes en duelos 1v1, gran sustento de vida y adaptabilidad para absorber daño o infligirlo.",
    weaknesses: "Fáciles de mantener a distancia por tiradores (kiting) y vulnerables a ralentizaciones prolongadas.",
    lane: "Línea de Experiencia (EXP Lane), protegiendo la frontera lateral.",
    topHeroes: ["Chou", "Yu Zhong", "Lapu-Lapu"]
  },
  {
    name: "Mage",
    icon: "🔮",
    description: "Héroes de daño a distancia mágico que dominan el campo de batalla mediante habilidades en área y daño explosivo.",
    strengths: "Daño mágico masivo en área, control de masas a distancia y gran utilidad para asegurar torres defensivas.",
    weaknesses: "Baja velocidad de ataque, alto consumo de maná y poca movilidad general si son acorralados.",
    lane: "Línea Media (Mid Lane), ofreciendo limpieza de oleadas y rotaciones rápidas.",
    topHeroes: ["Kagura", "Esmeralda", "Pharsa"]
  },
  {
    name: "Marksman",
    icon: "🏹",
    description: "Atacantes físicos a distancia que escalan exponencialmente. Son la principal fuente de daño continuo en el juego tardío.",
    strengths: "Rango de ataque largo, daño por segundo (DPS) altísimo al final de la partida y destructores de torretas.",
    weaknesses: "Extremadamente débiles al inicio de la partida. Requieren escolta constante y son blanco fácil para asesinos.",
    lane: "Línea de Oro (Gold Lane) para acumular riqueza rápidamente.",
    topHeroes: ["Miya", "Beatrix", "Claude"]
  },
  {
    name: "Support",
    icon: "💖",
    description: "Héroes enfocados en potenciar a sus aliados mediante curaciones, escudos, velocidad de movimiento y visión del mapa.",
    strengths: "Mantienen al equipo con vida en combates, amplifican el daño aliado y facilitan rescates heroicos.",
    weaknesses: "Defensas moderadas-bajas, no pueden asegurar bajas ni defender líneas por sí mismos de forma eficiente.",
    lane: "Roamer (Vagabundo), acompañando al tirador o al jungler por todo el mapa.",
    topHeroes: ["Angela", "Estes", "Rafaela"]
  }
];

const BATTLEFIELD_DATA = {
  objectives: [
    {
      id: "lord",
      name: "El Señor (Lord)",
      icon: "👹",
      roleIcon: "🗡️",
      roleName: "Asesino / Jungla",
      spawnTime: "8:00 Minutos",
      respawnTime: "4:00 Minutos",
      desc: "El monstruo neutral más poderoso de la Tierra del Amanecer. Al ser derrotado, marcha por la línea más débil de los enemigos, destruyendo defensas y absorbiendo los disparos de torretas para abrir paso a tu equipo.",
      strategy: "Es la clave para cerrar partidas en el juego medio/tardío. El Jungler (Asesino) debe usar Castigo (Retribution) para asegurarlo frente al equipo rival.",
      x: 180,
      y: 220
    },
    {
      id: "turtle",
      name: "La Tortuga (Turtle)",
      icon: "🐢",
      roleIcon: "🗡️",
      roleName: "Asesino / Jungla",
      spawnTime: "2:00 Minutos",
      respawnTime: "2:00 Minutos (hasta min 8:00)",
      desc: "Monstruo de la jungla neutral del río. Otorga una inmensa cantidad de Oro y Experiencia a todo el equipo, y un escudo de absorción muy útil a quien le dé el golpe de gracia.",
      strategy: "El control temprano de la tortuga ayuda al equipo (sobre todo al tirador y al asesino) a conseguir ventaja de nivel y equipamiento rápidamente.",
      x: 320,
      y: 280
    },
    {
      id: "blue_buff",
      name: "Buff Azul (Monstruo de Energía)",
      icon: "🔵",
      roleIcon: "🗡️",
      roleName: "Asesino / Mago",
      spawnTime: "0:35 Minutos",
      respawnTime: "1:30 Minutos",
      desc: "Otorga el Buff de Energía. Reduce el enfriamiento de habilidades en 10%, disminuye el coste de maná en 60% y el coste de energía en 40%.",
      strategy: "Fundamental para asesinos dependientes de energía (Lancelot, Fanny, Gusion) y magos con alto spameo de habilidades (Kagura).",
      x: 160,
      y: 330
    },
    {
      id: "red_buff",
      name: "Buff Rojo (Monstruo de Daño Físico)",
      icon: "🔴",
      roleIcon: "🗡️",
      roleName: "Asesino / Tirador",
      spawnTime: "0:35 Minutos",
      respawnTime: "1:30 Minutos",
      desc: "Otorga el Buff de Fuerza Múltiple. Agrega daño verdadero adicional y ralentiza a los enemigos golpeados por ataques básicos.",
      strategy: "Esencial para asesinos físicos y tiradores (Miya) para potenciar su hostigamiento temprano y daño sostenido en batallas.",
      x: 260,
      y: 390
    },
    {
      id: "gold_lane",
      name: "Línea de Oro (Gold Lane)",
      icon: "💰",
      roleIcon: "🏹",
      roleName: "Tirador (Marksman)",
      spawnTime: "Permanente",
      respawnTime: "N/A",
      desc: "Línea donde los esbirros otorgan un 35% extra de oro en los primeros 5 minutos de partida. Permite a los tiradores armar sus costosos items.",
      strategy: "El tirador (Miya) debe permanecer en esta línea bajo la protección del Roamer (Tanque/Soporte) para farmear oro de forma segura.",
      x: 380,
      y: 350
    },
    {
      id: "exp_lane",
      name: "Línea de Experiencia (EXP Lane)",
      icon: "🛡️",
      roleIcon: "⚔️",
      roleName: "Combatiente (Fighter)",
      spawnTime: "Permanente",
      respawnTime: "N/A",
      desc: "Línea donde los esbirros otorgan 50% extra de experiencia en los primeros 5 minutos. Ideal para subir rápidamente al nivel 4 y desbloquear la Definitiva.",
      strategy: "Zona para combatientes cuerpo a cuerpo (Chou) que requieren resistencia e impacto temprano mediante niveles en habilidades.",
      x: 120,
      y: 150
    },
    {
      id: "mid_lane",
      name: "Línea Media (Mid Lane)",
      icon: "🔮",
      roleIcon: "🔮",
      roleName: "Mago (Mage)",
      spawnTime: "Permanente",
      respawnTime: "N/A",
      desc: "El centro geográfico del mapa. Permite limpiar las oleadas de esbirros rápidamente y rotar a los carriles laterales en ayuda de los aliados.",
      strategy: "Asignada a Magos (Kagura, Esmeralda). Su posicionamiento central les permite controlar la visión del río y responder a emboscadas en cualquier línea.",
      x: 230,
      y: 270
    },
    {
      id: "roaming",
      name: "Ruta de Roaming (Vagabundo / Río)",
      icon: "👟",
      roleIcon: "💖",
      roleName: "Soporte / Tanque",
      spawnTime: "Permanente",
      respawnTime: "N/A",
      desc: "El río y los arbustos que interconectan las líneas. El Roamer (Soporte o Tanque) no se ata a una línea, viaja constantemente para dar visión e iniciar peleas.",
      strategy: "Soportes (Angela) o Tanques (Tigreal) usan botas de roaming para no absorber oro/exp de las líneas y proveer utilidad global.",
      x: 200,
      y: 280
    },
    {
      id: "turrets_ally",
      name: "Torretas Defensivas (Defensas de Base)",
      icon: "🗼",
      roleIcon: "🛡️",
      roleName: "Tanque / Defensores",
      spawnTime: "Permanente",
      respawnTime: "N/A",
      desc: "Estructuras defensivas fijas a lo largo de las líneas que disparan proyectiles de daño físico destructivos a los enemigos. Cuentan con escudos que otorgan oro adicional en los primeros 5 minutos.",
      strategy: "Protege las torretas a toda costa. Nunca pelees debajo de una torreta enemiga a menos que tengas esbirros aliados absorbiendo los disparos.",
      x: 90,
      y: 410
    },
    {
      id: "gold_crab",
      name: "Cangrejo de Oro (Gold Crab / Jungla)",
      icon: "🦀",
      roleIcon: "🏹",
      roleName: "Tirador / Jungler",
      spawnTime: "0:45 Minutos",
      respawnTime: "2:00 Minutos",
      desc: "Monstruo de jungla menor situado en las esquinas del río cerca de la Línea de Oro. Otorga una pasiva de regeneración de oro continuo a quien lo elimine.",
      strategy: "Es un recurso altamente disputado por los tiradores de ambos equipos para maximizar su economía de items.",
      x: 420,
      y: 230
    },
    {
      id: "lithowanderer",
      name: "Caminante del Río (Lithowanderer / Río)",
      icon: "🦎",
      roleIcon: "🔮",
      roleName: "Mago / Soporte",
      spawnTime: "0:40 Minutos",
      respawnTime: "2:00 Minutos",
      desc: "Criatura neutral que camina por el río cerca de la línea media. Al ser derrotada, invoca un pequeño espíritu que sigue al asesino/mago curándolo y dándole velocidad en el río.",
      strategy: "Controlar el Caminante otorga una visión muy valiosa del río medio, ayudando a alertar sobre rotaciones enemigas tempranas.",
      x: 270,
      y: 210
    }
  ]
};

// Exportar datos
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { HEROES_DATA, ITEMS_DATA, ROLES_DATA, BATTLEFIELD_DATA };
}
