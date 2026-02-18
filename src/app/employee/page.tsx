'use client'

import { useState } from 'react'
import { employeeSurveys, currentEmployee, surveyAvailability } from '@/lib/employee-mock'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Clock, Calendar, ChevronRight } from 'lucide-react'
import { useRouter } from 'next/navigation'

// Вспомогательные функции
function getSurveyTypeLabel(type: string) {
  const labels = {
    pulse: 'eNPS',
    '360': '360°',
    onboarding: 'Онбординг',
    exit: 'Exit'
  }
  return labels[type as keyof typeof labels] || type
}

function getSurveyTypeColor(type: string) {
  const colors = {
    pulse: 'bg-purple-50 text-purple-600 border-purple-200',
    '360': 'bg-blue-50 text-blue-600 border-blue-200',
    onboarding: 'bg-green-50 text-green-700 border-green-200',
    exit: 'bg-slate-100 text-slate-600 border-slate-200'
  }
  return colors[type as keyof typeof colors] || 'bg-slate-100 text-slate-600 border-slate-200'
}

function getStatusBadge(status: string) {
  if (status === 'completed') {
    return (
      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 text-[10px] font-semibold">
        Завершён ✓
      </Badge>
    )
  }
  if (status === 'in_progress') {
    return (
      <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 text-[10px] font-semibold">
        В процессе
      </Badge>
    )
  }
  return (
    <Badge variant="outline" className="bg-blue-50 text-blue-600 border-blue-200 text-[10px] font-semibold">
      Не начато
    </Badge>
  )
}

function formatDeadline(deadline: string | null) {
  if (!deadline) return null
  
  const date = new Date(deadline)
  const now = new Date()
  const diffTime = date.getTime() - now.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays < 0) return 'Просрочен'
  if (diffDays === 0) return 'Сегодня'
  if (diffDays === 1) return 'Завтра'
  if (diffDays <= 7) return `Через ${diffDays} дн.`
  
  return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })
}

export default function EmployeeSurveysPage() {
  const router = useRouter()
  const [showUnavailableDialog, setShowUnavailableDialog] = useState(false)
  
  const pendingSurveys = employeeSurveys.filter(s => s.status === 'pending' || s.status === 'in_progress')
  const completedSurveys = employeeSurveys.filter(s => s.status === 'completed')

  const handleSurveyClick = (surveyId: string) => {
    if (surveyAvailability[surveyId]) {
      // Опрос доступен — переходим к прохождению
      router.push(`/employee/survey/${surveyId}`)
    } else {
      // Опрос ещё не готов — показываем модалку
      setShowUnavailableDialog(true)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-[20px] font-semibold text-slate-900 mb-1">
          Привет, {currentEmployee.name.split(' ')[0]}! 👋
        </h1>
        <p className="text-[13px] text-slate-500">
          У вас {pendingSurveys.length} активных опросов
        </p>
      </div>

      {/* Active Surveys */}
      {pendingSurveys.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-[15px] font-semibold text-slate-900">
            Активные опросы
          </h2>
          
          {pendingSurveys.map((survey) => (
            <div 
              key={survey.id} 
              className="rounded-xl bg-white border border-slate-200 shadow-sm hover:border-slate-300 hover:shadow transition-all p-6"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className={`${getSurveyTypeColor(survey.type)} text-[10px] font-semibold`}>
                        {getSurveyTypeLabel(survey.type)}
                      </Badge>
                      {getStatusBadge(survey.status)}
                    </div>
                    <h3 className="text-[15px] font-semibold text-slate-900 mb-1">
                      {survey.title}
                    </h3>
                    <p className="text-[13px] text-slate-500">
                      {survey.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-4 text-[12px] text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>≈ {survey.estimatedTime} мин</span>
                    </div>
                    
                    {survey.deadline && (
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>До {formatDeadline(survey.deadline)}</span>
                      </div>
                    )}

                    {survey.status === 'in_progress' && survey.completedQuestions && survey.totalQuestions && (
                      <div className="text-[12px] font-medium text-purple-600">
                        {survey.completedQuestions} / {survey.totalQuestions} вопросов
                      </div>
                    )}
                  </div>

                  <Button 
                    size="sm" 
                    className="bg-purple-600 hover:bg-purple-700 text-white h-8 text-[12px]"
                    onClick={() => handleSurveyClick(survey.id)}
                  >
                    {survey.status === 'in_progress' ? 'Продолжить' : 'Начать опрос'}
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Completed Surveys */}
      {completedSurveys.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-[15px] font-semibold text-slate-900">
            Завершённые опросы
          </h2>
          
          {completedSurveys.map((survey) => (
            <div 
              key={survey.id} 
              className="rounded-xl bg-white border border-slate-200 shadow-sm opacity-60 p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className={`${getSurveyTypeColor(survey.type)} text-[10px] font-semibold`}>
                      {getSurveyTypeLabel(survey.type)}
                    </Badge>
                    {getStatusBadge(survey.status)}
                  </div>
                  <h3 className="text-[15px] font-semibold text-slate-900 mb-1">
                    {survey.title}
                  </h3>
                  {survey.completedAt && (
                    <p className="text-[13px] text-slate-500">
                      Завершён {new Date(survey.completedAt).toLocaleDateString('ru-RU', { 
                        day: 'numeric', 
                        month: 'long',
                        year: 'numeric'
                      })}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {pendingSurveys.length === 0 && completedSurveys.length === 0 && (
        <div className="rounded-xl bg-white border border-slate-200 shadow-sm text-center py-12 p-6">
          <div className="text-[48px] mb-3">📋</div>
          <h3 className="text-[15px] font-semibold text-slate-900 mb-2">
            Нет доступных опросов
          </h3>
          <p className="text-[13px] text-slate-500">
            В данный момент у вас нет активных опросов
          </p>
        </div>
      )}

      {/* Dialog для недоступных опросов */}
      <Dialog open={showUnavailableDialog} onOpenChange={setShowUnavailableDialog}>
        <DialogContent className="max-w-md bg-white border border-slate-200 shadow-lg">
          <DialogHeader>
            <DialogTitle className="text-[15px] font-semibold text-slate-900 flex items-center gap-2">
              <span className="text-[24px]">🚧</span>
              Опрос ещё не готов
            </DialogTitle>
            <DialogDescription className="text-[13px] text-slate-500 pt-2">
              Этот опрос ещё не готов к прохождению. Мы работаем над ним и скоро он станет доступен.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end pt-4">
            <Button 
              onClick={() => setShowUnavailableDialog(false)}
              className="bg-purple-600 hover:bg-purple-700 text-white text-[12px] h-8"
            >
              Понятно
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
