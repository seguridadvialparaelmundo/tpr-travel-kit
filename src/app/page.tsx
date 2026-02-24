'use client'

import { useState } from 'react'
import { LANGUAGES, VOCABULARY, getWordsByCategory } from '@/lib/vocabulary'
import { Language, VocabularyCategory } from '@/lib/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function Home() {
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<VocabularyCategory | 'all'>('all')

  // Categorías disponibles
  const categories: { id: VocabularyCategory | 'all'; name: string; icon: string }[] = [
    { id: 'all', name: 'Todas', icon: '📚' },
    { id: 'greetings', name: 'Saludos', icon: '👋' },
    { id: 'core', name: 'Núcleo', icon: '💡' },
    { id: 'navigation', name: 'Navegación', icon: '🧭' },
    { id: 'commerce', name: 'Comercio', icon: '💰' },
    { id: 'verbs', name: 'Verbos', icon: '🏃' },
    { id: 'connectors', name: 'Conectores', icon: '🔗' },
  ]

  // Filtrar palabras
  const filteredWords = selectedCategory === 'all' 
    ? VOCABULARY 
    : VOCABULARY.filter(w => w.category === selectedCategory)

  // Obtener traducción según idioma seleccionado
  const getTranslation = (word: typeof VOCABULARY[0]) => {
    if (!selectedLanguage) return null
    return word.translations[selectedLanguage]
  }

  // Clase CSS según idioma
  const getLanguageCardClass = () => {
    if (!selectedLanguage) return ''
    return `word-card-${selectedLanguage}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🌍</span>
              <div>
                <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                  TPR Travel Kit
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  21 Palabras Esenciales • Grecia • Turquía • Serbia
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                Método TPR
              </Badge>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Selector de idioma */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold mb-4 text-slate-700 dark:text-slate-200">
            1. Selecciona un idioma para practicar:
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {LANGUAGES.map((lang) => (
              <Card 
                key={lang.code}
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                  selectedLanguage === lang.code 
                    ? 'ring-2 ring-blue-500 shadow-lg scale-[1.02]' 
                    : 'hover:scale-[1.01]'
                }`}
                onClick={() => setSelectedLanguage(lang.code)}
              >
                <CardContent className="p-6 text-center">
                  <span className="text-5xl mb-3 block">{lang.flag}</span>
                  <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                    {lang.name}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {lang.nativeName}
                  </p>
                  <Badge variant="secondary" className="mt-2 text-xs">
                    {lang.alphabet}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Contenido principal - solo visible si hay idioma seleccionado */}
        {selectedLanguage && (
          <section className="slide-up">
            {/* Filtro de categorías */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-4 text-slate-700 dark:text-slate-200">
                2. Filtra por categoría:
              </h2>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <Button
                    key={cat.id}
                    variant={selectedCategory === cat.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(cat.id)}
                    className="flex items-center gap-2"
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.name}</span>
                    <Badge variant="secondary" className="ml-1 text-xs">
                      {cat.id === 'all' 
                        ? VOCABULARY.length 
                        : getWordsByCategory(cat.id).length}
                    </Badge>
                  </Button>
                ))}
              </div>
            </div>

            {/* Lista de palabras */}
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200">
                3. Palabras ({filteredWords.length})
              </h2>
              <Badge variant="outline" className="flex items-center gap-1">
                <span>
                  {LANGUAGES.find(l => l.code === selectedLanguage)?.flag}
                </span>
                {LANGUAGES.find(l => l.code === selectedLanguage)?.name}
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredWords.map((word, index) => {
                const translation = getTranslation(word)
                const categoryInfo = categories.find(c => c.id === word.category)
                
                return (
                  <Card 
                    key={word.id}
                    className={`transition-card ${getLanguageCardClass()}`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <Badge className={`category-${word.category}`}>
                          {categoryInfo?.icon} {categoryInfo?.name}
                        </Badge>
                        <span className="text-2xl gesture-animate">
                          {word.gesture.emoji}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {/* Español */}
                      <div className="mb-3">
                        <p className="text-xs text-slate-500 uppercase tracking-wide">
                          Español
                        </p>
                        <p className="text-xl font-bold text-slate-800 dark:text-slate-100">
                          {word.spanish}
                        </p>
                      </div>

                      {/* Traducción */}
                      {translation && (
                        <div className="mb-3">
                          <p className="text-xs text-slate-500 uppercase tracking-wide">
                            {LANGUAGES.find(l => l.code === selectedLanguage)?.name}
                          </p>
                          <p className="text-xl font-bold text-slate-800 dark:text-slate-100">
                            {translation.native}
                          </p>
                          <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mt-1">
                            [{translation.phonetic}]
                          </p>
                        </div>
                      )}

                      {/* Gesto */}
                      <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-3 mt-3">
                        <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">
                          Gesto TPR
                        </p>
                        <p className="text-sm text-slate-700 dark:text-slate-300">
                          {word.gesture.description}
                        </p>
                        <p className="text-xs text-slate-500 mt-2 italic">
                          💡 {word.gesture.instructions}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </section>
        )}

        {/* Mensaje inicial si no hay idioma seleccionado */}
        {!selectedLanguage && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">👆</div>
            <p className="text-xl text-slate-500 dark:text-slate-400">
              Selecciona un idioma arriba para comenzar
            </p>
            <p className="text-sm text-slate-400 dark:text-slate-500 mt-2">
              Basado en el método TPR (Total Physical Response)
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm py-6 mt-8">
        <div className="container mx-auto px-4 text-center text-sm text-slate-500 dark:text-slate-400">
          <p>
            🧠 Método TPR basado en investigación científica • 
            Repetición espaciada • Codificación multimodal
          </p>
          <p className="mt-1 text-xs">
            Desarrollado con ❤️ para viajeros
          </p>
        </div>
      </footer>
    </div>
  )
}
