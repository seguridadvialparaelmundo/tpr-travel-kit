// ============================================
// DATOS DE LAS 21 PALABRAS ESENCIALES TPR
// Basado en la guía de viaje para Grecia, Turquía y Serbia
// ============================================

import { 
  LanguageConfig, 
  VocabularyWord, 
  CulturalAlert,
  Language 
} from './types';

// ============================================
// CONFIGURACIÓN DE IDIOMAS
// ============================================

export const LANGUAGES: LanguageConfig[] = [
  {
    code: 'greek',
    name: 'Griego',
    nativeName: 'Ελληνικά',
    flag: '🇬🇷',
    alphabet: 'Griego (24 letras)',
    difficulty: 'hard'
  },
  {
    code: 'turkish',
    name: 'Turco',
    nativeName: 'Türkçe',
    flag: '🇹🇷',
    alphabet: 'Latino (modificado)',
    difficulty: 'medium'
  },
  {
    code: 'serbian',
    name: 'Serbio',
    nativeName: 'Српски',
    flag: '🇷🇸',
    alphabet: 'Cirílico y Latino',
    difficulty: 'medium'
  }
];

// ============================================
// ALERTAS CULTURALES POR PAÍS
// ============================================

export const CULTURAL_ALERTS: CulturalAlert[] = [
  // Grecia
  {
    language: 'greek',
    gesture: 'Palma abierta cerca de la cara (Moutza)',
    warning: '¡INSULTO GRAVE! Este gesto es extremadamente ofensivo en Grecia.',
    safeAlternatives: ['Saludo suave con mano', 'Pulgar arriba', 'Mano en pecho']
  },
  {
    language: 'greek',
    gesture: 'Signo OK (círculo con dedos)',
    warning: 'Ofensivo en Grecia, puede interpretarse como insulto.',
    safeAlternatives: ['Asentir con cabeza', 'Pulgar arriba para acuerdo']
  },
  {
    language: 'greek',
    gesture: 'Cuernos (índice + meñique)',
    warning: 'Insulto grave en Grecia, evitar completamente.',
    safeAlternatives: ['Seña de victoria con dos dedos', 'Palma abierta saludando']
  },
  // Turquía
  {
    language: 'turkish',
    gesture: 'Mostrar planta del pie hacia alguien',
    warning: 'Muy ofensivo en Turquía, se considera sucio y despectivo.',
    safeAlternatives: ['Mantener pies en el suelo', 'Sentarse con pies hacia abajo']
  },
  {
    language: 'turkish',
    gesture: 'Pulgar abajo',
    warning: 'Extremadamente ofensivo en Turquía.',
    safeAlternatives: ['Movimiento de mano negando suavemente', 'Decir "Hayır"']
  },
  {
    language: 'turkish',
    gesture: 'Puño con pulgar entre dedos',
    warning: 'Gesto ofensivo en Turquía.',
    safeAlternatives: ['Manos juntas en señal de respeto', 'Mano en pecho']
  },
  // Serbia
  {
    language: 'serbian',
    gesture: 'Cuernos (rock/metal)',
    warning: 'Puede interpretarse como ofensa nacionalista en Serbia.',
    safeAlternatives: ['Apretón de manos firme', 'Contacto visual directo']
  },
  {
    language: 'serbian',
    gesture: 'Levantar 3 dedos (serbio)',
    warning: 'Tiene simbolismo político fuerte, evitar como turista.',
    safeAlternatives: ['Pulgar arriba', 'Mano en pecho', 'Saludo normal']
  }
];

// ============================================
// LAS 21 PALABRAS ESENCIALES
// ============================================

