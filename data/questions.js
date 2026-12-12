// Banco oficial de 300 preguntas del Manual CCSE 2027 (Instituto Cervantes)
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "c"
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
    "answer": "c"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "a"
  },
  {
    "id": 2001,
    "tarea": 2,
    "question": "En España, la Constitución obliga a todos los ciudadanos a practicar una religión.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b"
  },
  {
    "id": 2002,
    "tarea": 2,
    "question": "Los españoles que obtienen la nacionalidad por residencia deben esperar tres años para poder votar en las elecciones.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b"
  },
  {
    "id": 2003,
    "tarea": 2,
    "question": "En España, la Constitución prohíbe la tortura y la pena de muerte.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2004,
    "tarea": 2,
    "question": "El funcionamiento de los partidos políticos tiene que ser democrático.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2005,
    "tarea": 2,
    "question": "Se puede obligar a alguien a decir cuáles son sus ideas políticas o religiosas.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b"
  },
  {
    "id": 2006,
    "tarea": 2,
    "question": "Se puede limitar a una persona el derecho a entrar y salir libremente de España por motivos ideológicos.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b"
  },
  {
    "id": 2007,
    "tarea": 2,
    "question": "La educación primaria (de 6 a 12 años) es gratuita y obligatoria.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2008,
    "tarea": 2,
    "question": "La Constitución garantiza el derecho de los españoles a una vivienda digna.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2009,
    "tarea": 2,
    "question": "En España la policía puede entrar en cualquier casa sin resolución judicial en cualquier momento.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b"
  },
  {
    "id": 2010,
    "tarea": 2,
    "question": "Se garantiza el secreto de las comunicaciones de los españoles, salvo resolución judicial.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2011,
    "tarea": 2,
    "question": "La Constitución reconoce el derecho de los ciudadanos a asociarse libremente.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2012,
    "tarea": 2,
    "question": "Los profesores pueden enseñar con libertad, dentro de los límites de la Constitución.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2013,
    "tarea": 2,
    "question": "La Constitución reconoce únicamente los derechos fundamentales de los españoles.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b"
  },
  {
    "id": 2014,
    "tarea": 2,
    "question": "Los ciudadanos deben colaborar con los jueces si se lo piden.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2015,
    "tarea": 2,
    "question": "La ley limita el acceso de terceras personas a datos de carácter personal.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2016,
    "tarea": 2,
    "question": "La libertad de prensa está limitada por el respeto al honor de las personas.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2017,
    "tarea": 2,
    "question": "En España las causas de separación y divorcio están reguladas por la ley.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso"
    },
    "answer": "a"
  },
  {
    "id": 2018,
    "tarea": 2,
    "question": "La atención sanitaria gratuita es solo para personas mayores de 65 años.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b"
  },
  {
    "id": 2019,
    "tarea": 2,
    "question": "En España los hombres y las mujeres tienen los mismos derechos.",
    "options": {
      "a": "Verdadero",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2020,
    "tarea": 2,
    "question": "La enseñanza obligatoria consta de dos etapas: educación primaria y educación secundaria obligatoria.",
    "options": {
      "a": "Verdadero",
      "b": "Falso"
    },
    "answer": "a"
  },
  {
    "id": 2021,
    "tarea": 2,
    "question": "En España hay una religión oficial.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b"
  },
  {
    "id": 2022,
    "tarea": 2,
    "question": "La atención sanitaria pública es gratuita.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2023,
    "tarea": 2,
    "question": "La enseñanza básica en España es solo para los extranjeros.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b"
  },
  {
    "id": 2024,
    "tarea": 2,
    "question": "En España está reconocido el derecho de asociación.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2025,
    "tarea": 2,
    "question": "¿Garantiza la ley el cumplimiento de los convenios colectivos?",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2026,
    "tarea": 2,
    "question": "Los trabajadores tienen derecho a hacer huelga.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2027,
    "tarea": 2,
    "question": "La libertad ideológica está garantizada solo en parte del territorio nacional.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b"
  },
  {
    "id": 2028,
    "tarea": 2,
    "question": "Todos los ciudadanos tienen acceso al sistema de Seguridad Social público, excepto si están desempleados.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b"
  },
  {
    "id": 2029,
    "tarea": 2,
    "question": "Todos tienen derecho a disfrutar de un medio ambiente adecuado para el desarrollo de la persona, así como el deber de conservarlo.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2030,
    "tarea": 2,
    "question": "En España, los poderes públicos deben proteger la salud y promover el deporte.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2031,
    "tarea": 2,
    "question": "La enseñanza básica en España es obligatoria y gratuita.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2032,
    "tarea": 2,
    "question": "La ley prohíbe la discriminación por cualquier circunstancia personal o social.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2033,
    "tarea": 2,
    "question": "En España, los ciudadanos pueden desplazarse libremente por todo el territorio nacional.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2034,
    "tarea": 2,
    "question": "Los jueces administran la justicia en España según las indicaciones del Gobierno.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "b"
  },
  {
    "id": 2035,
    "tarea": 2,
    "question": "Los españoles deben ayudar en los casos de catástrofe o calamidad pública.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
  },
  {
    "id": 2036,
    "tarea": 2,
    "question": "En España los ciudadanos pueden elegir en qué ciudad quieren vivir.",
    "options": {
      "a": "Verdadero.",
      "b": "Falso."
    },
    "answer": "a"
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
    "answer": "c"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "c"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "c"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "c"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "b"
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
    "answer": "a"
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
    "answer": "a"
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
    "answer": "a"
  }
];
