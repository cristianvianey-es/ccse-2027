// Banco oficial de 300 preguntas + explicaciones del Manual CCSE 2027 (Instituto Cervantes)
// Fuente: https://cervantes.org/sites/public/produccion/files/2026-12/Manual_CCSE_2027.pdf

export const TAREAS = {
  1: {
    id: 1,
    short: 'Tarea 1',
    name: 'Gobierno, legislación y participación ciudadana',
    examCount: 10,
    totalBank: 120,
    type: 'multiple',
  },
  2: {
    id: 2,
    short: 'Tarea 2',
    name: 'Derechos y deberes fundamentales',
    examCount: 3,
    totalBank: 36,
    type: 'vf',
  },
  3: {
    id: 3,
    short: 'Tarea 3',
    name: 'Organización territorial de España. Geografía física y política',
    examCount: 2,
    totalBank: 24,
    type: 'multiple',
  },
  4: {
    id: 4,
    short: 'Tarea 4',
    name: 'Cultura e historia de España',
    examCount: 3,
    totalBank: 36,
    type: 'multiple',
  },
  5: {
    id: 5,
    short: 'Tarea 5',
    name: 'Sociedad española',
    examCount: 7,
    totalBank: 84,
    type: 'multiple',
  },
};

export const OFFICIAL_EXAM_CONFIG = {
  totalQuestions: 25,
  passingScore: 15, // 60% mínimo para APTO
  durationSeconds: 45 * 60, // 45 minutos oficiales
  distribution: { 1: 10, 2: 3, 3: 2, 4: 3, 5: 7 },
};

