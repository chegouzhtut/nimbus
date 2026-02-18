'use client'

import { useState } from "react"
import { surveys, employees, currentUser } from "@/data/mock"
import type { AIRisk } from "@/data/mock"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { 
  BarChart2, Users, Calendar, TrendingUp, 
  AlertCircle, ArrowRight, Plus, Sparkles,
  Bell, Play, ChevronRight, ChevronDown, ChevronUp,
  Rocket, ClipboardList, User
} from "lucide-react"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  const router = useRouter()
  
  // State для expand/collapse рисков
  const [expandedRisks, setExpandedRisks] = useState<string[]>([])
  const [expandedConcerns, setExpandedConcerns] = useState<string[]>([])

  // Данные
  const activeSurveys = surveys.filter(s => s.status === 'active')
  const activeSurvey = activeSurveys[0]
  const draftSurveys = surveys.filter(s => s.status === 'draft')
  const completedSurveys = surveys.filter(s => s.status === 'completed')
  const lastCompleted = completedSurveys[0]

  const completionRates = completedSurveys.map(s => 
    Math.round((s.participantsCompleted! / s.participantsTotal!) * 100)
  )
  const avgCompletionRate = Math.round(
    completionRates.reduce((a, b) => a + b, 0) / completionRates.length
  )

  const activePercent = activeSurvey 
    ? Math.round(
        (activeSurvey.participantsCompleted! / 
         activeSurvey.participantsTotal!) * 100
      )
    : 0

  const pendingCount = activeSurvey
    ? activeSurvey.participants!.filter(p => p.status === 'pending').length
    : 0

  // Дедлайн — считаем дни до 28 февраля 2025
  const deadline = new Date('2025-02-28')
  const today = new Date('2025-02-17') // фиксированная дата демо
  const daysLeft = Math.ceil(
    (deadline.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  )

  // Критичные риски из последнего завершённого опроса
  const criticalRisks = lastCompleted?.analytics?.aiInsights?.risks.filter(r => r.level === 'critical') || []

  const toggleRisk = (riskId: string) => {
    setExpandedRisks(prev => 
      prev.includes(riskId) ? prev.filter(id => id !== riskId) : [...prev, riskId]
    )
  }

  const toggleConcern = (concernId: string) => {
    setExpandedConcerns(prev =>
      prev.includes(concernId) ? prev.filter(id => id !== concernId) : [...prev, concernId]
    )
  }

  const getScoreColor = (score: number) => {
    if (score < 3.0) return { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200' }
    if (score < 3.5) return { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' }
    if (score < 4.0) return { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' }
    return { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' }
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">

      {/* ПРИВЕТСТВИЕ */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[22px] font-semibold text-slate-900">
            Добрый день, {currentUser.name.split(' ')[0]} 👋
          </h1>
          <p className="text-[13px] text-slate-400 mt-0.5">
            Вот что происходит в Nimbus сегодня
          </p>
        </div>
        <Button
          className="bg-purple-600 hover:bg-purple-700 text-white 
                     text-[13px] h-8 gap-1.5"
          onClick={() => router.push('/surveys/create')}
        >
          <Plus className="w-3.5 h-3.5" />
          Создать опрос
        </Button>
      </div>

      {/* 4 МЕТРИКИ */}
      <div className="grid grid-cols-4 gap-3">
        
        {/* Карточка 1 */}
        <div className="rounded-xl bg-white p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[12px] text-slate-500">
              Активных опросов
            </span>
            <div className="w-6 h-6 bg-blue-50 rounded-md flex 
                           items-center justify-center">
              <BarChart2 className="w-3 h-3 text-blue-500" />
            </div>
          </div>
          <div className="text-[24px] font-semibold text-slate-900">
            {activeSurveys.length}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            {draftSurveys.length} черновик
          </div>
        </div>

        {/* Карточка 2 */}
        <div className="rounded-xl bg-white p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[12px] text-slate-500">
              Ближайший дедлайн
            </span>
            <div className="w-6 h-6 bg-amber-50 rounded-md flex 
                           items-center justify-center">
              <Calendar className="w-3 h-3 text-amber-500" />
            </div>
          </div>
          <div className="text-[24px] font-semibold text-slate-900">
            28 февр.
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            осталось {daysLeft} дней
          </div>
        </div>

        {/* Карточка 3 */}
        <div className="rounded-xl bg-white p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[12px] text-slate-500">
              Средний completion
            </span>
            <div className="w-6 h-6 bg-emerald-50 rounded-md flex 
                           items-center justify-center">
              <TrendingUp className="w-3 h-3 text-emerald-500" />
            </div>
          </div>
          <div className="text-[24px] font-semibold text-slate-900">
            {avgCompletionRate}%
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            среднее по прошлым опросам
          </div>
        </div>

        {/* Карточка 4 */}
        <div className="rounded-xl bg-white p-6 shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[12px] text-slate-500">
              Сотрудников
            </span>
            <div className="w-6 h-6 bg-purple-50 rounded-md flex 
                           items-center justify-center">
              <Users className="w-3 h-3 text-purple-500" />
            </div>
          </div>
          <div className="text-[24px] font-semibold text-slate-900">
            {employees.length}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            в 8 отделах
          </div>
        </div>

      </div>

      {/* НИЖНЯЯ СЕКЦИЯ — две колонки */}
      <div className="grid grid-cols-3 gap-4">

        {/* ЛЕВАЯ КОЛОНКА — 2/3 ширины */}
        <div className="col-span-2 space-y-4">

          {/* АКТИВНЫЙ ОПРОС */}
          <div className="rounded-xl bg-white p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-emerald-500 
                               rounded-full animate-pulse" />
                <span className="text-[13px] font-semibold text-slate-900">
                  Активный опрос
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-[12px] text-slate-500 
                           hover:text-slate-900 gap-1"
                onClick={() => router.push(`/surveys/${activeSurvey.id}`)}
              >
                Открыть
                <ArrowRight className="w-3 h-3" />
              </Button>
            </div>

            <p className="text-[15px] font-semibold text-slate-900">
              {activeSurvey.title}
            </p>
            <p className="text-[12px] text-slate-400 mt-0.5 mb-4">
              До 28 февраля 2025 · осталось {daysLeft} дней
            </p>

            {/* Прогресс */}
            <div className="space-y-2">
              <div className="flex justify-between text-[12px]">
                <span className="text-slate-500">
                  {activeSurvey.participantsCompleted} из{" "}
                  {activeSurvey.participantsTotal} прошли
                </span>
                <span className="font-medium text-slate-700">
                  {activePercent}%
                </span>
              </div>
              <div className="bg-slate-100 rounded-full h-1.5">
                <div
                  className="bg-emerald-400 h-1.5 rounded-full transition-all"
                  style={{ width: `${activePercent}%` }}
                />
              </div>
            </div>

            {/* Мини-статистика по отделам */}
            <div className="grid grid-cols-4 gap-2 mt-4">
              {[
                { dept: 'Sales', done: 7, total: 7 },
                { dept: 'Frontend', done: 5, total: 8 },
                { dept: 'Backend', done: 4, total: 6 },
                { dept: 'Product', done: 3, total: 5 },
              ].map(({ dept, done, total }) => (
                <div key={dept} 
                     className="bg-slate-50 rounded-lg p-2.5 text-center">
                  <p className="text-[11px] text-slate-400 mb-1">{dept}</p>
                  <p className="text-[13px] font-semibold text-slate-900">
                    {done}/{total}
                  </p>
                  {done === total && (
                    <p className="text-[10px] text-emerald-500 mt-0.5">
                      🏆
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* КРИТИЧНЫЕ РИСКИ — ТРЕБУЕТ ВНИМАНИЯ */}
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-500" />
                <h3 className="text-sm font-semibold text-slate-900">
                  Требует внимания
                </h3>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-[12px] text-slate-500 hover:text-slate-900"
                onClick={() => router.push(`/surveys/${lastCompleted.id}/analytics?tab=ai`)}
              >
                Смотреть все AI Insights
                <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </div>

            {criticalRisks.map((risk, idx) => {
              const riskId = `risk-${idx}`
              const isExpanded = expandedRisks.includes(riskId)
              const colors = getScoreColor(risk.score)

              return (
                <div 
                  key={riskId}
                  className="rounded-xl bg-white shadow-sm border-l-4 border-red-500 overflow-hidden"
                >
                  {/* Header - кликабельный */}
                  <div
                    className="p-4 cursor-pointer hover:bg-slate-50 transition-colors"
                    onClick={() => toggleRisk(riskId)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700">
                            КРИТИЧНО
                          </span>
                          {risk.department && (
                            <span className="text-[11px] text-slate-400">
                              {risk.department.charAt(0).toUpperCase() + risk.department.slice(1)}
                            </span>
                          )}
                        </div>
                        <h4 className="text-sm font-semibold text-slate-900">
                          {risk.category}
                        </h4>
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      )}
                    </div>

                    {/* Metrics */}
                    <div className="flex items-center gap-4 text-[12px]">
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-black text-red-600">
                          {risk.score}
                        </span>
                        <span className="text-slate-400">/ 5</span>
                      </div>
                      <div className="text-slate-500">
                        {risk.stats.belowThreshold} из {risk.stats.responded} дали &lt; 3.0
                      </div>
                      <div className="text-red-600 font-medium">
                        {risk.stats.trend > 0 ? '↑' : '↓'} {Math.abs(risk.stats.trend)}
                      </div>
                    </div>
                  </div>

                  {/* Expanded content */}
                  {isExpanded && (
                    <div className="px-4 pb-4 space-y-4 border-t border-slate-100">
                      {/* Top Concerns */}
                      <div className="pt-4">
                        <h5 className="text-xs font-semibold text-slate-900 mb-3">
                          💬 Топ проблем в комментариях
                        </h5>
                        <div className="space-y-2">
                          {risk.topConcerns.map((concern, cIdx) => {
                            const concernId = `${riskId}-concern-${cIdx}`
                            const isConcernExpanded = expandedConcerns.includes(concernId)

                            return (
                              <div key={concernId} className="space-y-2">
                                <button
                                  className="w-full text-left p-2 rounded-lg hover:bg-slate-50 transition-colors"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    toggleConcern(concernId)
                                  }}
                                >
                                  <div className="flex items-center justify-between">
                                    <span className="text-[13px] text-slate-700">
                                      {concern.text}
                                    </span>
                                    <span className="text-[11px] text-purple-600 font-medium">
                                      ({concern.mentions} {concern.mentions === 1 ? 'упоминание' : 'упоминания'})
                                    </span>
                                  </div>
                                </button>

                                {/* Quotes */}
                                {isConcernExpanded && (
                                  <div className="ml-4 space-y-2">
                                    {concern.quotes.map((quote, qIdx) => (
                                      <div 
                                        key={qIdx}
                                        className="flex gap-2 p-3 bg-slate-50 rounded-lg border border-slate-100"
                                      >
                                        <User className="w-3 h-3 text-slate-400 flex-shrink-0 mt-0.5" />
                                        <div>
                                          <div className="text-[11px] text-slate-400 mb-1">
                                            Анонимный #{qIdx + 1}
                                          </div>
                                          <p className="text-[12px] text-slate-700 leading-relaxed">
                                            "{quote}"
                                          </p>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            )
                          })}
                        </div>
                      </div>

                      {/* Recommendation */}
                      {risk.actionPlan && (
                        <div className="rounded-lg bg-slate-900 p-4">
                          <div className="flex items-start gap-3">
                            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-purple-500">
                              <Sparkles className="h-4 w-4 text-white" />
                            </div>
                            <div className="flex-1">
                              <h5 className="text-xs font-semibold uppercase tracking-wide text-purple-400 mb-2">
                                Рекомендация
                              </h5>
                              <p className="text-[12px] leading-relaxed text-slate-300 mb-3">
                                {risk.points[0]}
                              </p>
                              <div className="flex gap-2">
                                <Button
                                  size="sm"
                                  className="h-7 text-[11px] bg-purple-600 hover:bg-purple-700 text-white gap-1"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    toast.success('Follow-up опрос запланирован')
                                  }}
                                >
                                  <Rocket className="w-3 h-3" />
                                  Создать follow-up
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="h-7 text-[11px] border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white gap-1"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    toast.info('План действий открыт')
                                  }}
                                >
                                  <ClipboardList className="w-3 h-3" />
                                  План действий
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

        </div>

        {/* ПРАВАЯ КОЛОНКА — 1/3 ширины */}
        <div className="space-y-4">

          {/* ТРЕБУЕТ ВНИМАНИЯ */}
          <div className="rounded-xl bg-white p-6 shadow-sm border border-slate-200">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
              <span className="text-[13px] font-semibold text-slate-900">
                Требует внимания
              </span>
            </div>
            <div className="space-y-3">

              {/* Алерт 1 */}
              <div className="p-3 bg-amber-50 rounded-lg 
                             border border-amber-100">
                <p className="text-[12px] font-medium text-amber-900">
                  Onboarding не запущен
                </p>
                <p className="text-[11px] text-amber-700 mt-0.5 mb-2">
                  Артём Поляков · 30 дней в компании
                </p>
                <Button
                  size="sm"
                  className="h-6 text-[11px] bg-amber-600 
                             hover:bg-amber-700 text-white gap-1 px-2"
                  onClick={() => router.push('/surveys')}
                >
                  <Play className="w-2.5 h-2.5" />
                  Запустить
                </Button>
              </div>

              {/* Алерт 2 */}
              <div className="p-3 bg-slate-50 rounded-lg 
                             border border-slate-200">
                <p className="text-[12px] font-medium text-slate-900">
                  {pendingCount} участников не прошли
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5 mb-2">
                  «{activeSurvey.title}» · дедлайн через {daysLeft} дней
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-6 text-[11px] gap-1 px-2 
                             border-slate-300 text-slate-600"
                  onClick={() => {
                    toast.success(
                      `Напоминание отправлено ${pendingCount} участникам`
                    )
                  }}
                >
                  <Bell className="w-2.5 h-2.5" />
                  Напомнить
                </Button>
              </div>

            </div>
          </div>


        </div>
      </div>
    </div>
  )
}
