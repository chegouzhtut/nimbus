'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { selfReviewQuestions, currentEmployee, mockAIVoiceResult } from '@/lib/employee-mock'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { ArrowLeft, ChevronLeft, ChevronRight, Save, Mic, Sparkles, AlertCircle } from 'lucide-react'
import { toast } from 'sonner'

type AnswersState = Record<string, string | number>

const SCALE_LABELS = [
  { value: 1, label: 'Не согласен' },
  { value: 2, label: 'Скорее не согласен' },
  { value: 3, label: 'Нейтрально' },
  { value: 4, label: 'Скорее согласен' },
  { value: 5, label: 'Полностью согласен' }
]

type VoiceState = 'idle' | 'recording' | 'processing' | 'result' | 'followup'

export default function SelfReviewPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<AnswersState>({})
  
  // AI Voice Assistant state
  const [voiceState, setVoiceState] = useState<VoiceState>('idle')
  const [showVoiceDialog, setShowVoiceDialog] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [followUpAnswers, setFollowUpAnswers] = useState<string[]>([])

  const question = selfReviewQuestions[currentQuestion]
  const totalQuestions = selfReviewQuestions.length
  const progress = Math.round(((currentQuestion + 1) / totalQuestions) * 100)

  const handleScaleSelect = (value: string) => {
    setAnswers(prev => ({
      ...prev,
      [question.id]: parseInt(value)
    }))
  }

  const handleTextChange = (value: string) => {
    setAnswers(prev => ({
      ...prev,
      [question.id]: value
    }))
  }

  // AI Voice Assistant handlers
  const handleStartVoiceRecording = () => {
    setShowVoiceDialog(true)
    setVoiceState('recording')
    setRecordingTime(0)
    
    const timer = setInterval(() => {
      setRecordingTime(prev => prev + 0.1)
    }, 100)
    
    setTimeout(() => {
      clearInterval(timer)
      setVoiceState('processing')
      
      setTimeout(() => {
        setVoiceState('result')
      }, 1500)
    }, 1500)
  }

  const handleAcceptAIResult = () => {
    if (mockAIVoiceResult.triggers?.detected) {
      setVoiceState('followup')
      setFollowUpAnswers([])
    } else {
      finalizeVoiceInput()
    }
  }

  const handleSkipFollowUp = () => {
    finalizeVoiceInput()
  }

  const finalizeVoiceInput = () => {
    let finalText = mockAIVoiceResult.transcript
    
    if (followUpAnswers.length > 0) {
      finalText += '\n\n' + followUpAnswers.filter(a => a.trim()).join('\n\n')
    }
    
    handleTextChange(finalText)
    setShowVoiceDialog(false)
    setVoiceState('idle')
    setFollowUpAnswers([])
    toast.success('Ответ добавлен из голосового ввода')
  }

  const getSentimentColor = (sentiment: string) => {
    if (sentiment === 'positive') return 'bg-emerald-100 text-emerald-700 border-emerald-200'
    if (sentiment === 'negative') return 'bg-red-100 text-red-700 border-red-200'
    return 'bg-amber-100 text-amber-700 border-amber-200'
  }

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(prev => prev + 1)
    } else {
      handleSubmit()
    }
  }

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1)
    }
  }

  const handleSaveDraft = () => {
    localStorage.setItem(`survey_${params.id}_self_draft`, JSON.stringify({
      answers,
      currentQuestion,
      savedAt: new Date().toISOString()
    }))
    toast.success('Черновик сохранён')
  }

  const handleSubmit = () => {
    toast.success('Самооценка завершена!')
    setTimeout(() => {
      router.push(`/employee/survey/${params.id}`)
    }, 1000)
  }

  const isCurrentAnswered = () => {
    const answer = answers[question.id]
    if (question.type === 'scale_1_5') {
      return answer !== undefined
    }
    return true
  }

  return (
    <div className="min-h-screen bg-[#F7F8FA] p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <Link 
            href={`/employee/survey/${params.id}`}
            className="inline-flex items-center gap-2 text-[13px] text-slate-500 hover:text-slate-900 transition-colors mb-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Вернуться к опросу
          </Link>
          <h1 className="text-[20px] font-semibold text-slate-900">Самооценка</h1>
          <p className="text-[13px] text-slate-500 mt-1">{currentEmployee.name}</p>
        </div>

        {/* Progress */}
        <div className="rounded-xl bg-white border border-slate-200 shadow-sm p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-slate-900">
                Вопрос {currentQuestion + 1} из {totalQuestions}
              </h3>
              <span className="text-[15px] font-bold text-purple-600">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        {/* Question Card */}
        <div className="rounded-xl bg-white border border-slate-200 shadow-sm p-6">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-100">
                <span className="text-[13px] font-bold text-purple-700">{currentQuestion + 1}</span>
              </div>
              <div className="flex-1 space-y-1">
                <h3 className="text-[15px] font-semibold text-slate-900 leading-relaxed">
                  {question.text}
                </h3>
                {question.required && (
                  <p className="text-[12px] text-slate-500">* Обязательный вопрос</p>
                )}
              </div>
            </div>

            {/* Scale Question */}
            {question.type === 'scale_1_5' && (
              <RadioGroup
                value={answers[question.id]?.toString()}
                onValueChange={handleScaleSelect}
                className="space-y-2"
              >
                {SCALE_LABELS.map((scale) => (
                  <div key={scale.value} className="flex items-center space-x-3 rounded-lg border border-slate-200 p-3 hover:bg-slate-50 transition-colors">
                    <RadioGroupItem value={scale.value.toString()} id={`${question.id}-${scale.value}`} />
                    <Label 
                      htmlFor={`${question.id}-${scale.value}`}
                      className="flex flex-1 items-center justify-between text-[14px] text-slate-700 font-normal cursor-pointer"
                    >
                      <span>{scale.label}</span>
                      <span className="text-[13px] text-slate-500">{scale.value}</span>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            )}

            {/* Text Question */}
            {question.type === 'text' && (
              <div className="space-y-3">
                <Textarea
                  placeholder="Введите ваш ответ..."
                  value={(answers[question.id] as string) || ''}
                  onChange={(e) => handleTextChange(e.target.value)}
                  className="min-h-[120px] resize-none text-[14px]"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleStartVoiceRecording}
                  className="text-[12px] h-8"
                >
                  <Mic className="mr-2 h-4 w-4" />
                  Ответить голосом
                </Button>
                <p className="text-[12px] text-slate-500">
                  Вы можете пропустить этот вопрос, если не хотите отвечать
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={handleSaveDraft} size="sm" className="text-[12px] h-8">
            <Save className="mr-2 h-4 w-4" />
            Сохранить черновик
          </Button>

          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentQuestion === 0}
              size="sm"
              className="text-[12px] h-8"
            >
              <ChevronLeft className="mr-2 h-4 w-4" />
              Назад
            </Button>

            <Button
              onClick={handleNext}
              disabled={question.required && !isCurrentAnswered()}
              className="bg-purple-600 hover:bg-purple-700 text-white text-[12px] h-8"
            >
              {currentQuestion === totalQuestions - 1 ? 'Завершить' : 'Далее'}
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* AI Voice Assistant Dialog */}
        <Dialog open={showVoiceDialog} onOpenChange={setShowVoiceDialog}>
          <DialogContent className="max-w-2xl bg-white border border-slate-200 shadow-lg">
            {/* Recording State */}
            {voiceState === 'recording' && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2 text-[15px] font-semibold text-slate-900">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-500 animate-pulse">
                      <Mic className="h-5 w-5 text-white" />
                    </div>
                    Запись голоса...
                  </DialogTitle>
                  <DialogDescription className="text-[13px] text-slate-500">
                    Говорите свободно, AI обработает ваш ответ
                  </DialogDescription>
                </DialogHeader>
                
                <div className="py-8 space-y-6">
                  <div className="text-center space-y-2">
                    <div className="text-5xl font-black leading-none text-slate-900">
                      {recordingTime.toFixed(1)}s
                    </div>
                    <p className="text-[13px] text-slate-500">
                      Автоматическая остановка через {(1.5 - recordingTime).toFixed(1)}s
                    </p>
                  </div>

                  <div className="flex h-16 items-center justify-center gap-1">
                    {[...Array(20)].map((_, i) => (
                      <div
                        key={i}
                        className="w-1 rounded-full bg-purple-500 animate-pulse"
                        style={{
                          height: `${Math.random() * 60 + 10}%`,
                          animationDelay: `${i * 0.05}s`,
                          animationDuration: `${Math.random() * 0.5 + 0.3}s`
                        }}
                      />
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Processing State */}
            {voiceState === 'processing' && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2 text-[15px] font-semibold text-slate-900">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-600">
                      <Sparkles className="h-5 w-5 text-white animate-spin" />
                    </div>
                    AI обрабатывает ответ...
                  </DialogTitle>
                  <DialogDescription className="text-[13px] text-slate-500">
                    Анализируем тональность и ключевые моменты
                  </DialogDescription>
                </DialogHeader>
                
                <div className="py-12 text-center">
                  <div className="inline-flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '0s' }} />
                    <div className="h-2 w-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <div className="h-2 w-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '0.4s' }} />
                  </div>
                </div>
              </>
            )}

            {/* Result State */}
            {voiceState === 'result' && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2 text-[15px] font-semibold text-slate-900">
                    <Sparkles className="h-5 w-5 text-purple-600" />
                    AI Анализ завершён
                  </DialogTitle>
                </DialogHeader>
                
                <div className="max-h-[60vh] space-y-4 overflow-y-auto">
                  {/* Transcript */}
                  <div className="rounded-lg bg-slate-50 border border-slate-200 p-4">
                    <p className="mb-2 text-[12px] font-medium uppercase tracking-wider text-slate-500">
                      Расшифровка
                    </p>
                    <p className="text-[14px] text-slate-700 leading-relaxed">
                      "{mockAIVoiceResult.transcript}"
                    </p>
                  </div>

                  {/* Summary */}
                  <div className="rounded-lg border border-purple-200 bg-purple-50 p-4">
                    <div className="mb-2 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-purple-600" />
                      <p className="text-[12px] font-bold uppercase tracking-wider text-purple-700">
                        Саммари
                      </p>
                    </div>
                    <p className="text-[14px] text-slate-700 leading-relaxed">
                      {mockAIVoiceResult.summary}
                    </p>
                  </div>

                  {/* Sentiment & Tone */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg border border-slate-200 bg-white p-3">
                      <p className="mb-2 text-[12px] font-medium uppercase tracking-wider text-slate-500">
                        Тональность
                      </p>
                      <Badge variant="outline" className={getSentimentColor(mockAIVoiceResult.sentiment)}>
                        {mockAIVoiceResult.sentiment === 'positive' && '😊 Позитивная'}
                        {mockAIVoiceResult.sentiment === 'neutral' && '😐 Нейтральная'}
                        {mockAIVoiceResult.sentiment === 'negative' && '😔 Негативная'}
                      </Badge>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-white p-3">
                      <p className="mb-2 text-[12px] font-medium uppercase tracking-wider text-slate-500">
                        Тон
                      </p>
                      <p className="text-[14px] text-slate-700 font-medium">
                        {mockAIVoiceResult.tone}
                      </p>
                    </div>
                  </div>

                  {/* Critical Points */}
                  {mockAIVoiceResult.criticalPoints.length > 0 && (
                    <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
                      <div className="mb-3 flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-amber-600" />
                        <p className="text-[12px] font-bold uppercase tracking-wider text-amber-700">
                          Критичные точки
                        </p>
                      </div>
                      <ul className="space-y-2">
                        {mockAIVoiceResult.criticalPoints.map((point, idx) => (
                          <li key={idx} className="text-[14px] text-slate-700 leading-relaxed">
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Triggers Detected */}
                  {mockAIVoiceResult.triggers?.detected && (
                    <div className="rounded-lg border border-red-200 bg-red-50 p-4">
                      <div className="mb-2 flex items-center gap-2">
                        <AlertCircle className="h-4 w-4 text-red-600" />
                        <p className="text-[12px] font-bold uppercase tracking-wider text-red-700">
                          Обнаружены триггеры
                        </p>
                      </div>
                      <p className="mb-3 text-[14px] text-slate-700">
                        Категория: <span className="font-semibold">{mockAIVoiceResult.triggers.category}</span>
                      </p>
                      <p className="text-[12px] text-slate-500">
                        AI предложит уточняющие вопросы на следующем шаге
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex gap-2 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowVoiceDialog(false)
                      setVoiceState('idle')
                    }}
                    className="flex-1 text-[12px] h-8"
                  >
                    Отменить
                  </Button>
                  <Button
                    onClick={handleAcceptAIResult}
                    className="flex-1 bg-purple-600 hover:bg-purple-700 text-white text-[12px] h-8"
                  >
                    Принять ответ
                  </Button>
                </div>
              </>
            )}

            {/* Follow-up Questions State */}
            {voiceState === 'followup' && mockAIVoiceResult.triggers && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2 text-[15px] font-semibold text-slate-900">
                    <Sparkles className="h-5 w-5 text-purple-600" />
                    Уточняющие вопросы
                  </DialogTitle>
                  <DialogDescription className="text-[13px] text-slate-500">
                    AI обнаружил важные темы. Хотите рассказать подробнее?
                  </DialogDescription>
                </DialogHeader>
                
                <div className="max-h-[60vh] space-y-4 overflow-y-auto">
                  {mockAIVoiceResult.triggers.followUpQuestions.map((question, idx) => (
                    <div key={idx} className="space-y-2">
                      <Label className="text-[14px] text-slate-700 font-medium">
                        {idx + 1}. {question}
                      </Label>
                      <Textarea
                        placeholder="Ваш ответ (необязательно)..."
                        value={followUpAnswers[idx] || ''}
                        onChange={(e) => {
                          const newAnswers = [...followUpAnswers]
                          newAnswers[idx] = e.target.value
                          setFollowUpAnswers(newAnswers)
                        }}
                        className="min-h-[80px] text-[14px]"
                      />
                    </div>
                  ))}

                  <p className="text-[12px] italic text-slate-500">
                    💡 Эти вопросы помогут HR лучше понять вашу ситуацию и предпринять необходимые действия
                  </p>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button
                    variant="outline"
                    onClick={handleSkipFollowUp}
                    className="flex-1 text-[12px] h-8"
                  >
                    Пропустить
                  </Button>
                  <Button
                    onClick={finalizeVoiceInput}
                    className="flex-1 bg-purple-600 hover:bg-purple-700 text-white text-[12px] h-8"
                  >
                    Сохранить
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
