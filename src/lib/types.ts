// ============================================
// TIPOS PARA LA APLICACIÓN TPR DE IDIOMAS
// ============================================

// Idiomas disponibles
export type Language = 'greek' | 'turkish' | 'serbian';

// Configuración de idioma con metadatos
export interface LanguageConfig {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
  alphabet: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

// Zona corporal para el método TPR
export type BodyZone = 'head' | 'torso' | 'legs' | 'hands' | 'trunk' | 'space';

// Categoría de vocabulario
export type VocabularyCategory = 
  | 'greetings'    // Saludos/Cortesía
  | 'core'         // Núcleo
  | 'navigation'   // Navegación
  | 'commerce'     // Comercio
  | 'verbs'        // Verbos
  | 'connectors';  // Conectores

// Una palabra en un idioma específico
export interface WordTranslation {
  native: string;      // Escritura nativa (ej: Γεια σας)
  phonetic: string;    // Transcripción fonética (ej: YAH-sas)
  audio?: string;      // URL del audio (opcional)
}

// Un gesto asociado a una palabra
export interface Gesture {
  emoji: string;
  description: string;
  bodyZone: BodyZone;
  instructions: string; // Instrucciones de cómo hacer el gesto
}

// Nivel de dominio de una palabra
export type MasteryLevel = 'new' | 'learning' | 'reviewing' | 'mastered';

// Estado de aprendizaje de una palabra
export interface WordProgress {
  wordId: string;
  language: Language;
  masteryLevel: MasteryLevel;
  correctCount: number;
  incorrectCount: number;
  lastReviewDate: Date | null;
  nextReviewDate: Date | null;
  easeFactor: number;      // Factor de facilidad para SM-2 algorithm
  interval: number;        // Días hasta la siguiente revisión
}

// Una palabra del vocabulario (21 palabras esenciales)
export interface VocabularyWord {
  id: string;
  spanish: string;
  category: VocabularyCategory;
  bodyZone: BodyZone;
  gesture: Gesture;
  translations: {
    greek: WordTranslation;
    turkish: WordTranslation;
    serbian: WordTranslation;
  };
  culturalNotes?: {
    greek?: string;
    turkish?: string;
    serbian?: string;
  };
}

// Estado de la aplicación
export interface AppState {
  selectedLanguages: Language[];
  currentLanguage: Language | null;
  currentView: 'home' | 'learn' | 'practice' | 'progress';
  wordsProgress: WordProgress[];
  streak: number;
  totalWordsLearned: number;
  lastSessionDate: Date | null;
}

// Resultado de una práctica
export interface PracticeResult {
  wordId: string;
  language: Language;
  correct: boolean;
  responseTime: number; // en milisegundos
  timestamp: Date;
}

// Configuración de sesión de práctica
export interface PracticeConfig {
  language: Language;
  mode: 'learn' | 'review' | 'test';
  wordCount: number;
  includeGestures: boolean;
  timeLimit?: number; // segundos por palabra
}

// Alerta cultural
export interface CulturalAlert {
  language: Language;
  gesture: string;
  warning: string;
  safeAlternatives: string[];
}

// Estadísticas del usuario
export interface UserStats {
  totalWords: number;
  masteredWords: number;
  learningWords: number;
  newWords: number;
  streak: number;
  totalPracticeTime: number; // minutos
  averageAccuracy: number;   // porcentaje
  languagesProgress: {
    [key in Language]?: {
      wordsLearned: number;
      accuracy: number;
      lastPractice: Date | null;
    };
  };
}
