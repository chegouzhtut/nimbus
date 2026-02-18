'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Plus, Bell, ArrowRight, Pencil, Play, BarChart2, ClipboardList, FileText, CheckCircle } from 'lucide-react'
import { surveys, type Survey } from '@/data/mock'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { toast } from 'sonner'

export default function SurveysPage() {
  const router = useRouter()
  const [surveyList, setSurveyList] = useState<Survey[]>(surveys)
  const [reminderSentId, setReminderSentId] = useState<string | null>(null)
  const [launchDialogOpen, setLaunchDialogOpen] = useState(false)
  const [selectedSurvey, setSelectedSurvey] = useState<Survey | null>(null)

  // Фильтруем опросы по статусу
  const activeSurveys = surveyList.filter(s => s.status === 'active')
  const draftSurveys = surveyList.filter(s => s.status === 'draft')
  const completedSurveys = surveyList.filter(s => s.status === 'completed')

  // Обработчик напоминания
  const handleReminder = (surveyId: string) => {
    setReminderSentId(surveyId)
    const pendingCount = surveyList.find(s => s.id === surveyId)?.participants?.filter(p => p.status === 'pending').length || 0
    toast.success(`Напоминание отправлено ${pendingCount} участникам`)
    
    setTimeout(() => {
      setReminderSentId(null)
    }, 2000)
  }

  // Обработчик запуска опроса
  const handleLaunchClick = (survey: Survey) => {
    setSelectedSurvey(survey)
    setLaunchDialogOpen(true)
  }

  const handleLaunchConfirm = () => {
    if (selectedSurvey) {
      setSurveyList(prev => prev.map(s => 
        s.id === selectedSurvey.id 
          ? { ...s, status: 'active' as const }
          : s
      ))
      toast.success('Опрос запущен!')
      setLaunchDialogOpen(false)
      setSelectedSurvey(null)
    }
  }

  // Форматирование даты
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' })
  }

  // Получение бейджа типа опроса
  const getSurveyTypeBadge = (type: Survey['type']) => {
    const badges = {
      pulse: { text: 'Pulse', className: 'bg-blue-50 text-blue-600 border-blue-100' },
      '360': { text: '360°', className: 'bg-purple-50 text-purple-600 border-purple-100' },
      onboarding: { text: 'Onboarding', className: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
      exit: { text: 'Exit', className: 'bg-red-50 text-red-600 border-red-100' }
    }
    const badge = badges[type]
    return <Badge variant="outline" className={badge.className}>{badge.text}</Badge>
  }

  // Рендер карточки опроса
  const renderSurveyCard = (survey: Survey) => {
    const completionRate = survey.participantsTotal && survey.participantsCompleted
      ? Math.round((survey.participantsCompleted / survey.participantsTotal) * 100)
      : 0

    return (
      <div 
        key={survey.id} 
        className="rounded-xl bg-white border border-slate-200 shadow-sm hover:border-slate-300 hover:shadow transition-all cursor-pointer p-6"
        onClick={() => {
          if (survey.status === 'active') {
            router.push(`/surveys/${survey.id}`)
          } else if (survey.status === 'draft') {
            router.push(`/surveys/${survey.id}`)
          } else {
            router.push(`/surveys/${survey.id}/analytics`)
          }
        }}
      >
        {/* Верхняя строка */}
        <div className="flex items-center justify-between">
          {getSurveyTypeBadge(survey.type)}
          {survey.deadline && (
            <span className="text-[12px] text-slate-400">
              До {formatDate(survey.deadline)}
            </span>
          )}
        </div>

        {/* Название */}
        <h3 className="text-[15px] font-semibold text-slate-900 mt-2">
          {survey.title}
        </h3>
        
        {/* Подзаголовок */}
        <p className="text-[13px] text-slate-500 mt-0.5">
          {survey.status === 'active' && 'Идёт сейчас'}
          {survey.status === 'draft' && `Черновик · создан ${formatDate(survey.createdAt)}`}
          {survey.status === 'completed' && 
            `Завершён · ${survey.participantsCompleted} из ${survey.participantsTotal}`
          }
        </p>

        {/* Прогресс для активных */}
        {survey.status === 'active' && survey.participantsTotal && survey.participantsCompleted && (
          <div className="mt-2">
            <p className="text-[12px] text-slate-500 mb-1">
              {survey.participantsCompleted} из {survey.participantsTotal} прошли
            </p>
            <div className="w-full bg-slate-100 rounded-full h-1.5">
              <div 
                className="bg-slate-900 h-1.5 rounded-full transition-all"
                style={{ width: `${completionRate}%` }}
              />
            </div>
          </div>
        )}

        {/* Нижняя строка */}
        <div className="flex items-center justify-between mt-3">
          {/* Слева */}
          <div>
            {survey.status === 'active' && (
              <span className="text-[13px] font-medium text-slate-700">
                {completionRate}%
              </span>
            )}
          </div>

          {/* Справа - кнопки действий */}
          <div className="flex items-center gap-2">
            {survey.status === 'active' && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-[12px] h-8 text-slate-700"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleReminder(survey.id)
                  }}
                  disabled={reminderSentId === survey.id}
                >
                  {reminderSentId === survey.id ? (
                    <span className="text-green-600">Отправлено ✓</span>
                  ) : (
                    <>
                      <Bell className="w-3 h-3 mr-1.5" />
                      Напомнить
                    </>
                  )}
                </Button>
                <Button
                  size="sm"
                  className="text-[12px] h-8 bg-purple-600 hover:bg-purple-700 text-white"
                  onClick={(e) => {
                    e.stopPropagation()
                    router.push(`/surveys/${survey.id}`)
                  }}
                >
                  Открыть
                  <ArrowRight className="w-3 h-3 ml-1.5" />
                </Button>
              </>
            )}

            {survey.status === 'draft' && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-[12px] h-8 text-slate-700"
                >
                  <Pencil className="w-3 h-3 mr-1.5" />
                  Редактировать
                </Button>
                <Button
                  size="sm"
                  className="text-[12px] h-8 bg-purple-600 hover:bg-purple-700 text-white"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleLaunchClick(survey)
                  }}
                >
                  <Play className="w-3 h-3 mr-1.5" />
                  Запустить
                </Button>
              </>
            )}

            {survey.status === 'completed' && (
              <Button
                size="sm"
                variant="outline"
                className="text-[12px] h-8 text-slate-700"
                onClick={(e) => {
                  e.stopPropagation()
                  router.push(`/surveys/${survey.id}/analytics`)
                }}
              >
                <BarChart2 className="w-3 h-3 mr-1.5" />
                Смотреть результаты
              </Button>
            )}
          </div>
        </div>
      </div>
    )
  }

  // Пустое состояние
  const renderEmptyState = (icon: React.ReactNode, text: string) => (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="text-slate-200 mb-3">
        {icon}
      </div>
      <p className="text-[14px] text-slate-400">{text}</p>
    </div>
  )

  return (
    <div>
      {/* Шапка */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[20px] font-semibold text-slate-900">
          Опросы
        </h1>
        <Button 
          size="sm" 
          className="bg-purple-600 hover:bg-purple-700 text-white border-none"
          onClick={() => router.push('/surveys/create')}
        >
          <Plus className="w-[14px] h-[14px] mr-2" />
          Создать опрос
        </Button>
      </div>

      {/* Табы */}
      <Tabs defaultValue="active" className="w-full">
        <TabsList className="bg-slate-100 rounded-lg p-1">
          <TabsTrigger 
            value="active" 
            className="text-[13px] data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md"
          >
            Активные
            <Badge variant="secondary" className="ml-1.5 text-[11px] h-4 px-1.5 bg-slate-200">
              {activeSurveys.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger 
            value="draft"
            className="text-[13px] data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md"
          >
            Черновики
            <Badge variant="secondary" className="ml-1.5 text-[11px] h-4 px-1.5 bg-slate-200">
              {draftSurveys.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger 
            value="completed"
            className="text-[13px] data-[state=active]:bg-white data-[state=active]:shadow-sm rounded-md"
          >
            Завершённые
            <Badge variant="secondary" className="ml-1.5 text-[11px] h-4 px-1.5 bg-slate-200">
              {completedSurveys.length}
            </Badge>
          </TabsTrigger>
        </TabsList>

        {/* Активные */}
        <TabsContent value="active" className="mt-6">
          {activeSurveys.length > 0 ? (
            <div className="grid gap-4">
              {activeSurveys.map(renderSurveyCard)}
            </div>
          ) : (
            renderEmptyState(
              <ClipboardList className="w-10 h-10" />,
              'Нет активных опросов'
            )
          )}
        </TabsContent>

        {/* Черновики */}
        <TabsContent value="draft" className="mt-6">
          {draftSurveys.length > 0 ? (
            <div className="grid gap-4">
              {draftSurveys.map(renderSurveyCard)}
            </div>
          ) : (
            renderEmptyState(
              <FileText className="w-10 h-10" />,
              'Нет черновиков'
            )
          )}
        </TabsContent>

        {/* Завершённые */}
        <TabsContent value="completed" className="mt-6">
          {completedSurveys.length > 0 ? (
            <div className="grid gap-4">
              {completedSurveys.map(renderSurveyCard)}
            </div>
          ) : (
            renderEmptyState(
              <CheckCircle className="w-10 h-10" />,
              'Нет завершённых опросов'
            )
          )}
        </TabsContent>
      </Tabs>

      {/* Диалог запуска опроса */}
      <Dialog open={launchDialogOpen} onOpenChange={setLaunchDialogOpen}>
        <DialogContent className="bg-white border border-slate-200 shadow-lg">
          <DialogHeader>
            <DialogTitle className="text-slate-900 text-[16px] font-semibold">
              Запустить опрос?
            </DialogTitle>
            <DialogDescription className="text-slate-500 text-[13px]">
              После запуска участники получат уведомление. Вопросы нельзя будет изменить.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setLaunchDialogOpen(false)}>
              Отмена
            </Button>
            <Button 
              className="bg-purple-600 hover:bg-purple-700 text-white"
              onClick={handleLaunchConfirm}
            >
              Запустить
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