export const VOCABULARY: VocabularyWord[] = [
  // === SALUDOS/CORTESÍA (Zona: Cabeza) ===
  {
    id: 'hola',
    spanish: 'Hola',
    category: 'greetings',
    bodyZone: 'head',
    gesture: {
      emoji: '👋',
      description: 'Ondear mano frente a frente',
      bodyZone: 'head',
      instructions: 'Levanta la mano a la altura del rostro y mueve los dedos de lado a lado suavemente.'
    },
    translations: {
      greek: { native: 'Γεια σας', phonetic: 'YAH-sas' },
      turkish: { native: 'Merhaba', phonetic: 'mehr-HAH-bah' },
      serbian: { native: 'Zdravo', phonetic: 'ZDRAH-voh' }
    }
  },
  {
    id: 'gracias',
    spanish: 'Gracias',
    category: 'greetings',
    bodyZone: 'head',
    gesture: {
      emoji: '🙏',
      description: 'Mano en pecho + inclinación',
      bodyZone: 'torso',
      instructions: 'Coloca la mano derecha sobre el pecho e inclina ligeramente la cabeza hacia adelante.'
    },
    translations: {
      greek: { native: 'Ευχαριστώ', phonetic: 'ef-hah-rees-TOH' },
      turkish: { native: 'Teşekkür ederim', phonetic: 'teh-shek-uer eh-der-eem' },
      serbian: { native: 'Hvala', phonetic: 'HVAH-lah' }
    }
  },
  {
    id: 'por-favor',
    spanish: 'Por favor',
    category: 'greetings',
    bodyZone: 'head',
    gesture: {
      emoji: '🤲',
      description: 'Palmas juntas, gesto de súplica',
      bodyZone: 'hands',
      instructions: 'Junta las palmas de las manos frente al pecho, ligeramente inclinado.'
    },
    translations: {
      greek: { native: 'Παρακαλώ', phonetic: 'pah-rah-kah-LOH' },
      turkish: { native: 'Lütfen', phonetic: 'loot-FEN' },
      serbian: { native: 'Molim', phonetic: 'MOH-leem' }
    }
  },
  {
    id: 'disculpe',
    spanish: 'Disculpe',
    category: 'greetings',
    bodyZone: 'head',
    gesture: {
      emoji: '✋',
      description: 'Palma hacia adelante (STOP suave)',
      bodyZone: 'hands',
      instructions: 'Extiende la mano con la palma hacia afuera, a la altura del pecho.'
    },
    translations: {
      greek: { native: 'Με συγχωρείτε', phonetic: 'me seen-ho-REE-teh' },
      turkish: { native: 'Bakar mısınız?', phonetic: 'bah-kar muh-suhn-nuhz' },
      serbian: { native: 'Izvinite', phonetic: 'eez-VEE-nee-teh' }
    }
  },
  {
    id: 'salud',
    spanish: '¡Salud!',
    category: 'greetings',
    bodyZone: 'head',
    gesture: {
      emoji: '🥂',
      description: 'Levantar mano como brindis',
      bodyZone: 'hands',
      instructions: 'Levanta la mano como sosteniendo una copa, hace contacto visual.'
    },
    translations: {
      greek: { native: 'Στην υγειά μας', phonetic: 'stin ee-YAH mas' },
      turkish: { native: 'Şerefe', phonetic: 'sheh-reh-FEH' },
      serbian: { native: 'Živeli', phonetic: 'ZHEE-veh-lee' }
    },
    culturalNotes: {
      serbian: 'Es importante hacer contacto visual al decir "Živeli".'
    }
  },

  // === NÚCLEO (Zona: Torso) ===
  {
    id: 'si',
    spanish: 'Sí',
    category: 'core',
    bodyZone: 'torso',
    gesture: {
      emoji: '👍',
      description: 'Cabeza asiente + pulgar arriba',
      bodyZone: 'head',
      instructions: 'Asiente con la cabeza mientras extiendes el pulgar hacia arriba.'
    },
    translations: {
      greek: { native: 'Ναι', phonetic: 'neh' },
      turkish: { native: 'Evet', phonetic: 'eh-VET' },
      serbian: { native: 'Da', phonetic: 'DAH' }
    }
  },
  {
    id: 'no',
    spanish: 'No',
    category: 'core',
    bodyZone: 'torso',
    gesture: {
      emoji: '🙅',
      description: 'Cabeza niega + índice cruzado',
      bodyZone: 'head',
      instructions: 'Mueve la cabeza de lado a lado mientras cruzas el índice frente a ti.'
    },
    translations: {
      greek: { native: 'Όχι', phonetic: 'OH-hee' },
      turkish: { native: 'Hayır', phonetic: 'hah-YUHR' },
      serbian: { native: 'Ne', phonetic: 'NEH' }
    }
  },
  {
    id: 'no-entiendo',
    spanish: 'No entiendo',
    category: 'core',
    bodyZone: 'torso',
    gesture: {
      emoji: '🤔',
      description: 'Mano en sien + hombros encogidos',
      bodyZone: 'head',
      instructions: 'Coloca la mano en la sien, encoge los hombros y mueve la cabeza ligeramente.'
    },
    translations: {
      greek: { native: 'Δεν καταλαβαίνω', phonetic: 'dhen kah-tah-lah-VEH-no' },
      turkish: { native: 'Anlamıyorum', phonetic: 'an-la-muh-yoo-ruhm' },
      serbian: { native: 'Ne razumem', phonetic: 'neh rah-ZOO-mehm' }
    }
  },
  {
    id: 'ingles',
    spanish: '¿Inglés?',
    category: 'core',
    bodyZone: 'torso',
    gesture: {
      emoji: '🗣️',
      description: 'Señalar boca + ceja arriba',
      bodyZone: 'head',
      instructions: 'Señala tu boca mientras levantas las cejas con expresión interrogante.'
    },
    translations: {
      greek: { native: 'Μιλάτε αγγλικά;', phonetic: 'mee-LAH-teh ang-glee-KAH' },
      turkish: { native: 'İngilizce biliyor musunuz?', phonetic: 'een-gee-LEEZ-jeh bee-lee-YOR moo-suh-nuhz' },
      serbian: { native: 'Govorite li engleski?', phonetic: 'go-vo-REE-teh lee ENG-les-kee' }
    }
  },
  {
    id: 'ayuda',
    spanish: '¡Ayuda!',
    category: 'core',
    bodyZone: 'torso',
    gesture: {
      emoji: '🆘',
      description: 'Ambas manos extendidas, palmas arriba',
      bodyZone: 'hands',
      instructions: 'Extiende ambas manos con las palmas hacia arriba, expresión de súplica.'
    },
    translations: {
      greek: { native: 'Βοήθεια!', phonetic: 'voh-EE-thee-yah' },
      turkish: { native: 'İmdat!', phonetic: 'eem-DAT' },
      serbian: { native: 'Pomoć!', phonetic: 'POH-mohtch' }
    }
  },

  // === NAVEGACIÓN (Zona: Piernas) ===
  {
    id: 'donde',
    spanish: '¿Dónde?',
    category: 'navigation',
    bodyZone: 'legs',
    gesture: {
      emoji: '🔍',
      description: 'Brazos en círculo amplio',
      bodyZone: 'hands',
      instructions: 'Extiende los brazos formando un círculo amplio, mirando alrededor.'
    },
    translations: {
      greek: { native: 'Πού είναι;', phonetic: 'poo EE-neh' },
      turkish: { native: 'Nerede?', phonetic: 'neh-reh-DEH' },
      serbian: { native: 'Gde je?', phonetic: 'gdeh yeh' }
    }
  },
  {
    id: 'bano',
    spanish: 'Baño',
    category: 'navigation',
    bodyZone: 'legs',
    gesture: {
      emoji: '🚽',
      description: 'Índice señalando hacia abajo',
      bodyZone: 'hands',
      instructions: 'Señala hacia abajo con el índice, con expresión de urgencia.'
    },
    translations: {
      greek: { native: 'Τουαλέτα', phonetic: 'too-a-LE-ta' },
      turkish: { native: 'Tuvalet', phonetic: 'too-va-LET' },
      serbian: { native: 'Toalet', phonetic: 'twah-LET' }
    }
  },

  // === COMERCIO (Zona: Manos) ===
  {
    id: 'cuanto',
    spanish: '¿Cuánto?',
    category: 'commerce',
    bodyZone: 'hands',
    gesture: {
      emoji: '💸',
      description: 'Frotar pulgar e índice',
      bodyZone: 'hands',
      instructions: 'Frota el pulgar contra el índice como contando billetes.'
    },
    translations: {
      greek: { native: 'Πόσο κάνει;', phonetic: 'POH-soh KAH-nee' },
      turkish: { native: 'Kaç para?', phonetic: 'kach PAH-rah' },
      serbian: { native: 'Koliko košta?', phonetic: 'koh-LEE-koh KOHSH-tah' }
    }
  },
  {
    id: 'cuenta',
    spanish: 'La cuenta',
    category: 'commerce',
    bodyZone: 'hands',
    gesture: {
      emoji: '📝',
      description: 'Firmar/recibir papel',
      bodyZone: 'hands',
      instructions: 'Haz gesto de escribir en la palma o recibir un papel.'
    },
    translations: {
      greek: { native: 'Το λογαριασμό', phonetic: 'loh-ghah-ryahs-MOH' },
      turkish: { native: 'Hesap, lütfen', phonetic: 'heh-sap loot-FEN' },
      serbian: { native: 'Račun, molim', phonetic: 'RAH-choon MOH-leem' }
    }
  },
  {
    id: 'tarjeta',
    spanish: 'Tarjeta',
    category: 'commerce',
    bodyZone: 'hands',
    gesture: {
      emoji: '💳',
      description: 'Deslizar índice como tarjeta',
      bodyZone: 'hands',
      instructions: 'Pasa el índice como si deslizaras una tarjeta.'
    },
    translations: {
      greek: { native: 'Κάρτα', phonetic: 'KAR-tah' },
      turkish: { native: 'Kart', phonetic: 'kart' },
      serbian: { native: 'Kartica', phonetic: 'kar-TEE-tsa' }
    }
  },
  {
    id: 'esto',
    spanish: 'Esto',
    category: 'commerce',
    bodyZone: 'hands',
    gesture: {
      emoji: '👉',
      description: 'Señalar objeto con índice',
      bodyZone: 'hands',
      instructions: 'Extiende el índice señalando el objeto específico.'
    },
    translations: {
      greek: { native: 'Αυτό', phonetic: 'af-TOH' },
      turkish: { native: 'Bu', phonetic: 'boo' },
      serbian: { native: 'Ovo', phonetic: 'OH-voh' }
    }
  },

  // === VERBOS (Zona: Tronco) ===
  {
    id: 'quiero',
    spanish: 'Quiero',
    category: 'verbs',
    bodyZone: 'trunk',
    gesture: {
      emoji: '💓',
      description: 'Mano en pecho + atraer',
      bodyZone: 'torso',
      instructions: 'Coloca la mano en el pecho y luego atráela hacia ti.'
    },
    translations: {
      greek: { native: 'Θέλω', phonetic: 'THEH-loh' },
      turkish: { native: 'İstiyorum', phonetic: 'is-tee-YOH-ruhm' },
      serbian: { native: 'Želim', phonetic: 'ZHEH-leem' }
    }
  },
  {
    id: 'voy',
    spanish: 'Voy',
    category: 'verbs',
    bodyZone: 'trunk',
    gesture: {
      emoji: '🚶',
      description: 'Pie paso adelante + señalar',
      bodyZone: 'legs',
      instructions: 'Da un paso adelante con un pie mientras señala la dirección.'
    },
    translations: {
      greek: { native: 'Πάω', phonetic: 'PAH-oh' },
      turkish: { native: 'Gidiyorum', phonetic: 'gee-dee-YOH-ruhm' },
      serbian: { native: 'Idem', phonetic: 'EE-dem' }
    }
  },

  // === CONECTORES (Espacio entre manos) ===
  {
    id: 'y',
    spanish: 'Y',
    category: 'connectors',
    bodyZone: 'space',
    gesture: {
      emoji: '🔗',
      description: 'Unir dos índices',
      bodyZone: 'hands',
      instructions: 'Junta los dos índices uno al lado del otro.'
    },
    translations: {
      greek: { native: 'Και', phonetic: 'keh' },
      turkish: { native: 'Ve', phonetic: 'veh' },
      serbian: { native: 'I', phonetic: 'ee' }
    }
  },
  {
    id: 'para',
    spanish: 'Para',
    category: 'connectors',
    bodyZone: 'space',
    gesture: {
      emoji: '➡️',
      description: 'Empujar suavemente adelante',
      bodyZone: 'hands',
      instructions: 'Empuja suavemente con la mano hacia adelante.'
    },
    translations: {
      greek: { native: 'Για', phonetic: 'ghyah' },
      turkish: { native: 'İçin', phonetic: 'ee-CHIN' },
      serbian: { native: 'Za', phonetic: 'zah' }
    }
  },
  {
    id: 'ahora',
    spanish: 'Ahora',
    category: 'connectors',
    bodyZone: 'space',
    gesture: {
      emoji: '⚡',
      description: 'Palma contra palma',
      bodyZone: 'hands',
      instructions: 'Aplaude una vez o junta las palmas rápidamente.'
    },
    translations: {
      greek: { native: 'Τώρα', phonetic: 'TOH-rah' },
      turkish: { native: 'Şimdi', phonetic: 'SHIM-dee' },
      serbian: { native: 'Sada', phonetic: 'SAH-dah' }
    }
  }
];

// ============================================
// NÚMEROS DE EMERGENCIA
// ============================================

export const EMERGENCY_NUMBERS = {
  greek: {
    emergencies: '112',
    police: '100',
    ambulance: '166',
    fire: '199'
  },
  turkish: {
    emergencies: '112',
    police: '155',
    ambulance: '112',
    fire: '110'
  },
  serbian: {
    emergencies: '112',
    police: '192',
    ambulance: '194',
    fire: '193'
  }
};

// ============================================
// FUNCIONES AUXILIARES
// ============================================

export function getWordsByCategory(category: string): VocabularyWord[] {
  return VOCABULARY.filter(word => word.category === category);
}

export function getWordsByLanguage(language: Language): VocabularyWord[] {
  return VOCABULARY; // Todas las palabras tienen traducciones en todos los idiomas
}

export function getLanguageConfig(language: Language): LanguageConfig {
  return LANGUAGES.find(l => l.code === language)!;
}

export function getCulturalAlerts(language: Language): CulturalAlert[] {
  return CULTURAL_ALERTS.filter(alert => alert.language === language);
}