export const QUESTIONS = [
  {
    "id": 1001,
    "tarea": 1,
    "question": "España es…",
    "options": {
      "a": "una monarquía parlamentaria.",
      "b": "una república federal.",
      "c": "una monarquía federal."
    },
    "answer": "a",
    "explanation": "La Constitución define a España como monarquía parlamentaria: el rey es el jefe del Estado (modera y representa), pero el Gobierno y las Cortes ejercen el poder político."
  },
  {
    "id": 1002,
    "tarea": 1,
    "question": "La ley fundamental de España se llama…",
    "options": {
      "a": "Constitución.",
      "b": "Ley básica.",
      "c": "Ordenamiento esencial."
    },
    "answer": "a",
    "explanation": "La Constitución de 1978 es la «ley de leyes» o norma suprema de España; de ella deriva todo el sistema jurídico y a ella se someten las demás leyes."
  },
  {
    "id": 1003,
    "tarea": 1,
    "question": "Según la Constitución española, la soberanía nacional reside en…",
    "options": {
      "a": "el pueblo español.",
      "b": "el Gobierno del Estado.",
      "c": "el Congreso de los Diputados."
    },
    "answer": "a",
    "explanation": "La Constitución establece que la soberanía nacional reside en el pueblo español, del que emanan todos los poderes del Estado (ejecutivo, legislativo y judicial)."
  },
  {
    "id": 1004,
    "tarea": 1,
    "question": "El Instituto de las Mujeres es…",
    "options": {
      "a": "una institución europea.",
      "b": "un organismo español.",
      "c": "una ONG."
    },
    "answer": "b",
    "explanation": "El Instituto de las Mujeres es un organismo oficial español dependiente de un ministerio, al igual que el INE, la DGT, el ICEX, la AEAT o el Instituto Cervantes."
  },
  {
    "id": 1005,
    "tarea": 1,
    "question": "¿Cuándo puedo hacer los trámites en la sede electrónica?",
    "options": {
      "a": "En cualquier horario.",
      "b": "Únicamente por la mañana.",
      "c": "De lunes a viernes."
    },
    "answer": "a",
    "explanation": "Las sedes electrónicas permiten hacer trámites en línea en cualquier momento del día, sin limitación de horario de oficina ni necesidad de desplazamientos."
  },
  {
    "id": 1006,
    "tarea": 1,
    "question": "El castellano o español es lengua oficial…",
    "options": {
      "a": "en toda España.",
      "b": "solo donde no hay otras lenguas.",
      "c": "en toda la península ibérica."
    },
    "answer": "a",
    "explanation": "Según la Constitución, el castellano es la lengua oficial en toda España; todos los españoles tienen el derecho de usarlo y el deber de conocerlo."
  },
  {
    "id": 1007,
    "tarea": 1,
    "question": "¿Cuál de estas fuerzas de seguridad es de ámbito autonómico?",
    "options": {
      "a": "Policía local.",
      "b": "Guardia Civil.",
      "c": "Policía Foral de Navarra."
    },
    "answer": "c",
    "explanation": "La Policía Foral actúa solo en Navarra. Otras policías autonómicas son la Ertzaintza (País Vasco), los Mossos d’Esquadra (Cataluña) y la Policía Canaria."
  },
  {
    "id": 1008,
    "tarea": 1,
    "question": "¿Qué fuerza de seguridad está en toda España?",
    "options": {
      "a": "La Policía Foral de Navarra.",
      "b": "El Cuerpo Nacional de Policía.",
      "c": "Los Mossos d’Esquadra."
    },
    "answer": "b",
    "explanation": "El Cuerpo Nacional de Policía y la Guardia Civil son fuerzas de seguridad estatales presentes en toda España, bajo el mando superior del ministro del Interior."
  },
  {
    "id": 1009,
    "tarea": 1,
    "question": "En la Constitución se establece la separación de poderes: el poder ejecutivo, el legislativo y el…",
    "options": {
      "a": "judicial.",
      "b": "informativo.",
      "c": "político."
    },
    "answer": "a",
    "explanation": "La Constitución garantiza la separación de tres poderes del Estado: ejecutivo (Gobierno), legislativo (Cortes Generales) y judicial (jueces y magistrados)."
  },
  {
    "id": 1010,
    "tarea": 1,
    "question": "La bandera de España debe utilizarse…",
    "options": {
      "a": "solo los días de fiesta oficial.",
      "b": "en todos los edificios públicos.",
      "c": "solo en actos del Gobierno español."
    },
    "answer": "b",
    "explanation": "La bandera de tres franjas (roja, amarilla y roja) debe usarse en todos los edificios públicos y actos oficiales, junto a la autonómica en cada comunidad."
  },
  {
    "id": 1011,
    "tarea": 1,
    "question": "¿Quién es el jefe del Estado en España?",
    "options": {
      "a": "El presidente del Gobierno.",
      "b": "El rey.",
      "c": "El ministro de Economía."
    },
    "answer": "b",
    "explanation": "El rey (actualmente Felipe VI) es el jefe del Estado y símbolo de su unidad; el presidente del Gobierno dirige el poder ejecutivo, no la jefatura del Estado."
  },
  {
    "id": 1012,
    "tarea": 1,
    "question": "La gestión de la sanidad es competencia…",
    "options": {
      "a": "del Estado.",
      "b": "de las comunidades autónomas.",
      "c": "de los ayuntamientos."
    },
    "answer": "b",
    "explanation": "Cada Estatuto de Autonomía recoge las competencias asumidas por su territorio; entre las más significativas destacan la gestión de la sanidad y la educación."
  },
  {
    "id": 1013,
    "tarea": 1,
    "question": "¿Quién fue el primer presidente del Gobierno de España en democracia?",
    "options": {
      "a": "Mariano Rajoy.",
      "b": "Adolfo Suárez.",
      "c": "José Luis Rodríguez Zapatero."
    },
    "answer": "b",
    "explanation": "Adolfo Suárez (UCD) gobernó entre 1979 y 1981 como primer presidente de la democracia tras aprobarse la Constitución de 1978; le sucedió Leopoldo Calvo-Sotelo."
  },
  {
    "id": 1014,
    "tarea": 1,
    "question": "¿Cuál de estos organismos se encarga de interpretar la Constitución?",
    "options": {
      "a": "El Poder Constitucional.",
      "b": "El Tribunal Constitucional.",
      "c": "El Consejo General del Poder Judicial."
    },
    "answer": "b",
    "explanation": "El Tribunal Constitucional es el órgano independiente encargado de interpretar la Constitución. No debe confundirse con el CGPJ, que gobierna a los jueces."
  },
  {
    "id": 1015,
    "tarea": 1,
    "question": "¿Quién modera el funcionamiento de las instituciones españolas?",
    "options": {
      "a": "El presidente del Gobierno.",
      "b": "El rey.",
      "c": "El director de la Real Academia Española."
    },
    "answer": "b",
    "explanation": "Como jefe del Estado, el rey actúa como mediador para garantizar el buen funcionamiento de las instituciones, sin dirigir la política del Gobierno."
  },
  {
    "id": 1016,
    "tarea": 1,
    "question": "¿Cómo se llama la cámara de representación territorial en España?",
    "options": {
      "a": "Senado.",
      "b": "Diputación permanente.",
      "c": "Congreso de los Diputados."
    },
    "answer": "a",
    "explanation": "Las Cortes Generales tienen dos cámaras: el Congreso representa al conjunto del pueblo y el Senado es la cámara de representación territorial."
  },
  {
    "id": 1017,
    "tarea": 1,
    "question": "¿Qué se necesita para hacer trámites por internet con la Administración?",
    "options": {
      "a": "Un pasaporte válido.",
      "b": "Una firma electrónica.",
      "c": "Una firma en papel."
    },
    "answer": "b",
    "explanation": "Para trámites en línea se requiere una firma electrónica (DNIe, certificado digital o Cl@ve), que aporta seguridad jurídica y equivale a la firma en papel."
  },
  {
    "id": 1018,
    "tarea": 1,
    "question": "¿Cómo se aprobó la Constitución?",
    "options": {
      "a": "Por imposición legal.",
      "b": "Por referéndum.",
      "c": "Por el Tribunal Constitucional."
    },
    "answer": "b",
    "explanation": "El pueblo español aprobó la Constitución mediante referéndum el 6 de diciembre de 1978, estableciendo el ordenamiento jurídico democrático actual."
  },
  {
    "id": 1019,
    "tarea": 1,
    "question": "¿Cómo se llama la ley más importante de cada comunidad autónoma?",
    "options": {
      "a": "Estatuto de Autonomía.",
      "b": "Normativa autonómica.",
      "c": "Ley de la comunidad."
    },
    "answer": "a",
    "explanation": "El Estatuto de Autonomía es la ley institucional básica de cada comunidad autónoma: fija su nombre, territorio, instituciones propias y competencias asumidas."
  },
  {
    "id": 1020,
    "tarea": 1,
    "question": "Las instalaciones culturales y deportivas públicas son competencia del…",
    "options": {
      "a": "Ayuntamiento.",
      "b": "Ministerio de Educación, Formación Profesional y Deportes.",
      "c": "Ministerio de Igualdad."
    },
    "answer": "a",
    "explanation": "Los ayuntamientos gestionan servicios locales como instalaciones culturales y deportivas, suministro de agua, alumbrado, urbanismo y patrimonio histórico."
  },
  {
    "id": 1021,
    "tarea": 1,
    "question": "¿Quién dirige la administración militar de España?",
    "options": {
      "a": "Los ayuntamientos.",
      "b": "El Gobierno.",
      "c": "Las Cortes Generales."
    },
    "answer": "b",
    "explanation": "El Gobierno, órgano superior del poder ejecutivo, dirige la política interior y exterior, la Administración civil y militar y la defensa del Estado."
  },
  {
    "id": 1022,
    "tarea": 1,
    "question": "¿Qué hay en las Islas Baleares, en vez de diputaciones?",
    "options": {
      "a": "Cabildos.",
      "b": "Consejos insulares.",
      "c": "Centros de diputados."
    },
    "answer": "b",
    "explanation": "El gobierno provincial varía en los archipiélagos: en las Islas Baleares existen consejos insulares, en Canarias hay cabildos y en la península, diputaciones."
  },
  {
    "id": 1023,
    "tarea": 1,
    "question": "¿Qué ciudad tiene más habitantes?",
    "options": {
      "a": "Sevilla.",
      "b": "Barcelona.",
      "c": "Zaragoza."
    },
    "answer": "b",
    "explanation": "Entre las diez ciudades más pobladas de España, Barcelona ocupa el 2.º lugar (tras Madrid), mientras que Sevilla es la 4.ª y Zaragoza la 5.ª."
  },
  {
    "id": 1024,
    "tarea": 1,
    "question": "Las Cortes Generales representan…",
    "options": {
      "a": "al pueblo español.",
      "b": "a los partidos políticos.",
      "c": "a los ministros."
    },
    "answer": "a",
    "explanation": "Las Cortes Generales (Congreso y Senado) constituyen el Parlamento español y representan al pueblo español, del que emana la soberanía nacional."
  },
  {
    "id": 1025,
    "tarea": 1,
    "question": "El Congreso de los Diputados y el Senado constituyen el poder…",
    "options": {
      "a": "ejecutivo.",
      "b": "legislativo.",
      "c": "judicial."
    },
    "answer": "b",
    "explanation": "Las Cortes Generales, formadas por el Congreso de los Diputados y el Senado, ejercen el poder legislativo: elaboran y aprueban las leyes y los presupuestos."
  },
  {
    "id": 1026,
    "tarea": 1,
    "question": "¿Cómo pueden los ciudadanos proponer nuevas leyes al Congreso?",
    "options": {
      "a": "Con el apoyo de 500 000 ciudadanos.",
      "b": "Solicitándolo al rey.",
      "c": "Creando una asociación."
    },
    "answer": "a",
    "explanation": "Además del Gobierno, las Cortes o las autonomías, la ciudadanía puede presentar una proposición de ley reuniendo el apoyo de un mínimo de 500 000 ciudadanos."
  },
  {
    "id": 1027,
    "tarea": 1,
    "question": "¿Cuántas comunidades autónomas hay en España?",
    "options": {
      "a": "8.",
      "b": "17.",
      "c": "25."
    },
    "answer": "b",
    "explanation": "España se organiza territorialmente en 17 comunidades autónomas y 2 ciudades autónomas (Ceuta y Melilla), además de 50 provincias y 8132 municipios."
  },
  {
    "id": 1028,
    "tarea": 1,
    "question": "Los colores de la bandera española son…",
    "options": {
      "a": "blanco y rojo.",
      "b": "rojo y amarillo.",
      "c": "amarillo y blanco."
    },
    "answer": "b",
    "explanation": "La bandera oficial de España tiene tres franjas de colores rojo, amarillo y rojo, y simboliza la unidad del Estado en sus edificios y actos oficiales."
  },
  {
    "id": 1029,
    "tarea": 1,
    "question": "¿Dónde está la sede del Gobierno de España?",
    "options": {
      "a": "En Madrid.",
      "b": "En Barcelona.",
      "c": "En Sevilla."
    },
    "answer": "a",
    "explanation": "La sede del Gobierno de España está en Madrid, capital del país desde mediados del siglo XVI (tras haberlo sido previamente Valladolid y Toledo)."
  },
  {
    "id": 1030,
    "tarea": 1,
    "question": "La bandera azul con 12 estrellas amarillas en círculo es la bandera…",
    "options": {
      "a": "de la Unión Europea.",
      "b": "del Parlamento Europeo.",
      "c": "de la Comisión de Europa."
    },
    "answer": "a",
    "explanation": "La bandera de la Unión Europea es azul con 12 estrellas amarillas dispuestas en círculo; España pertenece a la UE desde el 1 de enero de 1986."
  },
  {
    "id": 1031,
    "tarea": 1,
    "question": "En las elecciones municiales se vota a…",
    "options": {
      "a": "alcaldes y concejales",
      "b": "ministros y ministras.",
      "c": "diputados y senadores."
    },
    "answer": "a",
    "explanation": "En las elecciones municipales se elige a los concejales del ayuntamiento y al alcalde; diputados y senadores se eligen en las elecciones generales."
  },
  {
    "id": 1032,
    "tarea": 1,
    "question": "¿Qué lengua es oficial en el País Vasco?",
    "options": {
      "a": "El bable.",
      "b": "El aragonés.",
      "c": "El euskera."
    },
    "answer": "c",
    "explanation": "En el País Vasco y en Navarra el vasco o euskera es lengua cooficial junto al castellano. Su normativa lingüística la regula Euskaltzaindia."
  },
  {
    "id": 1033,
    "tarea": 1,
    "question": "Todos los españoles tienen el deber de conocer la lengua…",
    "options": {
      "a": "autonómica del Estado.",
      "b": "oficial del Estado.",
      "c": "local del Estado."
    },
    "answer": "b",
    "explanation": "La Constitución establece que todos los españoles tienen el derecho de usar la lengua oficial del Estado (el castellano) y el deber de conocerla."
  },
  {
    "id": 1034,
    "tarea": 1,
    "question": "El aranés es una lengua cooficial que se habla en…",
    "options": {
      "a": "Cataluña.",
      "b": "La Rioja.",
      "c": "Aragón."
    },
    "answer": "a",
    "explanation": "En Cataluña son cooficiales el catalán y el aranés, además del castellano, lengua oficial común en todo el territorio de España."
  },
  {
    "id": 1035,
    "tarea": 1,
    "question": "Las instituciones de una comunidad autónoma son: el consejo de gobierno, el presidente y…",
    "options": {
      "a": "el ayuntamiento.",
      "b": "la asamblea legislativa.",
      "c": "la delegación de gobierno."
    },
    "answer": "b",
    "explanation": "Cada comunidad autónoma cuenta con tres instituciones propias: la asamblea legislativa (parlamento autonómico), el consejo de gobierno y el presidente."
  },
  {
    "id": 1036,
    "tarea": 1,
    "question": "¿Cuál de estas opciones es una lengua cooficial en alguna comunidad autónoma?",
    "options": {
      "a": "El gallego.",
      "b": "El aragonés.",
      "c": "El murciano."
    },
    "answer": "a",
    "explanation": "El gallego es lengua cooficial en Galicia junto al castellano. Las demás cooficiales son catalán, valenciano, euskera y aranés."
  },
  {
    "id": 1037,
    "tarea": 1,
    "question": "¿Qué institución tiene como fin la promoción de la enseñanza de la lengua española y la difusión de la cultura en español?",
    "options": {
      "a": "El Instituto Nacional de Administración Pública.",
      "b": "El Instituto Nacional de Estadística.",
      "c": "El Instituto Cervantes."
    },
    "answer": "c",
    "explanation": "El Instituto Cervantes promueve la enseñanza del español y difunde la cultura en español, además de elaborar manuales y pruebas oficiales como el CCSE."
  },
  {
    "id": 1038,
    "tarea": 1,
    "question": "¿Qué institución regula las normas de la lengua española?",
    "options": {
      "a": "El Institut Ramon Llull.",
      "b": "El Instituto Cervantes.",
      "c": "La Real Academia Española."
    },
    "answer": "c",
    "explanation": "La Real Academia Española (RAE) regula y normaliza la lengua española, mientras que el Instituto Cervantes se dedica a su promoción y enseñanza."
  },
  {
    "id": 1039,
    "tarea": 1,
    "question": "¿Dónde vive el presidente del Gobierno?",
    "options": {
      "a": "En el Palacio Real.",
      "b": "En el Palacio de la Zarzuela.",
      "c": "En el Palacio de la Moncloa."
    },
    "answer": "c",
    "explanation": "El presidente del Gobierno reside oficialmente en el Palacio de la Moncloa (Madrid); el rey vive en el Palacio de la Zarzuela y su sede oficial es el Palacio Real."
  },
  {
    "id": 1040,
    "tarea": 1,
    "question": "¿Cuál de los siguientes cuerpos forma parte de las Fuerzas Armadas de España?",
    "options": {
      "a": "La Policía Foral.",
      "b": "La Guardia Civil.",
      "c": "El Ejército del Aire."
    },
    "answer": "c",
    "explanation": "Las Fuerzas Armadas españolas están compuestas por tres ejércitos: Ejército de Tierra, Ejército del Aire y Armada; la Guardia Civil es fuerza de seguridad."
  },
  {
    "id": 1041,
    "tarea": 1,
    "question": "¿Quiénes forman parte del Gobierno?",
    "options": {
      "a": "Los ministros.",
      "b": "Los concejales.",
      "c": "Los alcaldes."
    },
    "answer": "a",
    "explanation": "El Gobierno está formado por el presidente, uno o varios vicepresidentes y los ministros. Alcaldes y concejales pertenecen a la administración municipal."
  },
  {
    "id": 1042,
    "tarea": 1,
    "question": "España es un…",
    "options": {
      "a": "estado social y democrático de Derecho.",
      "b": "estado libre asociado.",
      "c": "estado confederado."
    },
    "answer": "a",
    "explanation": "La Constitución define a España como un Estado social y democrático de Derecho, con monarquía parlamentaria como forma política."
  },
  {
    "id": 1043,
    "tarea": 1,
    "question": "¿Cuál de las siguientes siglas corresponde a un partido político?",
    "options": {
      "a": "PP.",
      "b": "PIB.",
      "c": "UE."
    },
    "answer": "a",
    "explanation": "PP significa Partido Popular, una de las tres formaciones que han gobernado España desde 1979. PIB (indicador económico) y UE (Unión Europea) no son partidos."
  },
  {
    "id": 1044,
    "tarea": 1,
    "question": "¿Qué título tiene la futura reina, hija del rey?",
    "options": {
      "a": "Princesa de Asturias.",
      "b": "Princesa de Aragón.",
      "c": "Duquesa de Alba."
    },
    "answer": "a",
    "explanation": "El heredero o heredera de la Corona lleva el título de Príncipe o Princesa de Asturias; en España pueden reinar tanto hombres como mujeres."
  },
  {
    "id": 1045,
    "tarea": 1,
    "question": "¿Con qué rey se restaura la democracia en España después del régimen de Franco?",
    "options": {
      "a": "Con Carlos III.",
      "b": "Con Alfonso XIII.",
      "c": "Con Juan Carlos I."
    },
    "answer": "c",
    "explanation": "Juan Carlos I reinó de 1975 a 2014; durante su reinado impulsó el proceso hacia la democracia y España se integró en la Unión Europea."
  },
  {
    "id": 1046,
    "tarea": 1,
    "question": "¿En qué año se aprobó la Constitución española?",
    "options": {
      "a": "En 1957.",
      "b": "En 1978.",
      "c": "En 2001."
    },
    "answer": "b",
    "explanation": "La Constitución española vigente fue aprobada por los españoles en referéndum el 6 de diciembre de 1978."
  },
  {
    "id": 1047,
    "tarea": 1,
    "question": "¿Cuántas comunidades autónomas tienen su propia bandera?",
    "options": {
      "a": "Ninguna.",
      "b": "Todas.",
      "c": "Las que tienen una lengua cooficial."
    },
    "answer": "b",
    "explanation": "Las 17 comunidades autónomas tienen su propia bandera oficial, la cual debe utilizarse junto a la española en sus edificios públicos y actos oficiales."
  },
  {
    "id": 1048,
    "tarea": 1,
    "question": "¿Qué organismo oficial atiende las quejas de los ciudadanos por el mal funcionamiento de las administraciones?",
    "options": {
      "a": "La Oficina de Atención al Consumidor.",
      "b": "La Policía Nacional.",
      "c": "El Defensor del Pueblo."
    },
    "answer": "c",
    "explanation": "El Defensor del Pueblo protege los derechos fundamentales y atiende gratis las quejas ciudadanas por actuaciones irregulares de la Administración pública."
  },
  {
    "id": 1049,
    "tarea": 1,
    "question": "¿Qué lugar ocupa España entre los países de la Unión Europea por su extensión?",
    "options": {
      "a": "El primero.",
      "b": "El tercero.",
      "c": "El segundo."
    },
    "answer": "c",
    "explanation": "Con 505 944 km² de superficie, España es el segundo país más extenso de la Unión Europea y el cuarto más poblado (tras Alemania, Francia e Italia)."
  },
  {
    "id": 1050,
    "tarea": 1,
    "question": "¿A cuál de las siguientes organizaciones internacionales pertenece España?",
    "options": {
      "a": "Comunidad de Estados Independientes (CEI).",
      "b": "Fondo Monetario Internacional (FMI).",
      "c": "Unión Económica Euroasiática (UEE)."
    },
    "answer": "b",
    "explanation": "España pertenece a organizaciones internacionales como el FMI, el Banco Mundial, la ONU, la OTAN, el Consejo de Europa y la Unión Europea."
  },
  {
    "id": 1051,
    "tarea": 1,
    "question": "En la organización de la Administración se distinguen tres niveles: central, autonómica y…",
    "options": {
      "a": "estatal.",
      "b": "regional.",
      "c": "local."
    },
    "answer": "c",
    "explanation": "La Administración pública española se organiza en tres niveles: central (Estado), autonómica (comunidades autónomas) y local (provincias y municipios)."
  },
  {
    "id": 1052,
    "tarea": 1,
    "question": "El poder legislativo corresponde...",
    "options": {
      "a": "al presidente y los ministros.",
      "b": "a los jueces y magistrados.",
      "c": "a los diputados y senadores."
    },
    "answer": "c",
    "explanation": "El poder legislativo corresponde a las Cortes Generales, formadas por diputados y senadores, quienes debaten y aprueban las leyes y controlan al Gobierno."
  },
  {
    "id": 1053,
    "tarea": 1,
    "question": "¿Dónde vive el rey?",
    "options": {
      "a": "En el Palacio de la Moneda.",
      "b": "En el Palacio de la Zarzuela.",
      "c": "En el Palacio de la Moncloa."
    },
    "answer": "b",
    "explanation": "El rey vive en el Palacio de la Zarzuela, aunque su residencia oficial protocolaria es el Palacio Real (el presidente del Gobierno vive en la Moncloa)."
  },
  {
    "id": 1054,
    "tarea": 1,
    "question": "El nombre oficial del parlamento español es…",
    "options": {
      "a": "Cortes Generales.",
      "b": "Congreso de los Diputados.",
      "c": "Senado."
    },
    "answer": "a",
    "explanation": "El Parlamento español se denomina oficialmente Cortes Generales; representa al pueblo y está formado por el Congreso de los Diputados y el Senado."
  },
  {
    "id": 1055,
    "tarea": 1,
    "question": "El Instituto de Comercio Exterior de España, el Instituto de las Mujeres y la Dirección General de Tráfico…",
    "options": {
      "a": "son organismos autónomos.",
      "b": "dependen de ministerios.",
      "c": "son organismos internacionales."
    },
    "answer": "b",
    "explanation": "Organismos como el ICEX, el Instituto de las Mujeres, la DGT, el INE o la AEAT forman parte de la Administración española y pertenecen a distintos ministerios."
  },
  {
    "id": 1056,
    "tarea": 1,
    "question": "¿Quién puede reinar en España?",
    "options": {
      "a": "Solo los hombres.",
      "b": "Solo las mujeres.",
      "c": "Tanto los hombres como las mujeres."
    },
    "answer": "c",
    "explanation": "En España la Corona es hereditaria y permite reinar tanto a hombres como a mujeres; el heredero o heredera ostenta el título de Príncipe o Princesa de Asturias."
  },
  {
    "id": 1057,
    "tarea": 1,
    "question": "El Tribunal de Cuentas depende…",
    "options": {
      "a": "de la Presidencia del Gobierno.",
      "b": "de las Cortes Generales.",
      "c": "del Ministerio de Hacienda."
    },
    "answer": "b",
    "explanation": "El Tribunal de Cuentas controla las finanzas públicas y la contabilidad de los partidos políticos; tanto él como el Defensor del Pueblo dependen de las Cortes."
  },
  {
    "id": 1058,
    "tarea": 1,
    "question": "¿Quién es la tercera autoridad del Estado, después del rey y el presidente del Gobierno?",
    "options": {
      "a": "El presidente del Senado.",
      "b": "El ministro de Economía.",
      "c": "El presidente del Congreso de los Diputados."
    },
    "answer": "c",
    "explanation": "El protocolo institucional sitúa al presidente del Congreso de los Diputados como la tercera autoridad del Estado español, tras el rey y el presidente del Gobierno."
  },
  {
    "id": 1059,
    "tarea": 1,
    "question": "¿Qué lengua cooficial se habla en las Islas Baleares?",
    "options": {
      "a": "Gallego.",
      "b": "Catalán.",
      "c": "Euskera."
    },
    "answer": "b",
    "explanation": "En las Islas Baleares el catalán es lengua cooficial junto al castellano; su promoción corresponde al Institut d'Estudis Baleàrics."
  },
  {
    "id": 1060,
    "tarea": 1,
    "question": "La Constitución defiende valores tales como la libertad, la igualdad, el pluralismo político y…",
    "options": {
      "a": "la justicia.",
      "b": "la solidaridad.",
      "c": "la fraternidad."
    },
    "answer": "a",
    "explanation": "España tiene como valores superiores de su sistema constitucional la libertad, la justicia, la igualdad y el pluralismo político."
  },
  {
    "id": 1061,
    "tarea": 1,
    "question": "Cuando una ley ya está aprobada, ¿qué necesita para poder aplicarse?",
    "options": {
      "a": "Nada.",
      "b": "Normas que la desarrollen.",
      "c": "Ser revisada por el Parlamento."
    },
    "answer": "b",
    "explanation": "Una vez aprobadas por las Cortes, las leyes necesitan desarrollarse mediante reglamentos u órdenes ministeriales del Gobierno para poder aplicarse."
  },
  {
    "id": 1062,
    "tarea": 1,
    "question": "¿Cuál es la población actual de España?",
    "options": {
      "a": "Alrededor de 40 millones.",
      "b": "Alrededor de 50 millones.",
      "c": "Alrededor de 60 millones."
    },
    "answer": "b",
    "explanation": "En 2025 España superó los 49 millones de habitantes (alrededor de 50 millones), situándose como el cuarto país más poblado de la Unión Europea."
  },
  {
    "id": 1063,
    "tarea": 1,
    "question": "¿Cuál de estos es un órgano consultivo del Gobierno de España?",
    "options": {
      "a": "El Parlamento Europeo.",
      "b": "El Consejo de Estado.",
      "c": "El Tribunal Constitucional."
    },
    "answer": "b",
    "explanation": "Son órganos consultivos del Gobierno de España el Consejo de Estado y el Consejo Económico y Social."
  },
  {
    "id": 1064,
    "tarea": 1,
    "question": "¿Quién dirige la política interior y exterior de España?",
    "options": {
      "a": "El rey.",
      "b": "El Gobierno.",
      "c": "El Congreso de los Diputados."
    },
    "answer": "b",
    "explanation": "Como órgano superior del poder ejecutivo, el Gobierno dirige la política interior y exterior, la Administración civil y militar y la defensa del Estado."
  },
  {
    "id": 1065,
    "tarea": 1,
    "question": "El Defensor del Pueblo depende…",
    "options": {
      "a": "del Consejo de Ministros.",
      "b": "del Tribunal de Cuentas.",
      "c": "de las Cortes Generales."
    },
    "answer": "c",
    "explanation": "El Defensor del Pueblo depende de las Cortes Generales (que lo eligen por cinco años), aunque actúa con independencia sin recibir órdenes de ninguna autoridad."
  },
  {
    "id": 1066,
    "tarea": 1,
    "question": "El Instituto Etxepare se encarga de la promoción y la enseñanza del…",
    "options": {
      "a": "euskera y la cultura vasca.",
      "b": "bable y la cultura asturiana.",
      "c": "gallego y la cultura galaica."
    },
    "answer": "a",
    "explanation": "El Instituto Vasco Etxepare difunde el euskera y la cultura vasca; la normalización lingüística del euskera corresponde a Euskaltzaindia."
  },
  {
    "id": 1067,
    "tarea": 1,
    "question": "¿Cuál de estas ciudades se encuentra entre las 10 más pobladas de España?",
    "options": {
      "a": "Cádiz.",
      "b": "Málaga.",
      "c": "Albacete."
    },
    "answer": "b",
    "explanation": "Málaga es la 6.ª ciudad más poblada de España (tras Madrid, Barcelona, Valencia, Sevilla y Zaragoza); Cádiz y Albacete no están entre las diez primeras."
  },
  {
    "id": 1068,
    "tarea": 1,
    "question": "¿Quién puede realizar trámites en línea ante la Administración Pública?",
    "options": {
      "a": "Jueces y magistrados.",
      "b": "Cualquier ciudadano.",
      "c": "Abogados colegiados."
    },
    "answer": "b",
    "explanation": "Cualquier ciudadano puede realizar trámites en línea (pagar tasas, pedir certificados o consultar expedientes) en la sede electrónica con identidad digital."
  },
  {
    "id": 1069,
    "tarea": 1,
    "question": "¿Cómo se llama el rey de España?",
    "options": {
      "a": "Juan Carlos I.",
      "b": "Felipe VI.",
      "c": "Alfonso XIII."
    },
    "answer": "b",
    "explanation": "Felipe VI fue proclamado rey de España el 19 de junio de 2014, sucediendo a su padre Juan Carlos I (que reinó desde 1975 hasta 2014)."
  },
  {
    "id": 1070,
    "tarea": 1,
    "question": "¿Cómo se llama el órgano de gobierno de los jueces y magistrados?",
    "options": {
      "a": "Tribunal Supremo.",
      "b": "Consejo General del Poder Judicial.",
      "c": "Consejo de Estado."
    },
    "answer": "b",
    "explanation": "El Consejo General del Poder Judicial (CGPJ) es el órgano autónomo de gobierno de los jueces y sirve para garantizar la independencia de jueces y tribunales."
  },
  {
    "id": 1071,
    "tarea": 1,
    "question": "¿Quién aprueba los presupuestos generales del Estado?",
    "options": {
      "a": "Las Cortes Generales.",
      "b": "El Tribunal de Cuentas.",
      "c": "El Gobierno de España."
    },
    "answer": "a",
    "explanation": "Las Cortes Generales (Congreso y Senado) tienen entre sus funciones principales elaborar y aprobar las leyes y los Presupuestos generales del Estado."
  },
  {
    "id": 1072,
    "tarea": 1,
    "question": "La Constitución española es…",
    "options": {
      "a": "la ley fundamental.",
      "b": "parte de otra ley.",
      "c": "una ley secundaria."
    },
    "answer": "a",
    "explanation": "La Constitución de 1978 es la ley fundamental o «ley de leyes» de España, a partir de la cual se ordena todo el sistema jurídico español."
  },
  {
    "id": 1073,
    "tarea": 1,
    "question": "Las Cortes Generales están compuestas por el Senado y…",
    "options": {
      "a": "el Congreso de los Diputados.",
      "b": "el Tribunal Supremo.",
      "c": "el Consejo de Estado."
    },
    "answer": "a",
    "explanation": "Las Cortes Generales (Parlamento español) están integradas por dos cámaras: el Congreso de los Diputados (350 miembros) y el Senado (266 senadores)."
  },
  {
    "id": 1074,
    "tarea": 1,
    "question": "¿Quién elabora las leyes?",
    "options": {
      "a": "El poder ejecutivo.",
      "b": "El poder legislativo.",
      "c": "El poder judicial."
    },
    "answer": "b",
    "explanation": "Según la separación de poderes, el poder legislativo (Cortes Generales) elabora, debate y aprueba las leyes; el ejecutivo gobierna y el judicial juzga."
  },
  {
    "id": 1075,
    "tarea": 1,
    "question": "La defensa de la integridad territorial de España corresponde a…",
    "options": {
      "a": "la Policía Nacional y la Guardia Civil.",
      "b": "las Fuerzas Armadas.",
      "c": "la Policía Nacional y las policías autonómicas."
    },
    "answer": "b",
    "explanation": "Las Fuerzas Armadas tienen como misión garantizar la independencia de España y defender su integridad territorial y el orden constitucional."
  },
  {
    "id": 1076,
    "tarea": 1,
    "question": "El Ejército español participa desde 1989 en misiones de paz de la…",
    "options": {
      "a": "Organización de Estados Iberoamericanos (OEI).",
      "b": "Unión Europea Occidental (UEO).",
      "c": "Organización de las Naciones Unidas (ONU)."
    },
    "answer": "c",
    "explanation": "Entre sus acciones internacionales, las Fuerzas Armadas españolas participan desde 1989 en misiones de paz de la Organización de las Naciones Unidas (ONU)."
  },
  {
    "id": 1077,
    "tarea": 1,
    "question": "¿Quién vigila puertos y aeropuertos, fronteras y costas?",
    "options": {
      "a": "La Guardia Civil.",
      "b": "La Policía local.",
      "c": "La Policía Nacional."
    },
    "answer": "a",
    "explanation": "La Guardia Civil vigila vías interurbanas, puertos, aeropuertos, fronteras y costas; la Policía Nacional expide documentos y controla fronteras y extranjería."
  },
  {
    "id": 1078,
    "tarea": 1,
    "question": "¿Quién hace el control de pasaportes en las fronteras de España?",
    "options": {
      "a": "La Guardia Civil.",
      "b": "La Policía local.",
      "c": "La Policía Nacional."
    },
    "answer": "c",
    "explanation": "La Policía Nacional controla la entrada y salida del territorio (pasaportes), además de expedir el DNI y tramitar permisos y documentos de extranjería."
  },
  {
    "id": 1079,
    "tarea": 1,
    "question": "¿Cuál de los siguientes políticos ha sido presidente del Gobierno en España?",
    "options": {
      "a": "Manuel Fraga.",
      "b": "José María Aznar.",
      "c": "Yolanda Díaz."
    },
    "answer": "b",
    "explanation": "José María Aznar (PP) presidió el Gobierno entre 1996 y 2004; es uno de los siete presidentes de la democracia recogidos entre 1979 y 2026."
  },
  {
    "id": 1080,
    "tarea": 1,
    "question": "¿Cómo se llama la policía autonómica de Cataluña?",
    "options": {
      "a": "Guardia Civil.",
      "b": "Ertzaintza.",
      "c": "Mossos d'Esquadra."
    },
    "answer": "c",
    "explanation": "Los Mossos d’Esquadra son la policía autonómica de Cataluña; en el País Vasco actúa la Ertzaintza y en Navarra, la Policía Foral."
  },
  {
    "id": 1081,
    "tarea": 1,
    "question": "¿Cómo se llama la policía autonómica del País Vasco?",
    "options": {
      "a": "Ertzaintza.",
      "b": "Guardia Civil.",
      "c": "Mossos d'Esquadra."
    },
    "answer": "a",
    "explanation": "La Ertzaintza es la policía de ámbito autonómico del País Vasco; en Cataluña operan los Mossos d’Esquadra y la Guardia Civil tiene ámbito nacional."
  },
  {
    "id": 1082,
    "tarea": 1,
    "question": "¿Desde qué año es rey Felipe VI?",
    "options": {
      "a": "Desde 1975.",
      "b": "Desde 2014.",
      "c": "Desde 2020."
    },
    "answer": "b",
    "explanation": "Felipe VI fue proclamado rey el 19 de junio de 2014, tras concluir el reinado de Juan Carlos I (iniciado en noviembre de 1975)."
  },
  {
    "id": 1083,
    "tarea": 1,
    "question": "¿Quién regula el tráfico en los pueblos y ciudades?",
    "options": {
      "a": "La Guardia Civil.",
      "b": "Protección Civil.",
      "c": "La Policía Local."
    },
    "answer": "c",
    "explanation": "La Policía Local (ámbito municipal) regula el tráfico en pueblos y ciudades, protege a las autoridades locales y presta auxilio en accidentes."
  },
  {
    "id": 1084,
    "tarea": 1,
    "question": "¿Quién puede presentar una queja al Defensor del Pueblo?",
    "options": {
      "a": "Solo los ciudadanos legalmente residentes.",
      "b": "Solo los españoles mayores de 18 años.",
      "c": "Todos los ciudadanos, españoles o extranjeros."
    },
    "answer": "c",
    "explanation": "Cualquier ciudadano (español o extranjero) puede presentar gratuitamente una queja al Defensor del Pueblo para investigar irregularidades administrativas."
  },
  {
    "id": 1085,
    "tarea": 1,
    "question": "En España el voto en las elecciones es…",
    "options": {
      "a": "un derecho.",
      "b": "un deber.",
      "c": "una obligación."
    },
    "answer": "a",
    "explanation": "La Constitución establece el voto como un derecho de todos los españoles mayores de 18 años mediante sufragio universal, libre, igual, directo y secreto."
  },
  {
    "id": 1086,
    "tarea": 1,
    "question": "¿Quién vigila el tráfico en las carreteras?",
    "options": {
      "a": "La Guardia Civil.",
      "b": "La Policía Nacional.",
      "c": "El Ejército de Tierra."
    },
    "answer": "a",
    "explanation": "La Guardia Civil vigila el tráfico en las vías públicas interurbanas (carreteras), mientras que la Policía Local regula el tráfico en pueblos y ciudades."
  },
  {
    "id": 1087,
    "tarea": 1,
    "question": "¿Qué organismo se encarga de recaudar los impuestos?",
    "options": {
      "a": "El Tribunal de Cuentas.",
      "b": "La Agencia Tributaria.",
      "c": "El Consejo Económico y Social."
    },
    "answer": "b",
    "explanation": "La Agencia Tributaria (AEAT), dependiente del Ministerio de Hacienda, recauda los impuestos para sostener el gasto público y aplica el sistema tributario."
  },
  {
    "id": 1088,
    "tarea": 1,
    "question": "¿Dónde se publican las leyes nacionales?",
    "options": {
      "a": "En el boletín del Instituto Nacional de Estadística (INE).",
      "b": "En el Portal de la Administración Electrónica (PAe).",
      "c": "En el Boletín Oficial del Estado (BOE)."
    },
    "answer": "c",
    "explanation": "El Boletín Oficial del Estado (BOE) es el medio oficial con que el Gobierno informa y publica las leyes nacionales, decretos y nombramientos."
  },
  {
    "id": 1089,
    "tarea": 1,
    "question": "¿Cómo se llaman los órganos de gobierno que solo existen en Canarias?",
    "options": {
      "a": "Cabildos.",
      "b": "Consejos insulares.",
      "c": "Diputaciones."
    },
    "answer": "a",
    "explanation": "El gobierno provincial varía según el territorio: en Canarias existen los cabildos, en Baleares los consejos insulares y en el resto las diputaciones."
  },
  {
    "id": 1090,
    "tarea": 1,
    "question": "¿Cuál de estos trámites administrativos puede realizarse en la sede electrónica?",
    "options": {
      "a": "Tramitar el DNI.",
      "b": "Renovar el pasaporte.",
      "c": "Pagar los impuestos."
    },
    "answer": "c",
    "explanation": "En la sede electrónica pueden pagarse impuestos o pedir certificados; en cambio, la expedición del DNI y del pasaporte corresponde a la Policía Nacional."
  },
  {
    "id": 1091,
    "tarea": 1,
    "question": "¿Cuál es el número de teléfono de información de la Administración General del Estado?",
    "options": {
      "a": "010.",
      "b": "060.",
      "c": "091."
    },
    "answer": "b",
    "explanation": "El 060 es el número oficial de atención telefónica de información de la Administración General del Estado para orientar a los ciudadanos."
  },
  {
    "id": 1092,
    "tarea": 1,
    "question": "España está organizada en…",
    "options": {
      "a": "cantones.",
      "b": "comunidades autónomas.",
      "c": "estados federales."
    },
    "answer": "b",
    "explanation": "Desde la Constitución de 1978, España se organiza territorialmente en 17 comunidades autónomas (y 2 ciudades autónomas), 50 provincias y 8132 municipios."
  },
  {
    "id": 1093,
    "tarea": 1,
    "question": "¿Cuántos partidos políticos hay en España?",
    "options": {
      "a": "Ninguno.",
      "b": "Uno.",
      "c": "Muchos."
    },
    "answer": "c",
    "explanation": "España cuenta con un sistema pluripartidista: los ciudadanos pueden elegir entre muchos partidos políticos en elecciones nacionales, autonómicas y locales."
  },
  {
    "id": 1094,
    "tarea": 1,
    "question": "¿Dónde se vota para elegir al presidente del Gobierno?",
    "options": {
      "a": "En el Palacio de la Moncloa.",
      "b": "En el Congreso de los Diputados.",
      "c": "En el Senado."
    },
    "answer": "b",
    "explanation": "La investidura del presidente del Gobierno (a propuesta del rey) se vota en el Congreso de los Diputados, donde también se debaten mociones de censura."
  },
  {
    "id": 1095,
    "tarea": 1,
    "question": "¿Quién tiene el mando supremo de las Fuerzas Armadas?",
    "options": {
      "a": "El rey.",
      "b": "El presidente del Gobierno.",
      "c": "El ministro de Defensa."
    },
    "answer": "a",
    "explanation": "La Constitución otorga al rey el mando supremo de las Fuerzas Armadas, aunque su dirección política y administrativa corresponde al Ministerio de Defensa."
  },
  {
    "id": 1096,
    "tarea": 1,
    "question": "¿Quién es el representante del Estado en una comunidad autónoma?",
    "options": {
      "a": "El presidente de la comunidad autónoma.",
      "b": "El delegado del Gobierno.",
      "c": "El presidente de la Asamblea autonómica."
    },
    "answer": "b",
    "explanation": "El delegado del Gobierno representa al Estado en cada comunidad autónoma, supervisa la administración estatal y coopera con el gobierno autonómico."
  },
  {
    "id": 1097,
    "tarea": 1,
    "question": "¿Cuántas provincias hay en España?",
    "options": {
      "a": "45.",
      "b": "50.",
      "c": "55."
    },
    "answer": "b",
    "explanation": "España se divide en 50 provincias, a las que hay que sumar las dos ciudades autónomas de Ceuta y Melilla."
  },
  {
    "id": 1098,
    "tarea": 1,
    "question": "La enseñanza de las lenguas cooficiales es competencia…",
    "options": {
      "a": "del Estado.",
      "b": "de la comunidad autónoma.",
      "c": "de la provincia."
    },
    "answer": "b",
    "explanation": "La enseñanza de las lenguas cooficiales (catalán, valenciano, gallego, euskera y aranés) es competencia de cada comunidad autónoma."
  },
  {
    "id": 1099,
    "tarea": 1,
    "question": "El poder ejecutivo corresponde…",
    "options": {
      "a": "al Gobierno del Estado.",
      "b": "al Congreso y al Senado.",
      "c": "a los jueces y magistrados."
    },
    "answer": "a",
    "explanation": "El poder ejecutivo corresponde al Gobierno del Estado (presidente, vicepresidentes y ministros); Cortes y jueces ejercen el legislativo y el judicial."
  },
  {
    "id": 1100,
    "tarea": 1,
    "question": "¿Cuántas cámaras hay en el Parlamento español?",
    "options": {
      "a": "Una.",
      "b": "Dos.",
      "c": "Tres."
    },
    "answer": "b",
    "explanation": "El Parlamento español (Cortes Generales) consta de dos cámaras: el Congreso de los Diputados y el Senado."
  },
  {
    "id": 1101,
    "tarea": 1,
    "question": "El suministro de agua y el alumbrado de las ciudades es competencia…",
    "options": {
      "a": "del ayuntamiento.",
      "b": "del Gobierno autonómico.",
      "c": "del Ministerio de Obras Públicas y Urbanismo."
    },
    "answer": "a",
    "explanation": "Los ayuntamientos gestionan servicios municipales básicos como el suministro de agua, el alumbrado, el urbanismo, el medio ambiente y el patrimonio local."
  },
  {
    "id": 1102,
    "tarea": 1,
    "question": "En materias como nacionalidad, inmigración, emigración o extranjería solo tiene competencia…",
    "options": {
      "a": "el Estado.",
      "b": "las comunidades autónomas.",
      "c": "los ayuntamientos."
    },
    "answer": "a",
    "explanation": "La Constitución atribuye al Estado la competencia exclusiva sobre nacionalidad, extranjería, inmigración, relaciones internacionales y justicia."
  },
  {
    "id": 1103,
    "tarea": 1,
    "question": "¿Cuántas mujeres han sido presidentas de Gobierno en España?",
    "options": {
      "a": "Ninguna.",
      "b": "Una.",
      "c": "Dos."
    },
    "answer": "a",
    "explanation": "Entre 1979 y 2026 todos los presidentes del Gobierno han sido hombres (Suárez, Calvo-Sotelo, González, Aznar, Zapatero, Rajoy y Sánchez); ninguna mujer."
  },
  {
    "id": 1104,
    "tarea": 1,
    "question": "Las relaciones internacionales son competencia…",
    "options": {
      "a": "del Estado.",
      "b": "de las comunidades autónomas.",
      "c": "de los ayuntamientos."
    },
    "answer": "a",
    "explanation": "Las relaciones internacionales son competencia exclusiva del Estado, al igual que la nacionalidad, la extranjería, la inmigración y la justicia."
  },
  {
    "id": 1105,
    "tarea": 1,
    "question": "El ayuntamiento está formado por el alcalde y…",
    "options": {
      "a": "los concejales.",
      "b": "los diputados.",
      "c": "los senadores."
    },
    "answer": "a",
    "explanation": "El ayuntamiento es el órgano de gobierno municipal y está formado por el alcalde y los concejales, elegidos por los habitantes de la localidad."
  },
  {
    "id": 1106,
    "tarea": 1,
    "question": "¿Quiénes forman el gobierno de las comunidades autónomas?",
    "options": {
      "a": "El presidente y los ministros.",
      "b": "El alcalde y los concejales.",
      "c": "El presidente y los consejeros."
    },
    "answer": "c",
    "explanation": "El gobierno autonómico está integrado por el presidente y los consejeros del consejo de gobierno (los ministros pertenecen al Gobierno estatal)."
  },
  {
    "id": 1107,
    "tarea": 1,
    "question": "¿Cuál es el órgano de gobierno en los municipios?",
    "options": {
      "a": "El ayuntamiento.",
      "b": "La diputación.",
      "c": "El cabildo."
    },
    "answer": "a",
    "explanation": "El ayuntamiento (formado por alcalde y concejales) es el órgano de gobierno de cada municipio, distinto de diputaciones provinciales y cabildos."
  },
  {
    "id": 1108,
    "tarea": 1,
    "question": "¿Cómo se llaman los órganos de gobierno de las provincias españolas?",
    "options": {
      "a": "Cabildos.",
      "b": "Consejos insulares.",
      "c": "Diputaciones."
    },
    "answer": "c",
    "explanation": "Las provincias están gobernadas por diputaciones, salvo en comunidades uniprovinciales, Canarias (cabildos) e Islas Baleares (consejos insulares)."
  },
  {
    "id": 1109,
    "tarea": 1,
    "question": "¿Cuál es el órgano superior del poder ejecutivo?",
    "options": {
      "a": "El Gobierno.",
      "b": "Las Fuerzas Armadas.",
      "c": "Las Cortes Generales."
    },
    "answer": "a",
    "explanation": "El Gobierno es el órgano superior del poder ejecutivo y dirige la política interior y exterior, la Administración civil y militar y la defensa."
  },
  {
    "id": 1110,
    "tarea": 1,
    "question": "El idioma español también se llama…",
    "options": {
      "a": "aragonés.",
      "b": "castellano.",
      "c": "leonés."
    },
    "answer": "b",
    "explanation": "La Constitución indica que el castellano es la lengua oficial de España, denominación equivalente a español y común en todo el Estado."
  },
  {
    "id": 1111,
    "tarea": 1,
    "question": "¿A quiénes se elige en las elecciones al Parlamento Europeo?",
    "options": {
      "a": "A los ministros europeos.",
      "b": "A los consejeros delegados.",
      "c": "A los eurodiputados."
    },
    "answer": "c",
    "explanation": "Cada cinco años se celebran elecciones al Parlamento Europeo en las que los ciudadanos eligen a los eurodiputados que representan a España."
  },
  {
    "id": 1112,
    "tarea": 1,
    "question": "Los españoles pueden votar a partir de los…",
    "options": {
      "a": "16 años.",
      "b": "18 años.",
      "c": "21 años."
    },
    "answer": "b",
    "explanation": "La Constitución reconoce el derecho a votar (sufragio universal) y a ser elegido a todos los españoles mayores de edad, es decir, a partir de los 18 años."
  },
  {
    "id": 1113,
    "tarea": 1,
    "question": "Algunos ciudadanos extranjeros pueden votar en las elecciones…",
    "options": {
      "a": "municipales.",
      "b": "autonómicas.",
      "c": "generales."
    },
    "answer": "a",
    "explanation": "Los residentes extranjeros de la Unión Europea o de países con acuerdos firmados con España pueden votar únicamente en las elecciones municipales."
  },
  {
    "id": 1114,
    "tarea": 1,
    "question": "¿Quién revisa los ingresos y gastos del Estado?",
    "options": {
      "a": "El Banco de España.",
      "b": "La Agencia Tributaria.",
      "c": "El Tribunal de Cuentas."
    },
    "answer": "c",
    "explanation": "El Tribunal de Cuentas controla las finanzas y presupuestos de las administraciones públicas y la contabilidad de los partidos; la AEAT recauda impuestos."
  },
  {
    "id": 1115,
    "tarea": 1,
    "question": "¿A quiénes se elige en las elecciones generales?",
    "options": {
      "a": "A los senadores y diputados.",
      "b": "A los eurodiputados.",
      "c": "A los concejales."
    },
    "answer": "a",
    "explanation": "En las elecciones generales (cada cuatro años) se elige a los diputados del Congreso y a la mayoría de los senadores que forman las Cortes Generales."
  },
  {
    "id": 1116,
    "tarea": 1,
    "question": "¿Cuántos miembros tiene el Congreso de los Diputados?",
    "options": {
      "a": "300.",
      "b": "350.",
      "c": "400."
    },
    "answer": "b",
    "explanation": "El Congreso de los Diputados está compuesto por 350 diputados elegidos por provincias; el Senado tiene actualmente 266 senadores."
  },
  {
    "id": 1117,
    "tarea": 1,
    "question": "Los municipios y provincias forman parte de la Administración…",
    "options": {
      "a": "autonómica.",
      "b": "local.",
      "c": "central."
    },
    "answer": "b",
    "explanation": "La Administración local comprende las provincias y los municipios, diferenciándose de la Administración central (Estado) y de la autonómica."
  },
  {
    "id": 1118,
    "tarea": 1,
    "question": "La comunidad autónoma más poblada de España es…",
    "options": {
      "a": "Andalucía.",
      "b": "Cataluña.",
      "c": "Castilla y León."
    },
    "answer": "a",
    "explanation": "Con más de 8,7 millones de habitantes, Andalucía es la comunidad autónoma más poblada de España, seguida por Cataluña (8,2 millones) y Madrid (7,2 millones)."
  },
  {
    "id": 1119,
    "tarea": 1,
    "question": "¿Cómo se llama la organización que defiende los intereses de los trabajadores?",
    "options": {
      "a": "Asociación.",
      "b": "Partido.",
      "c": "Sindicato."
    },
    "answer": "c",
    "explanation": "Un sindicato defiende y promueve los intereses de los trabajadores y negocia con empresarios y gobiernos (como en el Consejo Económico y Social)."
  },
  {
    "id": 1120,
    "tarea": 1,
    "question": "¿Quién elige al presidente del Gobierno?",
    "options": {
      "a": "El Congreso de los Diputados.",
      "b": "El rey.",
      "c": "El Tribunal Supremo."
    },
    "answer": "a",
    "explanation": "El Congreso de los Diputados elige e inviste al presidente del Gobierno a propuesta del rey (el Tribunal Supremo pertenece al poder judicial)."
  },
  {
    "id": 2001,
    "tarea": 2,
    "question": "En España, la Constitución obliga a todos los ciudadanos a practicar una religión.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b",
    "explanation": "Es falso. Según el artículo 16 de la Constitución, España es un Estado aconfesional, garantiza la libertad religiosa y no hay ninguna religión oficial."
  },
  {
    "id": 2002,
    "tarea": 2,
    "question": "Los españoles que obtienen la nacionalidad por residencia deben esperar tres años para poder votar en las elecciones.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b",
    "explanation": "Es falso. Según el artículo 23 de la Constitución, todos los españoles mayores de 18 años tienen derecho a votar desde que obtienen la nacionalidad, sin esperar tres años."
  },
  {
    "id": 2003,
    "tarea": 2,
    "question": "En España, la Constitución prohíbe la tortura y la pena de muerte.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. El artículo 15 de la Constitución reconoce el derecho a la vida y a la integridad física y moral, elimina la pena de muerte y prohíbe la tortura."
  },
  {
    "id": 2004,
    "tarea": 2,
    "question": "El funcionamiento de los partidos políticos tiene que ser democrático.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. El artículo 6 de la Constitución establece que la estructura y el funcionamiento de los partidos políticos deberán ser democráticos."
  },
  {
    "id": 2005,
    "tarea": 2,
    "question": "Se puede obligar a alguien a decir cuáles son sus ideas políticas o religiosas.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b",
    "explanation": "Es falso. El artículo 16.2 de la Constitución garantiza la libertad ideológica y establece que nadie puede ser obligado a declarar sus ideas políticas o religiosas."
  },
  {
    "id": 2006,
    "tarea": 2,
    "question": "Se puede limitar a una persona el derecho a entrar y salir libremente de España por motivos ideológicos.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b",
    "explanation": "Es falso. El artículo 19 de la Constitución prohíbe limitar el derecho de los españoles a entrar y salir libremente de España por motivos políticos o ideológicos."
  },
  {
    "id": 2007,
    "tarea": 2,
    "question": "La educación primaria (de 6 a 12 años) es gratuita y obligatoria.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. El artículo 27.4 de la Constitución establece que la enseñanza básica es obligatoria y gratuita, incluida la educación primaria (de 6 a 12 años)."
  },
  {
    "id": 2008,
    "tarea": 2,
    "question": "La Constitución garantiza el derecho de los españoles a una vivienda digna.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. El artículo 47 de la Constitución reconoce que todos los españoles tienen derecho a disfrutar de una vivienda digna y adecuada."
  },
  {
    "id": 2009,
    "tarea": 2,
    "question": "En España la policía puede entrar en cualquier casa sin resolución judicial en cualquier momento.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b",
    "explanation": "Es falso. Según el artículo 18.2 de la Constitución, el domicilio es inviolable; la policía solo puede entrar con permiso, autorización judicial o flagrante delito."
  },
  {
    "id": 2010,
    "tarea": 2,
    "question": "Se garantiza el secreto de las comunicaciones de los españoles, salvo resolución judicial.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. El artículo 18.3 de la Constitución garantiza el secreto de las comunicaciones (postales, telegráficas y telefónicas), salvo resolución judicial."
  },
  {
    "id": 2011,
    "tarea": 2,
    "question": "La Constitución reconoce el derecho de los ciudadanos a asociarse libremente.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. El artículo 22 de la Constitución reconoce el derecho de asociación libre de los ciudadanos y prohíbe únicamente las asociaciones con fines ilegales."
  },
  {
    "id": 2012,
    "tarea": 2,
    "question": "Los profesores pueden enseñar con libertad, dentro de los límites de la Constitución.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. El artículo 20.1.c de la Constitución protege la libertad de cátedra, permitiendo a los profesores enseñar libremente dentro de los límites constitucionales."
  },
  {
    "id": 2013,
    "tarea": 2,
    "question": "La Constitución reconoce únicamente los derechos fundamentales de los españoles.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b",
    "explanation": "Es falso. La Constitución de 1978 recoge los derechos fundamentales, deberes y libertades tanto de los españoles (dentro y fuera) como de los residentes extranjeros."
  },
  {
    "id": 2014,
    "tarea": 2,
    "question": "Los ciudadanos deben colaborar con los jueces si se lo piden.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. Según el artículo 118 de la Constitución, es obligatorio cumplir las sentencias judiciales y colaborar con los jueces y tribunales cuando lo requieran."
  },
  {
    "id": 2015,
    "tarea": 2,
    "question": "La ley limita el acceso de terceras personas a datos de carácter personal.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. El artículo 18.4 de la Constitución dispone que la ley limita el uso de la informática y el acceso de terceros a datos personales para proteger el honor."
  },
  {
    "id": 2016,
    "tarea": 2,
    "question": "La libertad de prensa está limitada por el respeto al honor de las personas.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. Según el artículo 20.2 de la Constitución, la libertad de prensa tiene como límite el respeto a los derechos de los demás, especialmente el honor y la intimidad."
  },
  {
    "id": 2017,
    "tarea": 2,
    "question": "En España las causas de separación y divorcio están reguladas por la ley.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso"
    },
    "answer": "a",
    "explanation": "Es verdadero. El artículo 32 de la Constitución establece que la ley regulará el matrimonio, los derechos de los cónyuges y las causas de separación y divorcio."
  },
  {
    "id": 2018,
    "tarea": 2,
    "question": "La atención sanitaria gratuita es solo para personas mayores de 65 años.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b",
    "explanation": "Es falso. La Constitución garantiza el acceso de todos los ciudadanos a la Seguridad Social pública y la protección de la salud, no solo a los mayores de 65 años."
  },
  {
    "id": 2019,
    "tarea": 2,
    "question": "En España los hombres y las mujeres tienen los mismos derechos.",
    "options": {
      "a": "Verdadero",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. Según el artículo 14 de la Constitución, todos los españoles son iguales ante la ley y no puede haber discriminación por sexo ni otra circunstancia."
  },
  {
    "id": 2020,
    "tarea": 2,
    "question": "La enseñanza obligatoria consta de dos etapas: educación primaria y educación secundaria obligatoria.",
    "options": {
      "a": "Verdadero",
      "b": "Falso"
    },
    "answer": "a",
    "explanation": "Es verdadero. Según el artículo 27.4, la enseñanza básica obligatoria consta de dos etapas: educación primaria (6 a 12 años) y educación secundaria obligatoria (12 a 16)."
  },
  {
    "id": 2021,
    "tarea": 2,
    "question": "En España hay una religión oficial.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b",
    "explanation": "Es falso. Según el artículo 16.3 de la Constitución, ninguna confesión tiene carácter estatal, por lo que en España no existe ninguna religión oficial."
  },
  {
    "id": 2022,
    "tarea": 2,
    "question": "La atención sanitaria pública es gratuita.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. El Sistema Nacional de Salud y la Seguridad Social pública (artículo 41) garantizan la atención sanitaria pública y gratuita a los ciudadanos."
  },
  {
    "id": 2023,
    "tarea": 2,
    "question": "La enseñanza básica en España es solo para los extranjeros.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b",
    "explanation": "Es falso. El artículo 27 de la Constitución reconoce el derecho de todos a la educación y establece que la enseñanza básica es obligatoria y gratuita para todos."
  },
  {
    "id": 2024,
    "tarea": 2,
    "question": "En España está reconocido el derecho de asociación.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. El artículo 22 de la Constitución española reconoce expresamente el derecho de asociación, prohibiendo solo las que persigan fines ilegales."
  },
  {
    "id": 2025,
    "tarea": 2,
    "question": "¿Garantiza la ley el cumplimiento de los convenios colectivos?",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. El artículo 37 de la Constitución garantiza la negociación colectiva laboral entre trabajadores y empresarios y el cumplimiento de los convenios."
  },
  {
    "id": 2026,
    "tarea": 2,
    "question": "Los trabajadores tienen derecho a hacer huelga.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. El artículo 28.2 de la Constitución reconoce el derecho a la huelga de los trabajadores para defender sus intereses, manteniendo los servicios mínimos."
  },
  {
    "id": 2027,
    "tarea": 2,
    "question": "La libertad ideológica está garantizada solo en parte del territorio nacional.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b",
    "explanation": "Es falso. El artículo 16 de la Constitución garantiza la libertad ideológica y religiosa en todo el territorio nacional, sin restricciones geográficas."
  },
  {
    "id": 2028,
    "tarea": 2,
    "question": "Todos los ciudadanos tienen acceso al sistema de Seguridad Social público, excepto si están desempleados.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b",
    "explanation": "Es falso. Según el artículo 41 de la Constitución, todos los ciudadanos acceden a la Seguridad Social pública, garantizando atención gratuita especialmente sin trabajo."
  },
  {
    "id": 2029,
    "tarea": 2,
    "question": "Todos tienen derecho a disfrutar de un medio ambiente adecuado para el desarrollo de la persona, así como el deber de conservarlo.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. El artículo 45 de la Constitución reconoce el derecho a disfrutar de un medio ambiente adecuado para la persona y el deber de conservarlo."
  },
  {
    "id": 2030,
    "tarea": 2,
    "question": "En España, los poderes públicos deben proteger la salud y promover el deporte.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. Según el artículo 43 de la Constitución, los poderes públicos deben proteger la salud y promover la educación sanitaria, la educación física y el deporte."
  },
  {
    "id": 2031,
    "tarea": 2,
    "question": "La enseñanza básica en España es obligatoria y gratuita.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. El artículo 27.4 de la Constitución establece que la enseñanza básica en España (primaria y secundaria obligatoria) es obligatoria y gratuita."
  },
  {
    "id": 2032,
    "tarea": 2,
    "question": "La ley prohíbe la discriminación por cualquier circunstancia personal o social.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. El artículo 14 de la Constitución prohíbe cualquier discriminación por nacimiento, raza, sexo, religión o cualquier otra circunstancia personal o social."
  },
  {
    "id": 2033,
    "tarea": 2,
    "question": "En España, los ciudadanos pueden desplazarse libremente por todo el territorio nacional.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. El artículo 19 de la Constitución reconoce a los ciudadanos el derecho a desplazarse libremente por todo el territorio español y elegir su residencia."
  },
  {
    "id": 2034,
    "tarea": 2,
    "question": "Los jueces administran la justicia en España según las indicaciones del Gobierno.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b",
    "explanation": "Es falso. Según el artículo 117 de la Constitución, los jueces y magistrados administran la justicia de forma independiente y responsable, sin órdenes del Gobierno."
  },
  {
    "id": 2035,
    "tarea": 2,
    "question": "Los españoles deben ayudar en los casos de catástrofe o calamidad pública.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. El artículo 30.4 de la Constitución establece el deber de los ciudadanos de ayudar en casos de grave riesgo, catástrofe o calamidad pública."
  },
  {
    "id": 2036,
    "tarea": 2,
    "question": "En España los ciudadanos pueden elegir en qué ciudad quieren vivir.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a",
    "explanation": "Es verdadero. El artículo 19 de la Constitución garantiza el derecho de los ciudadanos a elegir libremente dónde quieren vivir dentro del territorio nacional."
  },
  {
    "id": 3001,
    "tarea": 3,
    "question": "¿Dónde están Cáceres y Badajoz?",
    "options": {
      "a": "En el Principado de Asturias.",
      "b": "En Andalucía.",
      "c": "En Extremadura."
    },
    "answer": "c",
    "explanation": "Cáceres y Badajoz son las dos provincias que forman la comunidad autónoma de Extremadura, cuya capital autonómica es Mérida."
  },
  {
    "id": 3002,
    "tarea": 3,
    "question": "¿Cuál es la capital la Comunidad Valenciana?",
    "options": {
      "a": "Alicante.",
      "b": "Castellón de la Plana.",
      "c": "Valencia."
    },
    "answer": "c",
    "explanation": "La capital de la Comunidad Valenciana es Valencia (València), y sus tres provincias son Alicante, Castellón y Valencia."
  },
  {
    "id": 3003,
    "tarea": 3,
    "question": "¿Dónde están las islas Baleares?",
    "options": {
      "a": "En el mar Cantábrico.",
      "b": "En el mar Mediterráneo.",
      "c": "En el océano Atlántico."
    },
    "answer": "b",
    "explanation": "Las islas Baleares forman un archipiélago situado en el mar Mediterráneo y constituyen una comunidad autónoma uniprovincial cuya capital es Palma."
  },
  {
    "id": 3004,
    "tarea": 3,
    "question": "¿Cómo se llama la extensa llanura situada en el centro de la península ibérica?",
    "options": {
      "a": "Marisma.",
      "b": "Cordillera.",
      "c": "Meseta."
    },
    "answer": "c",
    "explanation": "La Meseta es una extensa llanura en el centro de la península ibérica con más de 600 m de altitud media, dividida por el Sistema Central."
  },
  {
    "id": 3005,
    "tarea": 3,
    "question": "El parque nacional de Ordesa está en...",
    "options": {
      "a": "Aragón.",
      "b": "Navarra.",
      "c": "Castilla-La Mancha."
    },
    "answer": "a",
    "explanation": "El Parque Nacional de Ordesa y Monte Perdido se encuentra en los Pirineos de Huesca, dentro de la comunidad autónoma de Aragón."
  },
  {
    "id": 3006,
    "tarea": 3,
    "question": "¿En qué comunidad autónoma están Guadalajara y Cuenca?",
    "options": {
      "a": "En Castilla y León.",
      "b": "En Castilla-La Mancha.",
      "c": "En Cantabria."
    },
    "answer": "b",
    "explanation": "Guadalajara y Cuenca son provincias de Castilla-La Mancha, junto con Albacete, Ciudad Real y Toledo (capital autonómica)."
  },
  {
    "id": 3007,
    "tarea": 3,
    "question": "¿Qué comunidad autónoma tiene como capital Santiago de Compostela?",
    "options": {
      "a": "Galicia.",
      "b": "Asturias.",
      "c": "Cantabria."
    },
    "answer": "a",
    "explanation": "Santiago de Compostela (en A Coruña) es la capital de Galicia, comunidad autónoma formada por las provincias de A Coruña, Lugo, Ourense y Pontevedra."
  },
  {
    "id": 3008,
    "tarea": 3,
    "question": "¿Dónde está Almería?",
    "options": {
      "a": "En Andalucía.",
      "b": "En Canarias.",
      "c": "En Aragón."
    },
    "answer": "a",
    "explanation": "Almería es una de las ocho provincias de Andalucía, junto con Cádiz, Córdoba, Granada, Huelva, Jaén, Málaga y Sevilla."
  },
  {
    "id": 3009,
    "tarea": 3,
    "question": "¿Cuál es la capital de la comunidad autónoma de Andalucía?",
    "options": {
      "a": "Málaga.",
      "b": "Córdoba.",
      "c": "Sevilla."
    },
    "answer": "c",
    "explanation": "Sevilla es la capital de la comunidad autónoma de Andalucía y también la capital de la provincia de Sevilla."
  },
  {
    "id": 3010,
    "tarea": 3,
    "question": "¿Cuál de estos ríos desemboca en el mar Mediterráneo?",
    "options": {
      "a": "El Tajo.",
      "b": "El Júcar.",
      "c": "El Duero."
    },
    "answer": "b",
    "explanation": "El Júcar desemboca en el mar Mediterráneo (como el Ebro y el Segura), mientras que el Tajo y el Duero desembocan en el océano Atlántico."
  },
  {
    "id": 3011,
    "tarea": 3,
    "question": "¿Dónde está el monte Aneto?",
    "options": {
      "a": "En los Pirineos.",
      "b": "En el Sistema Central.",
      "c": "En Sierra Nevada."
    },
    "answer": "a",
    "explanation": "El monte Aneto está en los Pirineos y es el tercer pico más alto de España, tras el Teide (Tenerife) y el Mulhacén (Sierra Nevada)."
  },
  {
    "id": 3012,
    "tarea": 3,
    "question": "La ciudad de Vitoria-Gasteiz es la sede administrativa de…",
    "options": {
      "a": "Navarra.",
      "b": "País Vasco.",
      "c": "La Rioja."
    },
    "answer": "b",
    "explanation": "Vitoria-Gasteiz, capital de Álava, es la sede de las administraciones e instituciones de la comunidad autónoma del País Vasco (Euskadi)."
  },
  {
    "id": 3013,
    "tarea": 3,
    "question": "España se divide en…",
    "options": {
      "a": "departamentos y regiones.",
      "b": "comunidades y ciudades autónomas.",
      "c": "regiones autónomas y distritos."
    },
    "answer": "b",
    "explanation": "España se divide territorialmente en 17 comunidades autónomas (con 50 provincias en total) y 2 ciudades autónomas (Ceuta y Melilla)."
  },
  {
    "id": 3014,
    "tarea": 3,
    "question": "El parque nacional de Aigüestortes está en...",
    "options": {
      "a": "Cataluña.",
      "b": "Aragón",
      "c": "Castilla y León."
    },
    "answer": "a",
    "explanation": "El Parque Nacional de Aigüestortes i Estany de Sant Maurici está situado en los Pirineos de Lleida, en Cataluña."
  },
  {
    "id": 3015,
    "tarea": 3,
    "question": "En el norte de África están Ceuta y…",
    "options": {
      "a": "Almería.",
      "b": "Melilla.",
      "c": "Cádiz."
    },
    "answer": "b",
    "explanation": "Ceuta y Melilla son las dos ciudades autónomas de España situadas en la costa norte de África."
  },
  {
    "id": 3016,
    "tarea": 3,
    "question": "¿En qué lugar de España hay un clima que se caracteriza por inviernos fríos y veranos muy calurosos?",
    "options": {
      "a": "Canarias.",
      "b": "Comunidad Valenciana.",
      "c": "Madrid."
    },
    "answer": "c",
    "explanation": "Madrid tiene clima continental, propio del centro peninsular: inviernos fríos, veranos muy calurosos y lluvias moderadas."
  },
  {
    "id": 3017,
    "tarea": 3,
    "question": "¿Cuál de estos ríos desemboca en el océano Atlántico?",
    "options": {
      "a": "El Guadalquivir.",
      "b": "El Manzanares.",
      "c": "El Júcar."
    },
    "answer": "a",
    "explanation": "El Guadalquivir desemboca en el océano Atlántico (como Miño, Duero, Tajo y Guadiana); el Júcar va al Mediterráneo y el Manzanares es afluente."
  },
  {
    "id": 3018,
    "tarea": 3,
    "question": "¿Cuál de estas provincias forma parte de la Comunidad de Castilla y León?",
    "options": {
      "a": "Burgos.",
      "b": "Huesca.",
      "c": "Guadalajara."
    },
    "answer": "a",
    "explanation": "Burgos es una de las nueve provincias de Castilla y León; Huesca pertenece a Aragón y Guadalajara a Castilla-La Mancha."
  },
  {
    "id": 3019,
    "tarea": 3,
    "question": "¿En qué comunidad autónoma está la ciudad de Huesca?",
    "options": {
      "a": "Castilla-La Mancha.",
      "b": "Aragón.",
      "c": "Extremadura."
    },
    "answer": "b",
    "explanation": "Huesca es una de las tres provincias de Aragón, junto con Teruel y Zaragoza (que es la capital autonómica)."
  },
  {
    "id": 3020,
    "tarea": 3,
    "question": "Canarias tiene un clima…",
    "options": {
      "a": "mediterráneo.",
      "b": "oceánico.",
      "c": "subtropical."
    },
    "answer": "c",
    "explanation": "Las islas Canarias tienen un clima subtropical, con temperaturas suaves todo el año (media de 22 ºC) y lluvias escasas."
  },
  {
    "id": 3021,
    "tarea": 3,
    "question": "El principal río que desemboca en el mar Mediterráneo es el…",
    "options": {
      "a": "Ebro.",
      "b": "Duero.",
      "c": "Tajo."
    },
    "answer": "a",
    "explanation": "El Ebro es el principal río que desemboca en el mar Mediterráneo; tanto el Duero como el Tajo desembocan en el océano Atlántico."
  },
  {
    "id": 3022,
    "tarea": 3,
    "question": "España está entre los países de Europa más…",
    "options": {
      "a": "lluviosos.",
      "b": "montañosos.",
      "c": "fríos."
    },
    "answer": "b",
    "explanation": "España es uno de los países más montañosos de Europa, con una altitud media de 650 metros sobre el nivel del mar."
  },
  {
    "id": 3023,
    "tarea": 3,
    "question": "¿En qué comunidad autónoma está el parque nacional de Monfragüe?",
    "options": {
      "a": "En Extremadura.",
      "b": "En Aragón.",
      "c": "En Cantabria."
    },
    "answer": "a",
    "explanation": "El Parque Nacional de Monfragüe está situado en la provincia de Cáceres, en la comunidad autónoma de Extremadura."
  },
  {
    "id": 3024,
    "tarea": 3,
    "question": "¿Cuál es la capital de la comunidad autónoma de Extremadura?",
    "options": {
      "a": "Cáceres.",
      "b": "Badajoz.",
      "c": "Mérida."
    },
    "answer": "c",
    "explanation": "Mérida es la capital de la comunidad autónoma de Extremadura, formada por las provincias de Cáceres y Badajoz."
  },
  {
    "id": 4001,
    "tarea": 4,
    "question": "Los personajes principales de la novela el Quijote son don Quijote y…",
    "options": {
      "a": "Don Juan.",
      "b": "Sancho Panza.",
      "c": "Doña Inés."
    },
    "answer": "b",
    "explanation": "Don Quijote y su escudero Sancho Panza son los protagonistas de El ingenioso hidalgo don Quijote de la Mancha, de Miguel de Cervantes."
  },
  {
    "id": 4002,
    "tarea": 4,
    "question": "¿Qué científica española es reconocida por sus investigaciones?",
    "options": {
      "a": "Almudena Grandes.",
      "b": "Montserrat Caballé.",
      "c": "Margarita Salas."
    },
    "answer": "c",
    "explanation": "Margarita Salas fue una reconocida científica española; Almudena Grandes fue escritora y Montserrat Caballé, cantante lírica."
  },
  {
    "id": 4003,
    "tarea": 4,
    "question": "¿Quién escribió La casa de Bernarda Alba?",
    "options": {
      "a": "Federico García Lorca.",
      "b": "Miguel de Cervantes.",
      "c": "Antonio Machado."
    },
    "answer": "a",
    "explanation": "La casa de Bernarda Alba fue escrita por Federico García Lorca, figura central de la Generación del 27."
  },
  {
    "id": 4004,
    "tarea": 4,
    "question": "¿Quién escribió Nada, una novela sobre la posguerra española?",
    "options": {
      "a": "Carmen Laforet.",
      "b": "Ana María Matute.",
      "c": "María Dueñas."
    },
    "answer": "a",
    "explanation": "Carmen Laforet escribió Nada, célebre novela de la posguerra española; Matute escribió Los hijos muertos y Dueñas, El tiempo entre costuras."
  },
  {
    "id": 4005,
    "tarea": 4,
    "question": "¿Qué músico compuso El amor brujo?",
    "options": {
      "a": "Manuel de Falla.",
      "b": "Isaac Albéniz.",
      "c": "Joaquín Rodrigo."
    },
    "answer": "a",
    "explanation": "Manuel de Falla compuso El amor brujo; Joaquín Rodrigo compuso el Concierto de Aranjuez e Isaac Albéniz también fue compositor."
  },
  {
    "id": 4006,
    "tarea": 4,
    "question": "¿Qué es típico en la Noche de San Juan?",
    "options": {
      "a": "Comer uvas.",
      "b": "Encender hogueras.",
      "c": "Regalar libros."
    },
    "answer": "b",
    "explanation": "En la Noche de San Juan (del 23 al 24 de junio) es tradición encender hogueras con objetos viejos y saltar sobre ellas."
  },
  {
    "id": 4007,
    "tarea": 4,
    "question": "¿Cuál es el instrumento más característico de la música flamenca?",
    "options": {
      "a": "La gaita.",
      "b": "La guitarra.",
      "c": "El piano."
    },
    "answer": "b",
    "explanation": "La guitarra es el instrumento más característico de la música flamenca, junto con el cante, el baile y las castañuelas."
  },
  {
    "id": 4008,
    "tarea": 4,
    "question": "Isabel Coixet es una…",
    "options": {
      "a": "cantante pop.",
      "b": "bailarina clásica.",
      "c": "directora de cine."
    },
    "answer": "c",
    "explanation": "Isabel Coixet es una destacada directora de cine española con proyección europea e internacional (autora de películas como La librería)."
  },
  {
    "id": 4009,
    "tarea": 4,
    "question": "Una de las cantantes españolas más famosas actualmente es...",
    "options": {
      "a": "Rosalía.",
      "b": "Marisol.",
      "c": "Lola Flores."
    },
    "answer": "a",
    "explanation": "Rosalía es una de las cantantes españolas más famosas en la actualidad; Lola Flores y Marisol pertenecen a épocas anteriores."
  },
  {
    "id": 4010,
    "tarea": 4,
    "question": "¿En qué ciudad de España hay una mezquita que es Patrimonio de la Humanidad?",
    "options": {
      "a": "Santiago de Compostela.",
      "b": "Madrid.",
      "c": "Córdoba."
    },
    "answer": "c",
    "explanation": "La Mezquita de Córdoba (siglos VIII-XIII) fue uno de los primeros cinco bienes españoles declarados Patrimonio de la Humanidad en 1984."
  },
  {
    "id": 4011,
    "tarea": 4,
    "question": "¿En qué ciudad de España se encuentra La Alhambra, que es Patrimonio de la Humanidad?",
    "options": {
      "a": "En Sevilla.",
      "b": "En Córdoba.",
      "c": "En Granada."
    },
    "answer": "c",
    "explanation": "La Alhambra y el Generalife (siglos X-XIV) se encuentran en Granada y son Patrimonio de la Humanidad de la UNESCO desde 1984."
  },
  {
    "id": 4012,
    "tarea": 4,
    "question": "¿Cuál es el nombre de la directora española que ha destacado por su mirada crítica y por modernizar el cine nacional?",
    "options": {
      "a": "Pilar Miró.",
      "b": "Sara Baras.",
      "c": "Penélope Cruz."
    },
    "answer": "a",
    "explanation": "Pilar Miró fue una directora de cine española que destacó por su mirada crítica y por modernizar el cine nacional."
  },
  {
    "id": 4013,
    "tarea": 4,
    "question": "¿Qué novela de éxito ha escrito Irene Vallejo?",
    "options": {
      "a": "El infinito en un junco.",
      "b": "El tiempo entre costuras.",
      "c": "El camino."
    },
    "answer": "a",
    "explanation": "Irene Vallejo escribió El infinito en un junco, ensayo narrativo de gran éxito sobre la historia del libro y de la lectura."
  },
  {
    "id": 4014,
    "tarea": 4,
    "question": "¿Cómo se llama la mayor institución pública dedicada a la investigación en España?",
    "options": {
      "a": "Real Academia Española (RAE).",
      "b": "Consejo Superior de investigaciones Científicas (CSIC).",
      "c": "La sociedad General de Autores (SGAE)."
    },
    "answer": "b",
    "explanation": "El Consejo Superior de Investigaciones Científicas (CSIC) es la mayor institución pública dedicada a la investigación en España."
  },
  {
    "id": 4015,
    "tarea": 4,
    "question": "Paco de Lucía fue un famoso….",
    "options": {
      "a": "científico.",
      "b": "guitarrista.",
      "c": "pintor."
    },
    "answer": "b",
    "explanation": "Paco de Lucía fue un famoso compositor y guitarrista flamenco español de reconocimiento internacional."
  },
  {
    "id": 4016,
    "tarea": 4,
    "question": "¿Qué celebramos el 24 de diciembre?",
    "options": {
      "a": "Carnaval.",
      "b": "Nochebuena.",
      "c": "San Juan."
    },
    "answer": "b",
    "explanation": "El 24 de diciembre se celebra la Nochebuena, víspera de Navidad con cena familiar; San Juan es en junio y Carnaval en febrero."
  },
  {
    "id": 4017,
    "tarea": 4,
    "question": "¿Qué cante y baile típico está presente en casi toda España?",
    "options": {
      "a": "La sardana.",
      "b": "La muñeira.",
      "c": "La jota."
    },
    "answer": "c",
    "explanation": "La jota es el cante popular y baile típico presente en casi toda España; la sardana es de Cataluña y la muñeira de Galicia."
  },
  {
    "id": 4018,
    "tarea": 4,
    "question": "¿Quién fue Clara Campoamor?",
    "options": {
      "a": "Una defensora de los derechos de la mujer.",
      "b": "Una cantante lírica.",
      "c": "Una directora de cine."
    },
    "answer": "a",
    "explanation": "Clara Campoamor (Generación de 1914) fue una destacada defensora de los derechos de la mujer en España."
  },
  {
    "id": 4019,
    "tarea": 4,
    "question": "¿Qué canciones típicas se cantan en Navidad?",
    "options": {
      "a": "Flamenco.",
      "b": "Villancicos.",
      "c": "Jotas."
    },
    "answer": "b",
    "explanation": "Los villancicos son las canciones típicas tradicionales que se cantan en España durante las fiestas de Navidad."
  },
  {
    "id": 4020,
    "tarea": 4,
    "question": "La Liga y la Copa del Rey son competiciones de…",
    "options": {
      "a": "natación.",
      "b": "atletismo.",
      "c": "fútbol."
    },
    "answer": "c",
    "explanation": "La Liga y la Copa del Rey son competiciones oficiales muy populares de fútbol (y también existen competiciones homónimas en baloncesto)."
  },
  {
    "id": 4021,
    "tarea": 4,
    "question": "¿Quién ha recibido el premio Nobel de Literatura?",
    "options": {
      "a": "María Zambrano.",
      "b": "Pablo Picasso.",
      "c": "Vicente Aleixandre."
    },
    "answer": "c",
    "explanation": "Vicente Aleixandre recibió el Premio Nobel de Literatura en 1977; María Zambrano fue pensadora y Pablo Picasso, pintor."
  },
  {
    "id": 4022,
    "tarea": 4,
    "question": "¿Qué fiesta se celebra en Pamplona el 7 de julio?",
    "options": {
      "a": "Los Sanfermines.",
      "b": "Las Fallas.",
      "c": "La Feria de Abril."
    },
    "answer": "a",
    "explanation": "Los Sanfermines se celebran en julio en Pamplona (Navarra) con encierros desde el 7 de julio; las Fallas son en Valencia y la Feria en Sevilla."
  },
  {
    "id": 4023,
    "tarea": 4,
    "question": "Teresa Perales y Daniel Molina son...",
    "options": {
      "a": "campeones paraolímpicos.",
      "b": "músicos famosos.",
      "c": "artistas de cine."
    },
    "answer": "a",
    "explanation": "Teresa Perales (natación) y Daniel Molina (triatlón) son campeones paralímpicos españoles destacados en los Juegos de París 2024."
  },
  {
    "id": 4024,
    "tarea": 4,
    "question": "¿Qué toman los españoles la noche del 31 de diciembre para celebrar el cambio de año?",
    "options": {
      "a": "Lentejas.",
      "b": "Uvas.",
      "c": "Aceitunas."
    },
    "answer": "b",
    "explanation": "La noche del 31 de diciembre (Nochevieja), los españoles toman doce uvas al ritmo de las campanadas para celebrar el cambio de año."
  },
  {
    "id": 4025,
    "tarea": 4,
    "question": "¿Qué mujer es autora del cuadro La verbena?",
    "options": {
      "a": "Maruja Mallo.",
      "b": "Carmen Maura.",
      "c": "Clara Lago."
    },
    "answer": "a",
    "explanation": "Maruja Mallo (1902-1995) es la autora del cuadro La verbena, expuesto en el Museo Reina Sofía; Carmen Maura y Clara Lago son actrices."
  },
  {
    "id": 4026,
    "tarea": 4,
    "question": "¿En qué museo español puedes ver el cuadro Guernica de Picasso?",
    "options": {
      "a": "Museo del Prado.",
      "b": "Museo Reina Sofía.",
      "c": "Museo Thyssen-Bornemisza."
    },
    "answer": "b",
    "explanation": "El famoso cuadro Guernica de Pablo Picasso se conserva y puede verse en el Museo Reina Sofía de Madrid."
  },
  {
    "id": 4027,
    "tarea": 4,
    "question": "¿Qué escritora española escribe en otra lengua oficial de España?",
    "options": {
      "a": "Mercè Rodoreda.",
      "b": "Almudena Grandes.",
      "c": "Ana María Matute."
    },
    "answer": "a",
    "explanation": "Mercè Rodoreda escribió en catalán (otra lengua oficial de España), destacando con La plaça del Diamant; Grandes y Matute escribieron en español."
  },
  {
    "id": 4028,
    "tarea": 4,
    "question": "¿Qué tres culturas convivieron en la España medieval?",
    "options": {
      "a": "La cristiana, la judía y la musulmana.",
      "b": "La fenicia, la judía y la musulmana.",
      "c": "La griega, la cristiana y la judía."
    },
    "answer": "a",
    "explanation": "En la España medieval convivieron las culturas cristiana, judía y musulmana, reflejadas especialmente en ciudades como Toledo."
  },
  {
    "id": 4029,
    "tarea": 4,
    "question": "El 6 de diciembre se celebra en España…",
    "options": {
      "a": "el Día de la Constitución.",
      "b": "la llegada de Colón a América.",
      "c": "el Día del Libro."
    },
    "answer": "a",
    "explanation": "El 6 de diciembre se celebra el Día de la Constitución, conmemorando el referéndum del 6 de diciembre de 1978 que aprobó la Constitución."
  },
  {
    "id": 4030,
    "tarea": 4,
    "question": "¿Qué ciudad fue un centro científico en Al-Ándalus, donde se estudiaba medicina y astronomía?",
    "options": {
      "a": "Barcelona.",
      "b": "Madrid.",
      "c": "Córdoba."
    },
    "answer": "c",
    "explanation": "Córdoba fue un gran centro científico y cultural en Al-Ándalus donde se estudiaban medicina, astronomía, matemáticas y filosofía."
  },
  {
    "id": 4031,
    "tarea": 4,
    "question": "¿En qué ciudad española está el Museo Guggenheim?",
    "options": {
      "a": "Bilbao.",
      "b": "Madrid.",
      "c": "Valencia."
    },
    "answer": "a",
    "explanation": "El Museo Guggenheim, referente internacional de arte moderno y arquitectura, se encuentra en la ciudad de Bilbao."
  },
  {
    "id": 4032,
    "tarea": 4,
    "question": "El Premio Cervantes se da a…",
    "options": {
      "a": "actores.",
      "b": "escritores.",
      "c": "pintores."
    },
    "answer": "b",
    "explanation": "El Premio Cervantes distingue la obra literaria completa en lengua española de escritores españoles o hispanoamericanos."
  },
  {
    "id": 4033,
    "tarea": 4,
    "question": "¿Qué premio reconoce a los mejores actores y películas?",
    "options": {
      "a": "Premio Goya.",
      "b": "Premio Nobel.",
      "c": "Premio Cervantes."
    },
    "answer": "a",
    "explanation": "Los Premios Goya, concedidos por la Academia de Cine de España, reconocen a los mejores actores, películas y profesionales del cine."
  },
  {
    "id": 4034,
    "tarea": 4,
    "question": "¿Qué premios promueven en España valores científicos, culturales y humanísticos?",
    "options": {
      "a": "Los Premios Cervantes.",
      "b": "Los Premios Princesa de Asturias.",
      "c": "Los Premios Goya."
    },
    "answer": "b",
    "explanation": "Los Premios Princesa de Asturias se conceden anualmente para promover valores científicos, culturales y humanísticos a nivel internacional."
  },
  {
    "id": 4035,
    "tarea": 4,
    "question": "¿Cuál de estos deportes es muy popular en España?",
    "options": {
      "a": "El fútbol.",
      "b": "El esquí",
      "c": "El golf."
    },
    "answer": "a",
    "explanation": "El fútbol es uno de los deportes más populares en España, con competiciones muy seguidas como La Liga y la Copa del Rey."
  },
  {
    "id": 4036,
    "tarea": 4,
    "question": "¿Cuál de estos deportistas juega al tenis?",
    "options": {
      "a": "Pau Gasol.",
      "b": "Carlos Sainz.",
      "c": "Carlos Alcaraz."
    },
    "answer": "c",
    "explanation": "Carlos Alcaraz es un tenista español de fama internacional; Pau Gasol jugó al baloncesto y Carlos Sainz es piloto de automovilismo."
  },
  {
    "id": 5001,
    "tarea": 5,
    "question": "¿Qué documento deben solicitar los extranjeros para residir legalmente en España?",
    "options": {
      "a": "El Documento Nacional de Identidad (DNI).",
      "b": "La Tarjeta de Identidad de Extranjero (TIE).",
      "c": "El certificado de empadronamiento."
    },
    "answer": "b",
    "explanation": "Los extranjeros que residen legalmente en España solicitan la Tarjeta de Identidad de Extranjero (TIE) en comisaría; el DNI es exclusivo para españoles."
  },
  {
    "id": 5002,
    "tarea": 5,
    "question": "¿Cuál es el documento que certifica el lugar de residencia del titular?",
    "options": {
      "a": "El certificado de empadronamiento.",
      "b": "La partida de nacimiento.",
      "c": "El carné de conducir."
    },
    "answer": "a",
    "explanation": "El certificado de empadronamiento lo expide el ayuntamiento y acredita el domicilio donde vives. Recuerda: padrón municipal = lugar de residencia."
  },
  {
    "id": 5003,
    "tarea": 5,
    "question": "¿A qué sustituye el registro electrónico individual?",
    "options": {
      "a": "Al DNI.",
      "b": "Al permiso de conducir.",
      "c": "Al libro de familia."
    },
    "answer": "c",
    "explanation": "Desde mayo de 2021, el registro electrónico individual sustituye progresivamente al libro de familia para anotar nacimientos, matrimonios, divorcios o defunciones."
  },
  {
    "id": 5004,
    "tarea": 5,
    "question": "¿Cuál es la edad mínima para conducir un coche en España?",
    "options": {
      "a": "16 años.",
      "b": "18 años.",
      "c": "20 años."
    },
    "answer": "b",
    "explanation": "La edad mínima para obtener el permiso de conducir un coche en España es de 18 años, coincidiendo con la mayoría de edad legal."
  },
  {
    "id": 5005,
    "tarea": 5,
    "question": "El carné de conducir se hace en…",
    "options": {
      "a": "la Dirección General de Tráfico (DGT).",
      "b": "la Policía Nacional.",
      "c": "el Registro Civil."
    },
    "answer": "a",
    "explanation": "La Dirección General de Tráfico (DGT) es el organismo encargado de realizar los exámenes y expedir el permiso de conducir en España."
  },
  {
    "id": 5006,
    "tarea": 5,
    "question": "Para sacar el carné de conducir hay que aprobar…",
    "options": {
      "a": "un examen teórico.",
      "b": "un examen práctico.",
      "c": "un examen teórico y otro práctico."
    },
    "answer": "c",
    "explanation": "Para obtener el carné de conducir en la DGT hay que aprobar un examen teórico y otro práctico, además de presentar un informe de aptitud psicofísica."
  },
  {
    "id": 5007,
    "tarea": 5,
    "question": "¿Dónde se tramita el libro de familia?",
    "options": {
      "a": "En el Registro Civil.",
      "b": "En la Seguridad Social.",
      "c": "En las comisarías de policía."
    },
    "answer": "a",
    "explanation": "El libro de familia se tramita en el Registro Civil (Ministerio de Justicia), donde también se inscriben nacimientos, matrimonios y defunciones."
  },
  {
    "id": 5008,
    "tarea": 5,
    "question": "¿Cuál de estos canales de televisión es autonómico?",
    "options": {
      "a": "Telecinco.",
      "b": "Nova.",
      "c": "Canal Sur."
    },
    "answer": "c",
    "explanation": "Canal Sur es la televisión pública autonómica de Andalucía; en cambio, Telecinco y Nova son cadenas privadas de ámbito nacional."
  },
  {
    "id": 5009,
    "tarea": 5,
    "question": "Si se tiene un hijo menor de 12 años se puede solicitar...",
    "options": {
      "a": "un permiso de lactancia.",
      "b": "una reducción de la jornada laboral.",
      "c": "un permiso por nacimiento."
    },
    "answer": "b",
    "explanation": "Tener un hijo menor de 12 años da derecho a pedir una reducción de la jornada laboral; los permisos de nacimiento y lactancia son para el bebé recién nacido."
  },
  {
    "id": 5010,
    "tarea": 5,
    "question": "¿Cuál es la tasa máxima de alcohol en sangre permitida a los conductores, en gramos por litro (g/l)?",
    "options": {
      "a": "0,5.",
      "b": "0,7.",
      "c": "0,9."
    },
    "answer": "a",
    "explanation": "La tasa máxima de alcohol en sangre permitida a los conductores es de 0,5 g/l. Regla fácil: medio gramo por litro como límite general al volante."
  },
  {
    "id": 5011,
    "tarea": 5,
    "question": "¿Cuál es el tipo de residencia más habitual en España?",
    "options": {
      "a": "Casa rural.",
      "b": "Piso en un edificio de viviendas.",
      "c": "Chalé independiente."
    },
    "answer": "b",
    "explanation": "En España la vivienda más habitual es el piso en un edificio de viviendas, por encima de las casas rurales o los chalés independientes."
  },
  {
    "id": 5012,
    "tarea": 5,
    "question": "¿Qué comunidad autónoma es conocida por la calidad de su aceite de oliva?",
    "options": {
      "a": "Cantabria.",
      "b": "Andalucía.",
      "c": "La Rioja."
    },
    "answer": "b",
    "explanation": "Andalucía (junto con Castilla-La Mancha) es famosa por sus denominaciones de origen de aceite de oliva; La Rioja destaca principalmente por el vino."
  },
  {
    "id": 5013,
    "tarea": 5,
    "question": "¿Cómo se llama la revisión que deben pasar obligatoriamente los coches?",
    "options": {
      "a": "IBI (Impuesto sobre Bienes Inmuebles).",
      "b": "ITV (Inspección Técnica de Vehículos).",
      "c": "ITE (Inspección Técnica de Edificios)."
    },
    "answer": "b",
    "explanation": "La ITV (Inspección Técnica de Vehículos) es la revisión obligatoria periódica para coches. No la confundas con el IBI (impuesto) o la ITE (edificios)."
  },
  {
    "id": 5014,
    "tarea": 5,
    "question": "El aperitivo que acompaña a la bebida en bares y restaurantes se llama...",
    "options": {
      "a": "bocadillo.",
      "b": "tapa.",
      "c": "primer plato."
    },
    "answer": "b",
    "explanation": "La tapa es el aperitivo típico que acompaña a la bebida en bares y restaurantes antes de comer, junto a otras variantes como pinchos o raciones."
  },
  {
    "id": 5015,
    "tarea": 5,
    "question": "¿Dónde se tramita la tarjeta sanitaria?",
    "options": {
      "a": "En la comisaría de policía.",
      "b": "En el centro de salud.",
      "c": "En el Ministerio de Sanidad."
    },
    "answer": "b",
    "explanation": "La tarjeta sanitaria se tramita en el centro de salud que corresponde a tu domicilio (Consejería de Sanidad), no en la policía ni en el Ministerio."
  },
  {
    "id": 5016,
    "tarea": 5,
    "question": "¿Con cuántos hijos una familia es numerosa?",
    "options": {
      "a": "Con 1 hijo.",
      "b": "Con 2 hijos.",
      "c": "Con 3 hijos."
    },
    "answer": "c",
    "explanation": "En España una familia es numerosa a partir de 3 hijos, lo que da derecho a ayudas fiscales y descuentos en transporte o educación."
  },
  {
    "id": 5017,
    "tarea": 5,
    "question": "En España está permitido el matrimonio…",
    "options": {
      "a": "solo entre personas del mismo sexo.",
      "b": "entre personas del mismo y diferente sexo.",
      "c": "solo entre personas de diferente sexo."
    },
    "answer": "b",
    "explanation": "La legislación española permite el matrimonio (civil o religioso) tanto entre personas del mismo sexo como de diferente sexo."
  },
  {
    "id": 5018,
    "tarea": 5,
    "question": "Los propietarios de perros deben registrarlos en…",
    "options": {
      "a": "el Ministerio de Justicia.",
      "b": "la comisaría de policía.",
      "c": "el ayuntamiento."
    },
    "answer": "c",
    "explanation": "Los propietarios de perros deben registrarlos en el ayuntamiento de su municipio, además de identificarlos obligatoriamente con microchip."
  },
  {
    "id": 5019,
    "tarea": 5,
    "question": "Los principales ingredientes de la tortilla española son huevos y…",
    "options": {
      "a": "pimientos.",
      "b": "patatas.",
      "c": "tomates."
    },
    "answer": "b",
    "explanation": "Los ingredientes principales de la tortilla española (o tortilla de patatas) son huevos y patatas, a menudo acompañados de cebolla."
  },
  {
    "id": 5020,
    "tarea": 5,
    "question": "¿Cuál es uno de los platos más conocidos internacionalmente de la gastronomía española?",
    "options": {
      "a": "Gazpacho.",
      "b": "Pizza.",
      "c": "Pasta."
    },
    "answer": "a",
    "explanation": "El gazpacho (sopa fría de tomate, pepino, pimiento y ajo) es uno de los platos españoles más famosos internacionalmente; pizza y pasta son italianas."
  },
  {
    "id": 5021,
    "tarea": 5,
    "question": "¿Cuál de estos canales de televisión es público?",
    "options": {
      "a": "Tele 5.",
      "b": "La 1.",
      "c": "Antena 3."
    },
    "answer": "b",
    "explanation": "La 1 pertenece a la corporación pública RTVE (junto a La 2, Clan, 24 horas y Teledeporte). Tele 5 y Antena 3 son cadenas privadas."
  },
  {
    "id": 5022,
    "tarea": 5,
    "question": "En una comunidad de vecinos, una de las normas es…",
    "options": {
      "a": "abrir la puerta al cartero.",
      "b": "no molestar con ruido.",
      "c": "limpiar los espacios comunes."
    },
    "answer": "b",
    "explanation": "En una comunidad de vecinos es norma básica no molestar con ruido (sobre todo desde las 22:00 h), pagar cuotas, reciclar y cuidar las zonas comunes."
  },
  {
    "id": 5023,
    "tarea": 5,
    "question": "¿Cuál de estos es el principal ingrediente de la paella valenciana?",
    "options": {
      "a": "Arroz.",
      "b": "Chorizo.",
      "c": "Garbanzos."
    },
    "answer": "a",
    "explanation": "El ingrediente principal de la paella valenciana es el arroz, cocinado tradicionalmente con verduras, azafrán y carne o marisco."
  },
  {
    "id": 5024,
    "tarea": 5,
    "question": "La sidra es una bebida típica de…",
    "options": {
      "a": "Asturias.",
      "b": "Valencia.",
      "c": "Canarias."
    },
    "answer": "a",
    "explanation": "La sidra es la bebida típica con denominación de origen del Principado de Asturias, elaborada tradicionalmente a partir de manzana."
  },
  {
    "id": 5025,
    "tarea": 5,
    "question": "Los españoles tienen dos apellidos, el primero…",
    "options": {
      "a": "es obligatorio el de la madre.",
      "b": "es obligatorio el del padre.",
      "c": "puede ser el de la madre o el del padre."
    },
    "answer": "c",
    "explanation": "Los españoles tienen dos apellidos y los padres pueden elegir el orden: el primero puede ser el de la madre o el del padre libremente."
  },
  {
    "id": 5026,
    "tarea": 5,
    "question": "La Fiesta Nacional de España es el…",
    "options": {
      "a": "6 de diciembre.",
      "b": "15 de agosto.",
      "c": "12 de octubre."
    },
    "answer": "c",
    "explanation": "La Fiesta Nacional de España se celebra el 12 de octubre. No la confundas con el 6 de diciembre (Día de la Constitución) o el 15 de agosto (Asunción)."
  },
  {
    "id": 5027,
    "tarea": 5,
    "question": "¿Qué días suelen cerrar la mayoría de las tiendas o el pequeño comercio?",
    "options": {
      "a": "Los lunes.",
      "b": "Los domingos.",
      "c": "Los sábados por la tarde."
    },
    "answer": "b",
    "explanation": "La mayoría de tiendas y pequeños comercios abren de lunes a viernes y sábados por la mañana, permaneciendo cerrados los domingos."
  },
  {
    "id": 5028,
    "tarea": 5,
    "question": "¿Dónde se hace el pasaporte?",
    "options": {
      "a": "En el registro civil.",
      "b": "En una comisaría de policía.",
      "c": "En el ayuntamiento."
    },
    "answer": "b",
    "explanation": "El pasaporte, al igual que el DNI y la TIE, se tramita de forma presencial en una comisaría de policía (dependiente del Ministerio del Interior)."
  },
  {
    "id": 5029,
    "tarea": 5,
    "question": "El Ministerio de Igualdad es el encargado de luchar contra la violencia de género y la…",
    "options": {
      "a": "separación.",
      "b": "discriminación.",
      "c": "solidaridad."
    },
    "answer": "b",
    "explanation": "El Ministerio de Igualdad lucha contra la violencia de género y cualquier forma de discriminación, gestionando recursos como el teléfono 016."
  },
  {
    "id": 5030,
    "tarea": 5,
    "question": "¿Qué comunidad autónoma es conocida por la calidad de sus cavas?",
    "options": {
      "a": "Galicia.",
      "b": "Cataluña.",
      "c": "Castilla-La Mancha."
    },
    "answer": "b",
    "explanation": "Cataluña es la comunidad autónoma más conocida por sus denominaciones de origen de cavas (vinos espumosos), mientras que Asturias destaca por la sidra."
  },
  {
    "id": 5031,
    "tarea": 5,
    "question": "¿Qué documento se necesita para recibir atención médica en la sanidad pública?",
    "options": {
      "a": "El pasaporte.",
      "b": "La tarjeta sanitaria.",
      "c": "El certificado de nacimiento."
    },
    "answer": "b",
    "explanation": "La tarjeta sanitaria es el documento obligatorio que identifica al ciudadano para recibir atención médica, recetas o citas en la sanidad pública."
  },
  {
    "id": 5032,
    "tarea": 5,
    "question": "El horario de Canarias, con respecto a la Península, es de…",
    "options": {
      "a": "dos horas menos.",
      "b": "una hora menos.",
      "c": "una hora más."
    },
    "answer": "b",
    "explanation": "En las islas Canarias el horario es siempre una hora menos que en la Península y Baleares (UTC+0 en invierno y UTC+1 en verano)."
  },
  {
    "id": 5033,
    "tarea": 5,
    "question": "Para acceder a la Universidad se debe superar una prueba de evaluación llamada…",
    "options": {
      "a": "Selectividad.",
      "b": "Examen preuniversitario.",
      "c": "Prueba de Acceso a la Universidad."
    },
    "answer": "c",
    "explanation": "Para acceder a la universidad desde Bachillerato se debe superar la Prueba de Acceso a la Universidad (PAU), nombre oficial frente al coloquial Selectividad."
  },
  {
    "id": 5034,
    "tarea": 5,
    "question": "¿Cuál de estos productos necesita importar España de otros países?",
    "options": {
      "a": "Petróleo.",
      "b": "Aceite de oliva.",
      "c": "Medicamentos."
    },
    "answer": "a",
    "explanation": "España necesita importar petróleo y derivados por falta de producción propia; en cambio, produce y exporta aceite de oliva y medicamentos."
  },
  {
    "id": 5035,
    "tarea": 5,
    "question": "¿Qué tipo de impuestos tienen que pagar los ciudadanos en España?",
    "options": {
      "a": "Impuestos directos como el IRPF.",
      "b": "Impuestos indirectos como el IVA.",
      "c": "Impuestos directos e indirectos."
    },
    "answer": "c",
    "explanation": "En España los ciudadanos pagan impuestos directos sobre la renta o patrimonio (como el IRPF) e impuestos indirectos sobre el consumo (como el IVA)."
  },
  {
    "id": 5036,
    "tarea": 5,
    "question": "Los adultos sin bachillerato pueden estudiar en la universidad haciendo una prueba especial a partir de los…",
    "options": {
      "a": "18 años.",
      "b": "23 años.",
      "c": "25 años."
    },
    "answer": "c",
    "explanation": "Quienes tienen 25 años o más sin título de Bachillerato pueden acceder a la universidad mediante una prueba especial, preparada por ejemplo en los CEPA."
  },
  {
    "id": 5037,
    "tarea": 5,
    "question": "¿Dónde puede encontrarse la siguiente norma «No pisar el césped, ni arrancar flores»?",
    "options": {
      "a": "En zonas de recreo.",
      "b": "En los teatros.",
      "c": "En los estadios de fútbol."
    },
    "answer": "a",
    "explanation": "Normas como «No pisar el césped, ni arrancar flores» se encuentran en zonas de recreo y descanso al aire libre, como parques y jardines."
  },
  {
    "id": 5038,
    "tarea": 5,
    "question": "El bachillerato en España…",
    "options": {
      "a": "es obligatorio.",
      "b": "se compone de dos cursos académicos.",
      "c": "es la enseñanza a alumnos de 14 a 16 años."
    },
    "answer": "b",
    "explanation": "El Bachillerato es una etapa no obligatoria (de 16 a 18 años) compuesta por dos cursos académicos que da acceso a estudios superiores."
  },
  {
    "id": 5039,
    "tarea": 5,
    "question": "El Impuesto sobre el Valor Añadido (IVA) forma parte de los…",
    "options": {
      "a": "impuestos indirectos.",
      "b": "impuestos sobre la renta.",
      "c": "impuestos sobre sociedades."
    },
    "answer": "a",
    "explanation": "El IVA (Impuesto sobre el Valor Añadido) es un impuesto indirecto porque grava el consumo de bienes y servicios, no la renta personal ni empresarial."
  },
  {
    "id": 5040,
    "tarea": 5,
    "question": "¿Qué número reciben los trabajadores al comenzar su primer empleo?",
    "options": {
      "a": "El de la Seguridad Social.",
      "b": "El del pasaporte.",
      "c": "El número de servicio."
    },
    "answer": "a",
    "explanation": "Al comenzar su primer empleo, los trabajadores reciben el número de la Seguridad Social (en la Tesorería General) para registrar sus cotizaciones."
  },
  {
    "id": 5041,
    "tarea": 5,
    "question": "Los colegios públicos…",
    "options": {
      "a": "pueden decidir su número de plazas.",
      "b": "pueden contratar a los profesores que quieran.",
      "c": "son gratuitos."
    },
    "answer": "c",
    "explanation": "Los colegios públicos son laicos, gratuitos y financiados por la Administración pública, aunque tienen plazas limitadas según criterios como la cercanía."
  },
  {
    "id": 5042,
    "tarea": 5,
    "question": "¿Cuál de estos puertos es uno de los principales de España?",
    "options": {
      "a": "Tenerife.",
      "b": "Alicante.",
      "c": "Algeciras."
    },
    "answer": "c",
    "explanation": "Algeciras es uno de los puertos marítimos más importantes de España, junto con Barcelona, Las Palmas, Bilbao, Valencia y Vigo."
  },
  {
    "id": 5043,
    "tarea": 5,
    "question": "Un colegio concertado es un colegio privado que…",
    "options": {
      "a": "recibe dinero de la Administración.",
      "b": "financian los padres de los alumnos.",
      "c": "recibe dinero de los bancos."
    },
    "answer": "a",
    "explanation": "Un colegio concertado es un centro privado que recibe subvenciones de la Administración pública; los privados puros los financian solo las familias."
  },
  {
    "id": 5044,
    "tarea": 5,
    "question": "España exporta productos principalmente a países…",
    "options": {
      "a": "de Hispanoamérica.",
      "b": "de la Unión Europea.",
      "c": "del norte de África."
    },
    "answer": "b",
    "explanation": "España exporta sus productos (automóviles, frutas, aceite, vino, calzado) principalmente a los demás países socios de la Unión Europea."
  },
  {
    "id": 5045,
    "tarea": 5,
    "question": "Las bibliotecas públicas son gratuitas para…",
    "options": {
      "a": "todos.",
      "b": "los parados.",
      "c": "los niños."
    },
    "answer": "a",
    "explanation": "Las bibliotecas públicas son de acceso gratuito para todas las personas y ofrecen préstamo de libros, sala de estudio, ordenadores y wifi."
  },
  {
    "id": 5046,
    "tarea": 5,
    "question": "¿Cuál de estos productos exporta España más que importa?",
    "options": {
      "a": "Gas.",
      "b": "Ropa.",
      "c": "Calzado."
    },
    "answer": "c",
    "explanation": "España exporta más de lo que importa productos como calzado, automóviles, frutas, vino, aceite y medicamentos; en cambio, importa gas y textiles."
  },
  {
    "id": 5047,
    "tarea": 5,
    "question": "Una persona mayor de 18 años puede obtener el título de Graduado en Educación Secundaria Obligatoria en…",
    "options": {
      "a": "un Centro de Educación de Personas Adultas.",
      "b": "un centro de enseñanza primaria.",
      "c": "una universidad."
    },
    "answer": "a",
    "explanation": "Las personas mayores de 18 años pueden obtener el título de Graduado en ESO en un Centro de Educación de Personas Adultas (CEPA)."
  },
  {
    "id": 5048,
    "tarea": 5,
    "question": "La formación profesional…",
    "options": {
      "a": "es para mayores de 25 años.",
      "b": "puede ser de grado medio o superior.",
      "c": "es obligatoria."
    },
    "answer": "b",
    "explanation": "La Formación Profesional (FP) no es obligatoria y ofrece FP Básica, ciclos de Grado Medio (título de Técnico) y de Grado Superior."
  },
  {
    "id": 5049,
    "tarea": 5,
    "question": "¿Adónde vamos para ver al médico de familia o al pediatra?",
    "options": {
      "a": "Al hospital.",
      "b": "Al centro de salud.",
      "c": "A la farmacia."
    },
    "answer": "b",
    "explanation": "Para ver al médico de familia o al pediatra (atención primaria) se acude al centro de salud; el hospital es para ingresos, urgencias o cirugía."
  },
  {
    "id": 5050,
    "tarea": 5,
    "question": "¿Para cuántos años vale la tarjeta sanitaria europea?",
    "options": {
      "a": "Para un año.",
      "b": "Para dos años.",
      "c": "Para 10 años."
    },
    "answer": "b",
    "explanation": "La tarjeta sanitaria europea, que permite recibir atención médica durante estancias temporales en otros países de la UE, tiene una validez de dos años."
  },
  {
    "id": 5051,
    "tarea": 5,
    "question": "¿A qué hora se cena normalmente en España?",
    "options": {
      "a": "A las 18 h.",
      "b": "A las 23 h.",
      "c": "A las 21 o 22 h."
    },
    "answer": "c",
    "explanation": "En España los horarios de comida son más tardíos: el desayuno suele ser de 7:30 a 8:30, la comida de 14:00 a 15:30 y la cena entre las 21:00 y 22:00 h."
  },
  {
    "id": 5052,
    "tarea": 5,
    "question": "¿Cuál es el número de teléfono único para cualquier emergencia?",
    "options": {
      "a": "060.",
      "b": "112.",
      "c": "911."
    },
    "answer": "b",
    "explanation": "El 112 es el teléfono único y gratuito para cualquier emergencia (sanitaria, incendio, salvamento o seguridad) en España y en toda la UE."
  },
  {
    "id": 5053,
    "tarea": 5,
    "question": "¿Cuál de estos periódicos se publica a nivel nacional?",
    "options": {
      "a": "El Diario Vasco.",
      "b": "El País.",
      "c": "La Voz de Galicia."
    },
    "answer": "b",
    "explanation": "El País es un periódico de difusión nacional (como ABC, El Mundo, La Razón o La Vanguardia); El Diario Vasco y La Voz de Galicia son regionales."
  },
  {
    "id": 5054,
    "tarea": 5,
    "question": "¿Dónde se pueden enviar cartas y paquetes?",
    "options": {
      "a": "En las librerías y papelerías.",
      "b": "En los mercados municipales.",
      "c": "En las oficinas de correos."
    },
    "answer": "c",
    "explanation": "Las oficinas de Correos son los establecimientos encargados de enviar cartas y paquetes postales en España."
  },
  {
    "id": 5055,
    "tarea": 5,
    "question": "¿Cuándo se puede llamar al número de teléfono para atención a víctimas de violencia de género?",
    "options": {
      "a": "Las 24 horas del día.",
      "b": "En horario de mañana.",
      "c": "De lunes a viernes."
    },
    "answer": "a",
    "explanation": "El teléfono 016 de atención a víctimas de violencia de género es gratuito, confidencial y funciona las 24 horas del día durante todo el año."
  },
  {
    "id": 5056,
    "tarea": 5,
    "question": "La organización que trabaja para conseguir la integración de las personas con discapacidad visual es…",
    "options": {
      "a": "la ONCE.",
      "b": "Unicef.",
      "c": "Cáritas."
    },
    "answer": "a",
    "explanation": "La ONCE (Organización Nacional de Ciegos Españoles) trabaja por la integración y derechos de las personas con discapacidad visual."
  },
  {
    "id": 5057,
    "tarea": 5,
    "question": "El Camino de Santiago es…",
    "options": {
      "a": "Patrimonio de la Humanidad.",
      "b": "una vía de ferrocarril.",
      "c": "una ruta para excursionistas."
    },
    "answer": "a",
    "explanation": "El Camino de Santiago es una de las rutas de peregrinación más importantes de Europa y está declarado Patrimonio de la Humanidad."
  },
  {
    "id": 5058,
    "tarea": 5,
    "question": "¿Cuál es el canal de televisión estatal que transmite noticias de actualidad nacional e internacional continuamente?",
    "options": {
      "a": "Teledeporte.",
      "b": "La 1.",
      "c": "Canal 24 horas."
    },
    "answer": "c",
    "explanation": "Canal 24 horas pertenece a RTVE y emite noticias nacionales e internacionales continuamente; Teledeporte es de deportes y La 1, generalista."
  },
  {
    "id": 5059,
    "tarea": 5,
    "question": "El teléfono gratuito para las víctimas de violencia de género es el…",
    "options": {
      "a": "091.",
      "b": "112.",
      "c": "016."
    },
    "answer": "c",
    "explanation": "El 016 es el teléfono gratuito y anónimo para víctimas de violencia de género (no deja rastro en la factura); el 112 es para emergencias generales."
  },
  {
    "id": 5060,
    "tarea": 5,
    "question": "En España, la red de trenes puede ser de larga distancia, de media distancia y…",
    "options": {
      "a": "de cercanías.",
      "b": "rural.",
      "c": "transnacional."
    },
    "answer": "a",
    "explanation": "La red de trenes en España se divide en trenes de larga distancia, media distancia y cercanías (que conectan las ciudades con sus alrededores)."
  },
  {
    "id": 5061,
    "tarea": 5,
    "question": "¿Qué está prohibido en la puerta de un colegio?",
    "options": {
      "a": "Fumar un cigarrillo.",
      "b": "Conducir un coche.",
      "c": "Vender refrescos."
    },
    "answer": "a",
    "explanation": "Está prohibido fumar en espacios públicos frente a centros educativos o sanitarios, como en la puerta de un colegio o de un hospital."
  },
  {
    "id": 5062,
    "tarea": 5,
    "question": "¿Qué título se obtiene al finalizar un ciclo de grado medio de formación profesional?",
    "options": {
      "a": "Bachiller.",
      "b": "Técnico.",
      "c": "Graduado en ESO."
    },
    "answer": "b",
    "explanation": "Al completar un ciclo de Formación Profesional de Grado Medio se obtiene el título de Técnico (con Grado Superior, el de Técnico Superior)."
  },
  {
    "id": 5063,
    "tarea": 5,
    "question": "¿Qué título se obtiene tras realizar una tesis doctoral en España?",
    "options": {
      "a": "Máster.",
      "b": "Graduado.",
      "c": "Doctor."
    },
    "answer": "c",
    "explanation": "En la universidad española hay tres ciclos: Grado, Máster y Doctorado; tras realizar y defender la tesis doctoral se obtiene el título de Doctor."
  },
  {
    "id": 5064,
    "tarea": 5,
    "question": "¿Dónde se compran las medicinas con receta?",
    "options": {
      "a": "En el hospital",
      "b": "En el centro de salud.",
      "c": "En la farmacia."
    },
    "answer": "c",
    "explanation": "Las medicinas con o sin receta médica se adquieren en las farmacias, nunca en el centro de salud ni en el hospital."
  },
  {
    "id": 5065,
    "tarea": 5,
    "question": "¿Cuál de estas tres recomendaciones podemos encontrar en un parque?",
    "options": {
      "a": "No pisar el césped.",
      "b": "Se recomienda pagar el billete con el dinero justo.",
      "c": "Respetar las normas sobre equipaje."
    },
    "answer": "a",
    "explanation": "En parques y jardines es habitual la recomendación «No pisar el césped»; pagar el billete justo y cuidar el equipaje son normas del transporte público."
  },
  {
    "id": 5066,
    "tarea": 5,
    "question": "¿Cuál de las siguientes cosas es obligatoria para el propietario de un coche en España?",
    "options": {
      "a": "El garaje",
      "b": "El seguro.",
      "c": "La alarma."
    },
    "answer": "b",
    "explanation": "Todo propietario de un coche debe tener obligatoriamente el seguro del vehículo al día, además de matricularlo y pasar la ITV."
  },
  {
    "id": 5067,
    "tarea": 5,
    "question": "El aeropuerto Adolfo Suárez está en…",
    "options": {
      "a": "Barcelona.",
      "b": "Madrid",
      "c": "Bilbao."
    },
    "answer": "b",
    "explanation": "El aeropuerto internacional Adolfo Suárez Madrid-Barajas está en Madrid (el de Barcelona se llama Josep Tarradellas Barcelona-El Prat)."
  },
  {
    "id": 5068,
    "tarea": 5,
    "question": "En un coche es obligatorio el uso del cinturón de seguridad...",
    "options": {
      "a": "solo en el asiento del conductor.",
      "b": "en los asientos delanteros.",
      "c": "en todos los asientos."
    },
    "answer": "c",
    "explanation": "En España es obligatorio el uso del cinturón de seguridad para todos los ocupantes del coche, tanto en los asientos delanteros como en los traseros."
  },
  {
    "id": 5069,
    "tarea": 5,
    "question": "¿Cuál es el límite de velocidad en autopista?",
    "options": {
      "a": "90 km/h.",
      "b": "120 km/h.",
      "c": "150 km/h."
    },
    "answer": "b",
    "explanation": "El límite máximo de velocidad en autopista y autovía es de 120 km/h (en carretera convencional es de 90 km/h y en ciudad, de 20 a 50 km/h)."
  },
  {
    "id": 5070,
    "tarea": 5,
    "question": "Ceder el asiento a las personas con movilidad reducida es una norma que encontramos indicada en…",
    "options": {
      "a": "el transporte público.",
      "b": "las bibliotecas.",
      "c": "los museos."
    },
    "answer": "a",
    "explanation": "Ceder el asiento a personas con movilidad reducida, mayores o embarazadas es una norma básica de cortesía indicada en el transporte público."
  },
  {
    "id": 5071,
    "tarea": 5,
    "question": "¿Cuál es el medio de transporte público que tiene una luz verde encendida si está libre?",
    "options": {
      "a": "El autobús.",
      "b": "El taxi.",
      "c": "El tranvía."
    },
    "answer": "b",
    "explanation": "En circulación, el taxi indica que está disponible mediante una luz verde encendida en el techo o el cartel de «Libre»."
  },
  {
    "id": 5072,
    "tarea": 5,
    "question": "¿Qué debes hacer si tienes un perro?",
    "options": {
      "a": "Pasearlo sin correa.",
      "b": "Ponerle un microchip y vacunarlo",
      "c": "No recoger sus excrementos."
    },
    "answer": "b",
    "explanation": "Quien tenga un perro debe ponerle microchip y vacunarlo, contratar un seguro civil, pasearlo con correa y recoger sus excrementos."
  },
  {
    "id": 5073,
    "tarea": 5,
    "question": "Los españoles necesitan el pasaporte para viajar a…",
    "options": {
      "a": "Italia.",
      "b": "China.",
      "c": "Alemania."
    },
    "answer": "b",
    "explanation": "Los españoles necesitan pasaporte para viajar a países fuera de la Unión Europea y del espacio Schengen, como China; para Italia o Alemania basta el DNI."
  },
  {
    "id": 5074,
    "tarea": 5,
    "question": "¿Cuál es la edad mínima para trabajar en España?",
    "options": {
      "a": "16 años.",
      "b": "18 años.",
      "c": "21 años."
    },
    "answer": "a",
    "explanation": "La edad mínima legal para trabajar en España es de 16 años, la misma edad a la que finaliza la enseñanza secundaria obligatoria (ESO)."
  },
  {
    "id": 5075,
    "tarea": 5,
    "question": "¿Cuál es el sector de mayor peso en la economía española?",
    "options": {
      "a": "Agricultura.",
      "b": "Servicios.",
      "c": "Construcción."
    },
    "answer": "b",
    "explanation": "El sector terciario o de servicios (turismo, comercio, banca, etc.) es el de mayor peso en la economía española, por delante de industria y agricultura."
  },
  {
    "id": 5076,
    "tarea": 5,
    "question": "España es innovadora en el sector de…",
    "options": {
      "a": "la ingeniería aeroespacial.",
      "b": "las energías renovables.",
      "c": "la energía nuclear."
    },
    "answer": "b",
    "explanation": "España destaca por su desarrollo e innovación en energías renovables, además de biotecnología, sector farmacéutico y transportes."
  },
  {
    "id": 5077,
    "tarea": 5,
    "question": "¿Cómo se llama la ley laboral más importante de España?",
    "options": {
      "a": "La Constitución.",
      "b": "El Estatuto de los Trabajadores.",
      "c": "El Servicio Público de Empleo Estatal."
    },
    "answer": "b",
    "explanation": "El Estatuto de los Trabajadores es la ley laboral más importante de España y regula los derechos, deberes y relaciones en el trabajo."
  },
  {
    "id": 5078,
    "tarea": 5,
    "question": "¿Cuál de estos establecimientos está abierto 24 horas si es necesario?",
    "options": {
      "a": "Farmacia.",
      "b": "Pescadería.",
      "c": "Librería."
    },
    "answer": "a",
    "explanation": "Las farmacias cuentan con un horario mínimo y un servicio de guardia que garantiza la atención durante las 24 horas del día si es necesario."
  },
  {
    "id": 5079,
    "tarea": 5,
    "question": "La educación infantil en España…",
    "options": {
      "a": "es obligatoria.",
      "b": "tiene dos ciclos.",
      "c": "empieza a los 4 años."
    },
    "answer": "b",
    "explanation": "La educación infantil (de 0 a 6 años) no es obligatoria y tiene dos ciclos: el primero hasta los 3 años y el segundo de los 3 a los 6 años (gratuito)."
  },
  {
    "id": 5080,
    "tarea": 5,
    "question": "¿Cuándo empieza el calendario escolar?",
    "options": {
      "a": "En agosto.",
      "b": "En septiembre.",
      "c": "En octubre."
    },
    "answer": "b",
    "explanation": "El calendario escolar en España empieza en septiembre y termina en junio, aunque cada comunidad autónoma fija las fechas exactas."
  },
  {
    "id": 5081,
    "tarea": 5,
    "question": "Las Escuelas Oficiales de Idiomas…",
    "options": {
      "a": "son centros de enseñanza privada.",
      "b": "son para mayores de 16 años.",
      "c": "dependen del Instituto Cervantes."
    },
    "answer": "b",
    "explanation": "Las Escuelas Oficiales de Idiomas (EOI) son centros públicos de régimen especial y exigen tener 16 años o más para acceder."
  },
  {
    "id": 5082,
    "tarea": 5,
    "question": "¿Cuál es el documento que recoge los años de cotización a la Seguridad Social?",
    "options": {
      "a": "Informe de vida laboral.",
      "b": "Recibo de finiquito.",
      "c": "Certificado de profesionalidad."
    },
    "answer": "a",
    "explanation": "El informe de vida laboral es el documento oficial que recoge todos los años cotizados a la Seguridad Social, las empresas y tipos de contrato."
  },
  {
    "id": 5083,
    "tarea": 5,
    "question": "Los convenios colectivos de una empresa son los que se firman con los representantes de los trabajadores sobre…",
    "options": {
      "a": "las condiciones laborales.",
      "b": "el futuro de la empresa.",
      "c": "la relación con los clientes."
    },
    "answer": "a",
    "explanation": "Los convenios colectivos son acuerdos firmados entre la empresa y los representantes de los trabajadores (sindicatos) sobre las condiciones laborales."
  },
  {
    "id": 5084,
    "tarea": 5,
    "question": "¿En cuál de estos sectores destaca España?",
    "options": {
      "a": "En el turismo.",
      "b": "En la industria automovilística.",
      "c": "En tecnología digital."
    },
    "answer": "a",
    "explanation": "El turismo es uno de los sectores en los que más destaca España a nivel mundial (tercer país en turistas extranjeros) y un gran motor de empleo."
  }
];
