'use client'

import { use, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { 
  ChevronRight, TrendingUp, TrendingDown, ArrowRight, 
  Sparkles, AlertCircle, Lightbulb, ArrowUpRight, ArrowDownRight,
  ChevronDown, ChevronUp, User, Rocket, Calendar
} from 'lucide-react'
import { surveys, employees, departmentInsights } from '@/data/mock'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { toast } from 'sonner'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer, ReferenceLine, Cell
} from 'recharts'

type Department = 'c-level' | 'frontend' | 'backend' | 'product' | 'design' | 'sales' | 'marketing' | 'hr'

const deptLabels: Record<Department, string> = {
  'c-level': 'C-Level',
  frontend: 'Frontend',
  backend: 'Backend',
  product: 'Product',
  design: 'Design',
  sales: 'Sales',
  marketing: 'Marketing',
  hr: 'HR',
}

const blockLabels = {
  management: 'Отношения с руководителем',
  jobSatisfaction: 'Удовлетворённость работой',
  communication: 'Коммуникация и прозрачность',
  compensation: 'Оплата труда',
} as const

const blockLabelsShort: Record<string, string> = {
  management: 'Руководство',
  jobSatisfaction: 'Удовлетворённость',
  communication: 'Коммуникация',
  compensation: 'Компенсация',
}

export default function AnalyticsPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const { id } = use(params)
  const survey = surveys.find(s => s.id === id)

  // URL sync для табов
  const activeTab = searchParams.get('tab') || 'overview'
  
  const handleTabChange = (tab: string) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('tab', tab)
    router.push(`${pathname}?${params.toString()}`)
  }

  const [selectedDept, setSelectedDept] = useState<Department>('frontend')
  const [selectedBlock, setSelectedBlock] = useState<keyof typeof blockLabels>('management')
  const [expandedRisks, setExpandedRisks] = useState<string[]>([])
  const [expandedConcerns, setExpandedConcerns] = useState<string[]>([])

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

  // Редирект если опрос не найден или нет аналитики
  if (!survey || !survey.analytics) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="text-center">
          <h2 className="text-[18px] font-semibold text-slate-900 mb-2">
            Аналитика недоступна
          </h2>
          <p className="text-[13px] text-slate-500 mb-4">
            Опрос не найден или данные аналитики ещё не готовы
          </p>
          <Button onClick={() => router.push('/surveys')} variant="outline">
            Вернуться к списку опросов
          </Button>
        </div>
      </div>
    )
  }

  const { analytics } = survey
  const completionRate = Math.round((survey.participantsCompleted! / survey.participantsTotal!) * 100)

  // Функция для получения цвета по score
  const getScoreColor = (score: number) => {
    if (score < 3.0) return { bg: 'bg-red-100', text: 'text-red-700', fill: '#FCA5A5' }
    if (score < 3.5) return { bg: 'bg-orange-100', text: 'text-orange-700', fill: '#FDBA74' }
    if (score < 4.0) return { bg: 'bg-amber-50', text: 'text-amber-700', fill: '#FCD34D' }
    if (score < 4.5) return { bg: 'bg-emerald-50', text: 'text-emerald-700', fill: '#6EE7B7' }
    return { bg: 'bg-emerald-100', text: 'text-emerald-700', fill: '#6EE7B7' }
  }

  // Функция для получения цвета прогресс бара
  const getProgressColor = (score: number) => {
    if (score < 3.5) return 'bg-red-400'
    if (score < 4.0) return 'bg-amber-400'
    return 'bg-emerald-400'
  }

  // Тренд vs предыдущий период
  const getTrend = (current: number, previous: number) => {
    const diff = current - previous
    if (Math.abs(diff) < 0.1) return { icon: ArrowRight, color: 'text-slate-400', text: '→' }
    if (diff > 0) return { icon: ArrowUpRight, color: 'text-emerald-600', text: `+${diff.toFixed(1)}` }
    return { icon: ArrowDownRight, color: 'text-red-600', text: diff.toFixed(1) }
  }

  // Подсчет участников по отделам
  const getDeptEmployees = (dept: Department) => {
    return employees.filter(e => e.department === dept && e.department !== 'c-level').length
  }

  const getDeptParticipation = (dept: Department) => {
    const total = getDeptEmployees(dept)
    const completed = survey.participants?.filter(p => {
      const emp = employees.find(e => e.id === p.employeeId)
      return emp?.department === dept && p.status === 'completed'
    }).length || 0
    return { completed, total, rate: total > 0 ? Math.round((completed / total) * 100) : 0 }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Хлебные крошки */}
      <div className="flex items-center gap-2 text-[12px] text-slate-400 mb-3">
        <Link href="/surveys" className="hover:text-slate-600">Опросы</Link>
        <ChevronRight className="w-3 h-3" />
        <Link href={`/surveys/${survey.id}`} className="hover:text-slate-600">{survey.title}</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-slate-600">Аналитика</span>
      </div>

      {/* Заголовок */}
      <div className="flex items-center gap-3 mb-4">
        <h1 className="text-[20px] font-semibold text-slate-900">{survey.title}</h1>
        <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">
          Завершён
        </Badge>
        <span className="text-[13px] text-slate-400">
          {survey.startDate} — {survey.deadline}
        </span>
      </div>

      {/* Компактная строка метрик */}
      <div className="flex items-center gap-6 py-3 border-b border-slate-100 mb-0">
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-slate-400 font-medium">Участников</span>
          <span className="text-[13px] font-bold text-slate-900">{survey.participantsCompleted}</span>
          <span className="text-[11px] text-slate-400">из {survey.participantsTotal}</span>
        </div>
        <div className="w-px h-3 bg-slate-200" />
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-slate-400 font-medium">Прохождение</span>
          <span className="text-[13px] font-bold text-slate-900">{completionRate}%</span>
        </div>
        <div className="w-px h-3 bg-slate-200" />
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-slate-400 font-medium">Средняя оценка</span>
          <span className="text-[13px] font-bold text-slate-900">{analytics.companyOverall.overall.toFixed(1)} / 5</span>
        </div>
        <div className="w-px h-3 bg-slate-200" />
        <div className="flex items-center gap-2">
          <span className="text-[11px] text-slate-400 font-medium">eNPS</span>
          <span className="text-[13px] font-bold text-emerald-600">+{analytics.companyOverall.eNPS}</span>
        </div>
      </div>

      {/* Табы */}
      <Tabs value={activeTab} onValueChange={handleTabChange} className="space-y-4">
        <TabsList className="bg-slate-100 rounded-lg p-1">
          <TabsTrigger 
            value="overview" 
            className="text-[13px] data-[state=active]:bg-white data-[state=active]:shadow-sm"
          >
            Обзор
          </TabsTrigger>
          <TabsTrigger 
            value="departments" 
            className="text-[13px] data-[state=active]:bg-white data-[state=active]:shadow-sm"
          >
            По отделам
          </TabsTrigger>
          <TabsTrigger 
            value="blocks" 
            className="text-[13px] data-[state=active]:bg-white data-[state=active]:shadow-sm"
          >
            По блокам
          </TabsTrigger>
          <TabsTrigger 
            value="trend" 
            className="text-[13px] data-[state=active]:bg-white data-[state=active]:shadow-sm"
          >
            Динамика
          </TabsTrigger>
          <TabsTrigger 
            value="insights" 
            className="text-[13px] data-[state=active]:bg-white data-[state=active]:shadow-sm"
          >
            AI Insights
          </TabsTrigger>
        </TabsList>

        {/* ТАБ 1: ОБЗОР */}
        <TabsContent value="overview" className="space-y-4">
          {/* eNPS блок */}
          <div className="bg-slate-50 rounded-xl p-5">
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-[11px] text-slate-400 uppercase tracking-wider font-medium mb-2">
                  eNPS — индекс лояльности сотрудников
                </p>
                <p className="text-[48px] font-black text-slate-900 leading-none">
                  +{analytics.companyOverall.eNPS}
                </p>
                <span className="inline-flex items-center gap-1 text-[12px] font-medium text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full mt-2">
                  ↑ +{analytics.companyOverall.eNPS - analytics.previousPeriod.eNPS} по сравнению с Q4 2024
                </span>
              </div>
              <div className="text-right">
                <p className="text-[12px] text-slate-500">
                  {analytics.eNPSBreakdown.promoters} Сторонников · {analytics.eNPSBreakdown.passives} Нейтральных · {analytics.eNPSBreakdown.detractors} Критиков
                </p>
              </div>
            </div>

            {/* Полоса eNPS с gap */}
            <div className="flex gap-1 h-2 rounded-full overflow-hidden mt-4 mb-3">
              <div 
                className="bg-red-300 rounded-full" 
                style={{ width: `${(analytics.eNPSBreakdown.detractors / survey.participantsCompleted!) * 100}%` }} 
              />
              <div 
                className="bg-slate-200 rounded-full" 
                style={{ width: `${(analytics.eNPSBreakdown.passives / survey.participantsCompleted!) * 100}%` }} 
              />
              <div 
                className="bg-emerald-400 rounded-full" 
                style={{ width: `${(analytics.eNPSBreakdown.promoters / survey.participantsCompleted!) * 100}%` }} 
              />
            </div>

            {/* Легенда */}
            <div className="flex gap-5">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-300 flex-shrink-0" />
                <span className="text-[11px] text-slate-500">
                  Критики {Math.round((analytics.eNPSBreakdown.detractors / survey.participantsCompleted!) * 100)}% · {analytics.eNPSBreakdown.detractors} чел · оценки 0–6
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-slate-200 flex-shrink-0" />
                <span className="text-[11px] text-slate-500">
                  Нейтральные {Math.round((analytics.eNPSBreakdown.passives / survey.participantsCompleted!) * 100)}% · {analytics.eNPSBreakdown.passives} чел · оценки 7–8
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />
                <span className="text-[11px] text-slate-500">
                  Сторонники {Math.round((analytics.eNPSBreakdown.promoters / survey.participantsCompleted!) * 100)}% · {analytics.eNPSBreakdown.promoters} чел · оценки 9–10
                </span>
              </div>
            </div>
          </div>

          {/* Блоки вопросов — сетка 2×2 */}
          <div className="grid grid-cols-2 gap-3">
            {/* Руководитель */}
            {(() => {
              const score = analytics.companyOverall.management
              const trend = score - analytics.previousPeriod.management
              const isCritical = score < 3.5
              return (
                <div className={isCritical ? 
                  "bg-red-50 border border-red-200 rounded-xl p-4 cursor-pointer hover:shadow-sm transition-all" :
                  "bg-white border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-slate-300 hover:shadow-sm transition-all"
                }>
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-[12px] font-medium text-slate-500">
                      Отношения с руководителем
                    </span>
                    <span className={`text-[11px] font-semibold ${
                      trend > 0 ? 'text-emerald-600' : trend < 0 ? 'text-red-500' : 'text-slate-400'
                    }`}>
                      {trend > 0 ? '↑' : trend < 0 ? '↓' : '→'} {trend !== 0 ? Math.abs(trend).toFixed(1) : '0.0'}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className={`text-[32px] font-black leading-none ${
                      score < 3.5 ? 'text-red-500' : score < 4.0 ? 'text-amber-500' : 'text-emerald-600'
                    }`}>
                      {score.toFixed(1)}
                    </span>
                    <span className="text-[13px] text-slate-300 font-normal">/ 5</span>
                  </div>
                  <div className="h-1 bg-slate-100 rounded-full overflow-hidden mb-3">
                    <div 
                      className={`h-full rounded-full transition-all ${
                        score < 3.5 ? 'bg-red-300' : score < 4.0 ? 'bg-amber-300' : 'bg-emerald-400'
                      }`}
                      style={{ width: `${(score / 5) * 100}%` }}
                    />
                  </div>
                  <span className={`inline-flex items-center text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    score < 3.5 ? 'bg-red-100 text-red-600' : score < 4.0 ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {score < 3.5 ? '🔴 Требует внимания' : score < 4.0 ? '🟡 Нейтрально' : '🟢 Хорошо'}
                  </span>
                </div>
              )
            })()}

            {/* Работа */}
            {(() => {
              const score = analytics.companyOverall.jobSatisfaction
              const trend = score - analytics.previousPeriod.jobSatisfaction
              const isCritical = score < 3.5
              return (
                <div className={isCritical ? 
                  "bg-red-50 border border-red-200 rounded-xl p-4 cursor-pointer hover:shadow-sm transition-all" :
                  "bg-white border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-slate-300 hover:shadow-sm transition-all"
                }>
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-[12px] font-medium text-slate-500">
                      Удовлетворённость работой
                    </span>
                    <span className={`text-[11px] font-semibold ${
                      trend > 0 ? 'text-emerald-600' : trend < 0 ? 'text-red-500' : 'text-slate-400'
                    }`}>
                      {trend > 0 ? '↑' : trend < 0 ? '↓' : '→'} {trend !== 0 ? Math.abs(trend).toFixed(1) : '0.0'}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className={`text-[32px] font-black leading-none ${
                      score < 3.5 ? 'text-red-500' : score < 4.0 ? 'text-amber-500' : 'text-emerald-600'
                    }`}>
                      {score.toFixed(1)}
                    </span>
                    <span className="text-[13px] text-slate-300 font-normal">/ 5</span>
                  </div>
                  <div className="h-1 bg-slate-100 rounded-full overflow-hidden mb-3">
                    <div 
                      className={`h-full rounded-full transition-all ${
                        score < 3.5 ? 'bg-red-300' : score < 4.0 ? 'bg-amber-300' : 'bg-emerald-400'
                      }`}
                      style={{ width: `${(score / 5) * 100}%` }}
                    />
                  </div>
                  <span className={`inline-flex items-center text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    score < 3.5 ? 'bg-red-100 text-red-600' : score < 4.0 ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {score < 3.5 ? '🔴 Требует внимания' : score < 4.0 ? '🟡 Нейтрально' : '🟢 Хорошо'}
                  </span>
                </div>
              )
            })()}

            {/* Коммуникация */}
            {(() => {
              const score = analytics.companyOverall.communication
              const trend = score - analytics.previousPeriod.communication
              const isCritical = score < 3.5
              return (
                <div className={isCritical ? 
                  "bg-red-50 border border-red-200 rounded-xl p-4 cursor-pointer hover:shadow-sm transition-all" :
                  "bg-white border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-slate-300 hover:shadow-sm transition-all"
                }>
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-[12px] font-medium text-slate-500">
                      Коммуникация и прозрачность
                    </span>
                    <span className={`text-[11px] font-semibold ${
                      trend > 0 ? 'text-emerald-600' : trend < 0 ? 'text-red-500' : 'text-slate-400'
                    }`}>
                      {trend > 0 ? '↑' : trend < 0 ? '↓' : '→'} {trend !== 0 ? Math.abs(trend).toFixed(1) : '0.0'}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className={`text-[32px] font-black leading-none ${
                      score < 3.5 ? 'text-red-500' : score < 4.0 ? 'text-amber-500' : 'text-emerald-600'
                    }`}>
                      {score.toFixed(1)}
                    </span>
                    <span className="text-[13px] text-slate-300 font-normal">/ 5</span>
                  </div>
                  <div className="h-1 bg-slate-100 rounded-full overflow-hidden mb-3">
                    <div 
                      className={`h-full rounded-full transition-all ${
                        score < 3.5 ? 'bg-red-300' : score < 4.0 ? 'bg-amber-300' : 'bg-emerald-400'
                      }`}
                      style={{ width: `${(score / 5) * 100}%` }}
                    />
                  </div>
                  <span className={`inline-flex items-center text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    score < 3.5 ? 'bg-red-100 text-red-600' : score < 4.0 ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {score < 3.5 ? '🔴 Требует внимания' : score < 4.0 ? '🟡 Нейтрально' : '🟢 Хорошо'}
                  </span>
                </div>
              )
            })()}

            {/* Оплата */}
            {(() => {
              const score = analytics.companyOverall.compensation
              const trend = score - analytics.previousPeriod.compensation
              const isCritical = score < 3.5
              return (
                <div className={isCritical ? 
                  "bg-red-50 border border-red-200 rounded-xl p-4 cursor-pointer hover:shadow-sm transition-all" :
                  "bg-white border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-slate-300 hover:shadow-sm transition-all"
                }>
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-[12px] font-medium text-slate-500">
                      Оплата труда
                    </span>
                    <span className={`text-[11px] font-semibold ${
                      trend > 0 ? 'text-emerald-600' : trend < 0 ? 'text-red-500' : 'text-slate-400'
                    }`}>
                      {trend > 0 ? '↑' : trend < 0 ? '↓' : '→'} {trend !== 0 ? Math.abs(trend).toFixed(1) : '0.0'}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1 mb-3">
                    <span className={`text-[32px] font-black leading-none ${
                      score < 3.5 ? 'text-red-500' : score < 4.0 ? 'text-amber-500' : 'text-emerald-600'
                    }`}>
                      {score.toFixed(1)}
                    </span>
                    <span className="text-[13px] text-slate-300 font-normal">/ 5</span>
                  </div>
                  <div className="h-1 bg-slate-100 rounded-full overflow-hidden mb-3">
                    <div 
                      className={`h-full rounded-full transition-all ${
                        score < 3.5 ? 'bg-red-300' : score < 4.0 ? 'bg-amber-300' : 'bg-emerald-400'
                      }`}
                      style={{ width: `${(score / 5) * 100}%` }}
                    />
                  </div>
                  <span className={`inline-flex items-center text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    score < 3.5 ? 'bg-red-100 text-red-600' : score < 4.0 ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {score < 3.5 ? '🔴 Требует внимания' : score < 4.0 ? '🟡 Нейтрально' : '🟢 Хорошо'}
                  </span>
                </div>
              )
            })()}
          </div>

          {/* Тепловая карта */}
          <div>
            <h3 className="text-[14px] font-semibold text-slate-900 mb-3">Тепловая карта по отделам</h3>
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="border-b border-slate-100 hover:bg-transparent bg-slate-50/50">
                    <TableHead className="text-[11px] font-medium text-slate-400 text-left bg-slate-50/50 h-8 pl-4">Отдел</TableHead>
                    <TableHead className="text-[11px] font-medium text-slate-400 text-center bg-slate-50/50 h-8">Рук-ль</TableHead>
                    <TableHead className="text-[11px] font-medium text-slate-400 text-center bg-slate-50/50 h-8">Работа</TableHead>
                    <TableHead className="text-[11px] font-medium text-slate-400 text-center bg-slate-50/50 h-8">Коммуник.</TableHead>
                    <TableHead className="text-[11px] font-medium text-slate-400 text-center bg-slate-50/50 h-8">Оплата</TableHead>
                    <TableHead className="text-[11px] font-medium text-slate-400 text-center bg-slate-50/50 h-8">Общий</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(() => {
                    const departments = (Object.keys(analytics.departments) as Department[]).filter(dept => dept !== 'c-level')
                    return departments.map((dept, index) => {
                      const deptData = analytics.departments[dept]
                      return (
                        <TableRow 
                          key={dept}
                          className={`hover:bg-slate-50/50 transition-colors cursor-pointer ${
                            index < departments.length - 1 ? 'border-b border-slate-100' : ''
                          }`}
                          onClick={() => {
                            setActiveTab('departments')
                            setSelectedDept(dept)
                          }}
                        >
                          <TableCell className="text-left pl-4 py-2.5">
                            <span className="text-[12px] font-medium text-slate-700">
                              {deptLabels[dept]}
                            </span>
                          </TableCell>
                          {(['management', 'jobSatisfaction', 'communication', 'compensation', 'overall'] as const).map((block) => {
                            const score = deptData[block]
                            let colorClasses = ''
                            if (score < 3.0) colorClasses = 'bg-red-100 text-red-700'
                            else if (score < 3.5) colorClasses = 'bg-orange-100 text-orange-700'
                            else if (score < 4.0) colorClasses = 'bg-amber-50 text-amber-700'
                            else if (score < 4.5) colorClasses = 'bg-emerald-50 text-emerald-700'
                            else colorClasses = 'bg-emerald-100 text-emerald-800'
                            
                            return (
                              <TableCell key={block} className="text-center py-2.5">
                                <span className={`inline-flex items-center justify-center w-11 h-6 rounded-md text-[12px] font-semibold transition-colors ${colorClasses}`}>
                                  {score.toFixed(1)}
                                </span>
                              </TableCell>
                            )
                          })}
                        </TableRow>
                      )
                    })
                  })()}
                </TableBody>
              </Table>
            </div>
          </div>
        </TabsContent>

        {/* ТАБ 2: ПО ОТДЕЛАМ */}
        <TabsContent value="departments" className="space-y-6">
          {/* Select отдела */}
          <Select value={selectedDept} onValueChange={(val) => setSelectedDept(val as Department)}>
            <SelectTrigger className="w-48 h-8 text-[13px] bg-white border-slate-200">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white border border-slate-200 shadow-lg rounded-lg z-50">
              <SelectItem value="frontend">Frontend</SelectItem>
              <SelectItem value="backend">Backend</SelectItem>
              <SelectItem value="product">Product</SelectItem>
              <SelectItem value="design">Design</SelectItem>
              <SelectItem value="sales">Sales</SelectItem>
              <SelectItem value="marketing">Marketing</SelectItem>
              <SelectItem value="hr">HR</SelectItem>
            </SelectContent>
          </Select>

          {(() => {
            const deptData = analytics.departments[selectedDept]
            const deptCount = employees.filter(e => e.department === selectedDept).length
            
            // Правильный расчёт participation
            const deptEmployees = employees.filter(
              e => e.department === selectedDept
            )
            const deptParticipants = (survey.participants || []).filter(p => {
              const emp = employees.find(e => e.id === p.employeeId)
              return emp && emp.department === selectedDept
            })
            const deptCompleted = deptParticipants.filter(
              p => p.status === 'completed'
            ).length
            const participation = deptEmployees.length > 0 
              ? Math.round((deptCompleted / deptEmployees.length) * 100)
              : 0
            
            const insights = departmentInsights[selectedDept]
            const deptLabel = deptLabels[selectedDept]

            const chartData = [
              { 
                name: 'Отношения с руководителем', 
                dept: deptData.management, 
                company: analytics.companyOverall.management 
              },
              { 
                name: 'Удовлетворённость работой', 
                dept: deptData.jobSatisfaction, 
                company: analytics.companyOverall.jobSatisfaction 
              },
              { 
                name: 'Коммуникация и прозрачность', 
                dept: deptData.communication, 
                company: analytics.companyOverall.communication 
              },
              { 
                name: 'Оплата труда', 
                dept: deptData.compensation, 
                company: analytics.companyOverall.compensation 
              },
            ]

            const blockData = [
              { 
                key: 'management', 
                name: 'Отношения с руководителем', 
                score: deptData.management, 
                trend: deptData.management - analytics.previousPeriod.management 
              },
              { 
                key: 'jobSatisfaction', 
                name: 'Удовлетворённость работой', 
                score: deptData.jobSatisfaction, 
                trend: deptData.jobSatisfaction - analytics.previousPeriod.jobSatisfaction 
              },
              { 
                key: 'communication', 
                name: 'Коммуникация и прозрачность', 
                score: deptData.communication, 
                trend: deptData.communication - analytics.previousPeriod.communication 
              },
              { 
                key: 'compensation', 
                name: 'Оплата труда', 
                score: deptData.compensation, 
                trend: deptData.compensation - analytics.previousPeriod.compensation 
              },
            ]

            return (
              <>
                {/* Шапка отдела */}
                <div className="flex items-center gap-6 p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div>
                    <p className="text-[11px] text-slate-400 mb-0.5">Отдел</p>
                    <p className="text-[15px] font-bold text-slate-900">{deptLabel}</p>
                  </div>
                  <div className="w-px h-8 bg-slate-200" />
                  <div>
                    <p className="text-[11px] text-slate-400 mb-0.5">Сотрудников</p>
                    <p className="text-[15px] font-bold text-slate-900">{deptCount}</p>
                  </div>
                  <div className="w-px h-8 bg-slate-200" />
                  <div>
                    <p className="text-[11px] text-slate-400 mb-0.5">Прохождение</p>
                    <p className="text-[15px] font-bold text-slate-900">{participation}%</p>
                  </div>
                  <div className="w-px h-8 bg-slate-200" />
                  <div>
                    <p className="text-[11px] text-slate-400 mb-0.5">Общая оценка</p>
                    <p className={`text-[15px] font-bold ${
                      deptData.overall >= 4.0 ? 'text-emerald-600' : 
                      deptData.overall >= 3.5 ? 'text-amber-600' : 
                      'text-red-500'
                    }`}>
                      {deptData.overall.toFixed(1)} / 5
                    </p>
                  </div>
                </div>

                {/* 4 карточки блоков (сетка 2×2) */}
                <div className="grid grid-cols-2 gap-3">
                  {blockData.map((block) => {
                    const isCritical = block.score < 3.5
                    const trendIcon = block.trend > 0 ? '↑' : block.trend < 0 ? '↓' : '→'
                    const trendColor = block.trend > 0 ? 'text-emerald-600' : block.trend < 0 ? 'text-red-500' : 'text-slate-400'
                    const scoreColor = block.score < 3.5 ? 'text-red-500' : block.score < 4.0 ? 'text-amber-500' : 'text-emerald-600'
                    const progressBarColor = block.score < 3.5 ? 'bg-red-300' : block.score < 4.0 ? 'bg-amber-300' : 'bg-emerald-400'
                    const badgeBgColor = block.score < 3.5 ? 'bg-red-100 text-red-600' : block.score < 4.0 ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-700'
                    const badgeText = block.score < 3.5 ? '🔴 Требует внимания' : block.score < 4.0 ? '🟡 Нейтрально' : '🟢 Хорошо'

                    return (
                      <div
                        key={block.key}
                        className={isCritical ?
                          "bg-red-50 border border-red-200 rounded-xl p-4 cursor-pointer hover:shadow-sm transition-all" :
                          "bg-white border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-slate-300 hover:shadow-sm transition-all"
                        }
                      >
                        <div className="flex items-start justify-between mb-3">
                          <span className="text-[12px] font-medium text-slate-500">
                            {block.name}
                          </span>
                          <span className={`text-[11px] font-semibold ${trendColor}`}>
                            {trendIcon} {block.trend !== 0 ? Math.abs(block.trend).toFixed(1) : '0.0'}
                          </span>
                        </div>

                        <div className="flex items-baseline gap-1 mb-3">
                          <span className={`text-[32px] font-black leading-none ${scoreColor}`}>
                            {block.score.toFixed(1)}
                          </span>
                          <span className="text-[13px] text-slate-300 font-normal">
                            / 5
                          </span>
                        </div>

                        <div className="h-1 bg-slate-100 rounded-full overflow-hidden mb-3">
                          <div className={`h-full rounded-full transition-all ${progressBarColor}`}
                            style={{ width: `${(block.score / 5) * 100}%` }}
                          />
                        </div>

                        <span className={`inline-flex items-center text-[10px] font-semibold px-2 py-0.5 rounded-full ${badgeBgColor}`}>
                          {badgeText}
                        </span>
                      </div>
                    )
                  })}
                </div>

                {/* Кастомный бар чарт (без recharts) */}
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-[13px] font-semibold text-slate-900 mb-4">
                    Сравнение с компанией
                  </p>

                  {chartData.map((item) => (
                    <div key={item.name} className="mb-4 last:mb-0">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[12px] text-slate-500">{item.name}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-[11px] text-slate-400">
                            Компания: {item.company.toFixed(1)}
                          </span>
                          <span className="text-[12px] font-semibold text-slate-900">
                            Отдел: {item.dept.toFixed(1)}
                          </span>
                        </div>
                      </div>
                      <div className="space-y-1">
                        {/* Бар отдела */}
                        <div className="flex items-center gap-2">
                          <div className="w-10 text-[10px] text-slate-400">Отдел</div>
                          <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all ${
                                item.dept < 3.5 ? 'bg-red-400' : 
                                item.dept < 4.0 ? 'bg-amber-400' : 
                                'bg-emerald-400'
                              }`}
                              style={{width: `${(item.dept/5)*100}%`}}
                            />
                          </div>
                          <span className="w-6 text-[11px] font-semibold text-slate-700">
                            {item.dept.toFixed(1)}
                          </span>
                        </div>
                        {/* Бар компании */}
                        <div className="flex items-center gap-2">
                          <div className="w-10 text-[10px] text-slate-400">Среднее</div>
                          <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-slate-300 rounded-full transition-all"
                              style={{width: `${(item.company/5)*100}%`}}
                            />
                          </div>
                          <span className="w-6 text-[11px] text-slate-400">
                            {item.company.toFixed(1)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* AI Анализ отдела */}
                <div className="space-y-4">
                  
                  {/* Заголовок секции */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                      <span className="text-[16px]">✨</span>
                    </div>
                    <div>
                      <h3 className="text-[14px] font-bold text-slate-900">
                        AI Анализ
                      </h3>
                      <p className="text-[11px] text-slate-400">
                        На основе ответов сотрудников отдела
                      </p>
                    </div>
                  </div>

                  {/* Для каждого блока с данными */}
                  {Object.entries({
                    management: departmentInsights[selectedDept].management,
                    compensation: departmentInsights[selectedDept].compensation,
                    jobSatisfaction: departmentInsights[selectedDept].jobSatisfaction,
                  }).map(([key, block]) => {
                    if (!block.points?.length) return null
                    
                    const blockLabel = {
                      management: 'Отношения с руководителем',
                      compensation: 'Оплата труда',
                      jobSatisfaction: 'Удовлетворённость работой',
                    }[key as 'management' | 'compensation' | 'jobSatisfaction']
                    
                    return (
                      <div key={key} className="relative group">
                        {/* Градиентная обводка */}
                        <div 
                          className="absolute -inset-0.5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"
                          style={{
                            background: block.status === 'critical' 
                              ? 'linear-gradient(135deg, #FCA5A5, #F87171)' :
                              block.status === 'good' 
                              ? 'linear-gradient(135deg, #6EE7B7, #34D399)' :
                              'linear-gradient(135deg, #E5E7EB, #CBD5E1)'
                          }}
                        />
                        
                        {/* Контент карточки */}
                        <div 
                          className="relative bg-white border rounded-xl p-4"
                          style={{
                            borderColor: block.status === 'critical' ? '#FCA5A5' :
                                        block.status === 'good' ? '#6EE7B7' : '#E5E7EB'
                          }}
                        >
                          
                          {/* Иконка AI в углу */}
                          <div className="absolute top-3 right-3 w-5 h-5 rounded-md bg-gradient-to-br from-violet-100 to-purple-100 flex items-center justify-center">
                            <span className="text-[10px]">✨</span>
                          </div>
                          
                          {/* Заголовок блока */}
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-[13px] font-semibold text-slate-900">
                              {blockLabel}
                            </span>
                            <span className={cn(
                              "text-[11px] font-bold px-2 py-0.5 rounded-md",
                              block.status === 'critical' && "bg-red-100 text-red-700",
                              block.status === 'good' && "bg-emerald-100 text-emerald-700",
                              block.status === 'neutral' && "bg-slate-100 text-slate-600"
                            )}>
                              {block.score.toFixed(1)} / 5
                            </span>
                          </div>

                          {/* Статус-бейдж */}
                          <div className="mb-3">
                            <span className={cn(
                              "inline-flex items-center text-[10px] font-semibold px-2.5 py-1 rounded-full",
                              block.status === 'critical' && "bg-red-50 text-red-600",
                              block.status === 'good' && "bg-emerald-50 text-emerald-700",
                              block.status === 'neutral' && "bg-slate-50 text-slate-600"
                            )}>
                              {block.status === 'critical' ? '🔴 Требует внимания' :
                               block.status === 'good' ? '🟢 Всё хорошо' : '🟡 Нейтрально'}
                            </span>
                          </div>

                          {/* Буллеты с AI-стилем */}
                          <div className="space-y-2.5">
                            {block.points.map((point: string, i: number) => (
                              <div key={i} className="flex items-start gap-2 group/item">
                                <div className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 bg-gradient-to-r from-violet-400 to-purple-500" />
                                <p className="text-[12px] text-slate-600 leading-relaxed">
                                  {point}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )
                  })}

                  {/* Рекомендация */}
                  <div className="relative overflow-hidden">
                    {/* Декоративные элементы */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-violet-500/10 to-purple-500/10 rounded-full blur-2xl" />
                    
                    <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-5 border border-white/5">
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/20">
                          <span className="text-[16px]">💡</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <p className="text-[11px] font-bold text-white/50 uppercase tracking-wider">
                              Рекомендация
                            </p>
                            <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent" />
                          </div>
                          <p className="text-[13px] text-white/90 leading-relaxed">
                            {departmentInsights[selectedDept].recommendation}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </>
            )
          })()}
        </TabsContent>

        {/* ТАБ 3: ПО БЛОКАМ */}
        <TabsContent value="blocks" className="space-y-6">
          {/* Select блока */}
          <Select value={selectedBlock} onValueChange={(val) => setSelectedBlock(val as keyof typeof blockLabels)}>
            <SelectTrigger className="w-64 h-8 text-[13px] bg-white border-slate-200">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white border border-slate-200 shadow-lg rounded-lg z-50">
              <SelectItem value="management">Отношения с руководителем</SelectItem>
              <SelectItem value="jobSatisfaction">Удовлетворённость работой</SelectItem>
              <SelectItem value="communication">Коммуникация и прозрачность</SelectItem>
              <SelectItem value="compensation">Оплата труда</SelectItem>
            </SelectContent>
          </Select>

          {(() => {
            // Данные
            const blockData = Object.entries(analytics.departments)
              .filter(([key]) => key !== 'c-level')
              .map(([key, val]) => ({
                dept: deptLabels[key as Department],
                score: val[selectedBlock as keyof typeof val] as number,
                key,
              }))
              .sort((a, b) => b.score - a.score)

            const avgScore = analytics.companyOverall[selectedBlock as keyof typeof analytics.companyOverall] as number

            return (
              <>
                {/* Рейтинг отделов */}
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-[13px] font-semibold text-slate-900 mb-4">
                    Рейтинг отделов
                  </p>

                  {blockData.map((item, index) => (
                    <div key={item.key} className="mb-4 last:mb-0">
                      
                      {/* Верхняя строка */}
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          {/* Позиция */}
                          <span className={cn(
                            "w-4 h-4 rounded flex items-center justify-center",
                            "text-[9px] font-bold",
                            index === 0 && "bg-amber-100 text-amber-700",
                            index > 0 && "bg-slate-100 text-slate-400"
                          )}>
                            {index + 1}
                          </span>
                          <span className="text-[12px] text-slate-500">
                            {item.dept}
                          </span>
                          {index === 0 && <span className="text-[10px]">🏆</span>}
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <span className="text-[11px] text-slate-400">
                            Среднее: {avgScore.toFixed(1)}
                          </span>
                          <span className="text-[12px] font-semibold text-slate-900">
                            Отдел: {item.score.toFixed(1)}
                          </span>
                        </div>
                      </div>
                      
                      {/* Два бара */}
                      <div className="space-y-1">
                        
                        {/* Бар отдела */}
                        <div className="flex items-center gap-2">
                          <div className="w-10 text-[10px] text-slate-400">Отдел</div>
                          <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className={cn(
                                "h-full rounded-full transition-all",
                                item.score < 3.0 && "bg-red-400",
                                item.score >= 3.0 && item.score < 3.5 && "bg-orange-400",
                                item.score >= 3.5 && item.score < 4.0 && "bg-amber-400",
                                item.score >= 4.0 && "bg-emerald-400"
                              )}
                              style={{width: `${(item.score/5)*100}%`}}
                            />
                          </div>
                          <span className="w-6 text-[11px] font-semibold text-slate-700">
                            {item.score.toFixed(1)}
                          </span>
                        </div>
                        
                        {/* Бар среднего */}
                        <div className="flex items-center gap-2">
                          <div className="w-10 text-[10px] text-slate-400">Среднее</div>
                          <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-slate-300 rounded-full transition-all"
                              style={{width: `${(avgScore/5)*100}%`}}
                            />
                          </div>
                          <span className="w-6 text-[11px] text-slate-400">
                            {avgScore.toFixed(1)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Топ-3 и худшие 3 */}
                <div className="grid grid-cols-2 gap-3">
                  
                  {/* Лучшие */}
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                    <p className="text-[12px] font-semibold text-emerald-900 mb-3">
                      🏆 Топ-3 отдела
                    </p>
                    <div className="space-y-2">
                      {blockData.slice(0, 3).map((item, i) => (
                        <div key={item.key} className="flex items-center justify-between">
                          <span className="text-[12px] text-emerald-700">
                            {i + 1}. {item.dept}
                          </span>
                          <span className="text-[12px] font-bold text-emerald-900">
                            {item.score.toFixed(1)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Худшие */}
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                    <p className="text-[12px] font-semibold text-red-900 mb-3">
                      ⚠️ Требуют внимания
                    </p>
                    <div className="space-y-2">
                      {blockData.slice(-3).reverse().map((item) => (
                        <div key={item.key} className="flex items-center justify-between">
                          <span className="text-[12px] text-red-700">
                            {item.dept}
                          </span>
                          <span className="text-[12px] font-bold text-red-900">
                            {item.score.toFixed(1)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </>
            )
          })()}
        </TabsContent>
        
        {/* ТАБ 4: ДИНАМИКА */}
        <TabsContent value="trend" className="space-y-6">
          <Card className="bg-white border-slate-200 shadow-none">
            <CardContent className="p-6">
              <h3 className="text-[15px] font-semibold text-slate-900 mb-4">
                Динамика показателей Q4 2024 → Q1 2025
              </h3>
              
              {(() => {
                const trendData = [
                  {
                    period: 'Q4 2024',
                    Руководитель: analytics.previousPeriod.management,
                    Работа: analytics.previousPeriod.jobSatisfaction,
                    Коммуникация: analytics.previousPeriod.communication,
                    Оплата: analytics.previousPeriod.compensation,
                  },
                  {
                    period: 'Q1 2025',
                    Руководитель: analytics.companyOverall.management,
                    Работа: analytics.companyOverall.jobSatisfaction,
                    Коммуникация: analytics.companyOverall.communication,
                    Оплата: analytics.companyOverall.compensation,
                  },
                ]

                return (
                  <>
                    <ResponsiveContainer width="100%" height={250}>
                      <LineChart data={trendData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                        <XAxis dataKey="period" tick={{ fontSize: 11 }} />
                        <YAxis domain={[2.5, 5]} tick={{ fontSize: 11 }} />
                        <Tooltip />
                        <Legend wrapperStyle={{ fontSize: '12px' }} />
                        <Line dataKey="Руководитель" stroke="#EF4444" strokeWidth={2} dot={{ r: 4 }} />
                        <Line dataKey="Работа" stroke="#10B981" strokeWidth={2} dot={{ r: 4 }} />
                        <Line dataKey="Коммуникация" stroke="#F59E0B" strokeWidth={2} dot={{ r: 4 }} />
                        <Line dataKey="Оплата" stroke="#8B5CF6" strokeWidth={2} dot={{ r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>

                    {/* Таблица изменений */}
                    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden mt-4">
                      <Table>
                        <TableHeader>
                          <TableRow className="border-b border-slate-100 hover:bg-transparent bg-slate-50/50">
                            <TableHead className="text-[11px] font-medium text-slate-400 text-left bg-slate-50/50 h-8 pl-4">
                              Блок
                            </TableHead>
                            <TableHead className="text-[11px] font-medium text-slate-400 text-center bg-slate-50/50 h-8">
                              Q4 2024
                            </TableHead>
                            <TableHead className="text-[11px] font-medium text-slate-400 text-center bg-slate-50/50 h-8">
                              Q1 2025
                            </TableHead>
                            <TableHead className="text-[11px] font-medium text-slate-400 text-center bg-slate-50/50 h-8">
                              Изменение
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {[
                            { 
                              name: 'Отношения с руководителем',
                              prev: analytics.previousPeriod.management,
                              curr: analytics.companyOverall.management,
                            },
                            { 
                              name: 'Удовлетворённость работой',
                              prev: analytics.previousPeriod.jobSatisfaction,
                              curr: analytics.companyOverall.jobSatisfaction,
                            },
                            { 
                              name: 'Коммуникация и прозрачность',
                              prev: analytics.previousPeriod.communication,
                              curr: analytics.companyOverall.communication,
                            },
                            { 
                              name: 'Оплата труда',
                              prev: analytics.previousPeriod.compensation,
                              curr: analytics.companyOverall.compensation,
                            },
                          ].map((block, index, arr) => {
                            const delta = block.curr - block.prev
                            
                            return (
                              <TableRow 
                                key={block.name}
                                className={cn(
                                  "hover:bg-slate-50/50 transition-colors",
                                  index < arr.length - 1 && "border-b border-slate-100"
                                )}
                              >
                                {/* Название блока */}
                                <TableCell className="text-left pl-4 py-2.5">
                                  <span className="text-[12px] font-medium text-slate-700">
                                    {block.name}
                                  </span>
                                </TableCell>
                                
                                {/* Q4 2024 — цветная пилюля */}
                                <TableCell className="text-center py-2.5">
                                  <span className={cn(
                                    "inline-flex items-center justify-center",
                                    "w-11 h-6 rounded-md text-[12px] font-semibold",
                                    block.prev < 3.0 && "bg-red-100 text-red-700",
                                    block.prev >= 3.0 && block.prev < 3.5 && "bg-orange-100 text-orange-700",
                                    block.prev >= 3.5 && block.prev < 4.0 && "bg-amber-50 text-amber-700",
                                    block.prev >= 4.0 && block.prev < 4.5 && "bg-emerald-50 text-emerald-700",
                                    block.prev >= 4.5 && "bg-emerald-100 text-emerald-800"
                                  )}>
                                    {block.prev.toFixed(1)}
                                  </span>
                                </TableCell>
                                
                                {/* Q1 2025 — цветная пилюля */}
                                <TableCell className="text-center py-2.5">
                                  <span className={cn(
                                    "inline-flex items-center justify-center",
                                    "w-11 h-6 rounded-md text-[12px] font-semibold",
                                    block.curr < 3.0 && "bg-red-100 text-red-700",
                                    block.curr >= 3.0 && block.curr < 3.5 && "bg-orange-100 text-orange-700",
                                    block.curr >= 3.5 && block.curr < 4.0 && "bg-amber-50 text-amber-700",
                                    block.curr >= 4.0 && block.curr < 4.5 && "bg-emerald-50 text-emerald-700",
                                    block.curr >= 4.5 && "bg-emerald-100 text-emerald-800"
                                  )}>
                                    {block.curr.toFixed(1)}
                                  </span>
                                </TableCell>
                                
                                {/* Изменение — стрелка + дельта */}
                                <TableCell className="text-center py-2.5">
                                  <span className={cn(
                                    "inline-flex items-center gap-1",
                                    "text-[12px] font-semibold",
                                    delta > 0 && "text-emerald-600",
                                    delta < 0 && "text-red-600",
                                    delta === 0 && "text-slate-400"
                                  )}>
                                    {delta > 0 ? '↑' : delta < 0 ? '↓' : '→'}
                                    {delta !== 0 ? Math.abs(delta).toFixed(1) : '0.0'}
                                  </span>
                                </TableCell>
                              </TableRow>
                            )
                          })}
                        </TableBody>
                      </Table>
                    </div>
                  </>
                )
              })()}
            </CardContent>
          </Card>
        </TabsContent>
        
        {/* ТАБ 5: AI INSIGHTS */}
        <TabsContent value="insights" className="space-y-6">
          {(() => {
            const aiInsights = analytics.aiInsights
            
            // Если нет AI инсайтов
            if (!aiInsights) {
              return (
                <div className="rounded-xl bg-white p-8 shadow-sm text-center">
                  <p className="text-[13px] text-slate-500">
                    AI анализ недоступен для этого опроса
              </p>
            </div>
              )
            }

            // Функция для получения цвета по score
            const getScoreColor = (score: number) => {
              if (score < 3.0) return {
                text: 'text-red-600',
                bg: 'bg-red-50',
                badge: 'bg-red-50 text-red-700 border-red-200',
                border: 'border-red-500'
              }
              if (score < 3.5) return {
                text: 'text-orange-600',
                bg: 'bg-orange-50',
                badge: 'bg-orange-50 text-orange-700 border-orange-200',
                border: 'border-orange-500'
              }
              if (score < 4.0) return {
                text: 'text-amber-600',
                bg: 'bg-amber-50',
                badge: 'bg-amber-50 text-amber-700 border-amber-200',
                border: 'border-amber-500'
              }
              return {
                text: 'text-emerald-600',
                bg: 'bg-emerald-50',
                badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
                border: 'border-emerald-500'
              }
            }

            const criticalRisks = aiInsights.risks.filter(r => r.level === 'critical')
            const warningRisks = aiInsights.risks.filter(r => r.level === 'warning')
            const totalRisks = aiInsights.risks.length

            return (
              <>
                {/* БЛОК 1: SUMMARY */}
                <div className="rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 p-6 shadow-sm border-l-4 border-indigo-600">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20">
                        <Lightbulb className="h-5 w-5 text-white" />
                            </div>
                            <div>
                        <h2 className="text-lg font-semibold text-white">
                          Общая картина — Nimbus, Q1 2025
                        </h2>
                        <p className="text-[12px] text-white/80">
                          На основе {analytics.companyOverall ? '44 ответов' : 'ответов сотрудников'}
                        </p>
                            </div>
                          </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white">
                      ✓ Анализ завершён
                    </span>
                            </div>
                  <p className="text-[13px] leading-relaxed text-white/95">
                    {aiInsights.summary}
                              </p>
                            </div>

                {/* БЛОК 2: МЕТРИКИ */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="rounded-xl bg-white p-6 shadow-sm border border-slate-200">
                    <div className="text-[12px] text-slate-500 mb-2">Обнаружено рисков</div>
                    <div className="text-3xl font-black text-slate-900">{totalRisks}</div>
                          </div>
                  <div className="rounded-xl bg-white p-6 shadow-sm border border-red-200">
                    <div className="text-[12px] text-slate-500 mb-2">Критичных</div>
                    <div className="text-3xl font-black text-red-600">{criticalRisks.length}</div>
                            </div>
                  <div className="rounded-xl bg-white p-6 shadow-sm border border-amber-200">
                    <div className="text-[12px] text-slate-500 mb-2">Требует действий</div>
                    <div className="text-3xl font-black text-amber-600">
                      {[...new Set(aiInsights.risks.filter(r => r.level === 'critical').map(r => r.department))].length} {' '}
                      <span className="text-lg text-slate-400">отд.</span>
                            </div>
                          </div>
                            </div>

                {/* БЛОК 3: КРИТИЧНЫЕ РИСКИ */}
                {criticalRisks.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 text-red-500" />
                      <h3 className="text-sm font-semibold text-slate-900">
                        Критичные риски
                      </h3>
                            </div>

                    {criticalRisks.map((risk, idx) => {
                      const riskId = `critical-${idx}`
                      const isExpanded = expandedRisks.includes(riskId)
                      const colors = getScoreColor(risk.score)

                      return (
                        <div 
                          key={riskId}
                          className={`rounded-xl bg-white shadow-sm border-l-4 ${colors.border} overflow-hidden`}
                        >
                          {/* Header - кликабельный */}
                          <div
                            className="p-6 cursor-pointer hover:bg-slate-50 transition-colors"
                            onClick={() => toggleRisk(riskId)}
                          >
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${colors.badge} border`}>
                                    КРИТИЧНО
                                  </span>
                                  {risk.department && (
                                    <span className="text-[11px] text-slate-400">
                                      {risk.department.charAt(0).toUpperCase() + risk.department.slice(1)}
                                    </span>
                                  )}
                          </div>
                                <h4 className="text-sm font-semibold text-slate-900 mb-2">
                                  {risk.category}
                                </h4>
                                <div className="flex items-center gap-4 text-[12px]">
                                  <div className="flex items-baseline gap-1">
                                    <span className={`text-2xl font-black ${colors.text}`}>
                                      {risk.score.toFixed(1)}
                                    </span>
                                    <span className="text-slate-400">/ 5</span>
                        </div>
                                  <div className="text-slate-500">
                                    {risk.stats.responded} из {risk.stats.totalEmployees} ответили
                  </div>
                                  <div className="text-slate-500">
                                    {risk.stats.belowThreshold} дали &lt; 3.0
                </div>
                                  <div className={`font-medium ${risk.stats.trend < 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                                    {risk.stats.trend > 0 ? '↑' : '↓'} {Math.abs(risk.stats.trend)}
                                  </div>
                                </div>
                              </div>
                              {isExpanded ? (
                                <ChevronUp className="w-5 h-5 text-slate-400 flex-shrink-0 ml-4" />
                              ) : (
                                <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0 ml-4" />
                              )}
                            </div>
                          </div>

                          {/* Expanded content */}
                          {isExpanded && (
                            <div className="px-6 pb-6 space-y-4 border-t border-slate-100">
                              {/* Top Concerns */}
                              <div className="pt-4">
                                <h5 className="text-xs font-semibold text-slate-900 mb-3">
                                  💬 Топ проблем в комментариях
                                </h5>
                                <div className="space-y-3">
                                  {risk.topConcerns.map((concern, cIdx) => {
                                    const concernId = `${riskId}-concern-${cIdx}`
                                    const isConcernExpanded = expandedConcerns.includes(concernId)

                                    return (
                                      <div key={concernId} className="space-y-2">
                                        <button
                                          className="w-full text-left p-3 rounded-lg hover:bg-slate-50 transition-colors border border-slate-200"
                                          onClick={(e) => {
                                            e.stopPropagation()
                                            toggleConcern(concernId)
                                          }}
                                        >
                                          <div className="flex items-center justify-between">
                                            <span className="text-[13px] font-medium text-slate-700">
                                              {concern.text}
                                            </span>
                                            <span className="text-[11px] text-purple-600 font-semibold">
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
                                                className="flex gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200"
                                              >
                                                <User className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                                                  <div className="text-[11px] text-slate-400 mb-1">
                                                    👤 Анонимный #{qIdx + 1}
                                                  </div>
                                                  <p className="text-[13px] text-slate-700 leading-relaxed">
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

                              {/* Action Plan */}
                              {risk.actionPlan && (
                                <div className="rounded-lg bg-slate-50 p-4 border border-slate-200">
                                  <h5 className="text-xs font-semibold text-slate-900 mb-3">
                                    📋 План действий (2 недели)
                                  </h5>
                                  <div className="space-y-3">
                                    <div>
                                      <div className="text-[11px] font-semibold text-slate-500 mb-2">Неделя 1:</div>
                                      <ul className="space-y-1">
                                        {risk.actionPlan.week1.map((item, i) => (
                                          <li key={i} className="flex items-start gap-2">
                                            <span className="text-purple-500 text-[10px] mt-1">▸</span>
                                            <span className="text-[12px] text-slate-700">{item}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                    <div>
                                      <div className="text-[11px] font-semibold text-slate-500 mb-2">Неделя 2:</div>
                                      <ul className="space-y-1">
                                        {risk.actionPlan.week2.map((item, i) => (
                                          <li key={i} className="flex items-start gap-2">
                                            <span className="text-purple-500 text-[10px] mt-1">▸</span>
                                            <span className="text-[12px] text-slate-700">{item}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                    <div>
                                      <div className="text-[11px] font-semibold text-slate-500 mb-2">Метрики успеха:</div>
                                      <ul className="space-y-1">
                                        {risk.actionPlan.metrics.map((item, i) => (
                                          <li key={i} className="flex items-start gap-2">
                                            <span className="text-emerald-500 text-[12px]">✓</span>
                                            <span className="text-[12px] text-slate-700">{item}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                              )}

                              {/* Recommendation */}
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
                                          toast.info('Встреча запланирована')
                                        }}
                                      >
                                        <Calendar className="w-3 h-3" />
                                        Запланировать встречу
                    </Button>
                  </div>
                </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}

                {/* БЛОК 4: ВАЖНЫЕ НАБЛЮДЕНИЯ */}
                {warningRisks.length > 0 && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 text-amber-500" />
                      <h3 className="text-sm font-semibold text-slate-900">
                        Важные наблюдения
                      </h3>
                    </div>

                    {warningRisks.map((risk, idx) => {
                      const riskId = `warning-${idx}`
                      const isExpanded = expandedRisks.includes(riskId)
                      const colors = getScoreColor(risk.score)

                      return (
                        <div 
                          key={riskId}
                          className={`rounded-xl bg-white shadow-sm border-l-4 ${colors.border} overflow-hidden`}
                        >
                          <div
                            className="p-6 cursor-pointer hover:bg-slate-50 transition-colors"
                            onClick={() => toggleRisk(riskId)}
                          >
                            <div className="flex items-start justify-between">
                  <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${colors.badge} border`}>
                                    СЛЕДИТЬ
                                  </span>
                                  {risk.department && (
                                    <span className="text-[11px] text-slate-400">
                                      {risk.department.charAt(0).toUpperCase() + risk.department.slice(1)}
                                    </span>
                                  )}
                                </div>
                                <h4 className="text-sm font-semibold text-slate-900 mb-2">
                                  {risk.category}
                    </h4>
                                <div className="flex items-center gap-4 text-[12px]">
                                  <div className="flex items-baseline gap-1">
                                    <span className={`text-2xl font-black ${colors.text}`}>
                                      {risk.score.toFixed(1)}
                                    </span>
                                    <span className="text-slate-400">/ 5</span>
                  </div>
                                  <div className="text-slate-500">
                                    {risk.stats.responded} из {risk.stats.totalEmployees} ответили
                </div>
                                </div>
                              </div>
                              {isExpanded ? (
                                <ChevronUp className="w-5 h-5 text-slate-400 flex-shrink-0 ml-4" />
                              ) : (
                                <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0 ml-4" />
                              )}
                            </div>
          </div>

                          {isExpanded && (
                            <div className="px-6 pb-6 space-y-4 border-t border-slate-100">
                              <div className="pt-4">
                                <h5 className="text-xs font-semibold text-slate-900 mb-3">
                                  💬 Топ проблем в комментариях
                                </h5>
                                <div className="space-y-3">
                                  {risk.topConcerns.map((concern, cIdx) => {
                                    const concernId = `${riskId}-concern-${cIdx}`
                                    const isConcernExpanded = expandedConcerns.includes(concernId)
                  
                  return (
                                      <div key={concernId} className="space-y-2">
                                        <button
                                          className="w-full text-left p-3 rounded-lg hover:bg-slate-50 transition-colors border border-slate-200"
                                          onClick={(e) => {
                                            e.stopPropagation()
                                            toggleConcern(concernId)
                                          }}
                                        >
                                          <div className="flex items-center justify-between">
                                            <span className="text-[13px] font-medium text-slate-700">
                                              {concern.text}
                                            </span>
                                            <span className="text-[11px] text-purple-600 font-semibold">
                                              ({concern.mentions} {concern.mentions === 1 ? 'упоминание' : 'упоминания'})
                                            </span>
                        </div>
                                        </button>

                                        {isConcernExpanded && (
                                          <div className="ml-4 space-y-2">
                                            {concern.quotes.map((quote, qIdx) => (
                                              <div 
                                                key={qIdx}
                                                className="flex gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200"
                                              >
                                                <User className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                                                <div className="flex-1">
                                                  <div className="text-[11px] text-slate-400 mb-1">
                                                    👤 Анонимный #{qIdx + 1}
                          </div>
                                                  <p className="text-[13px] text-slate-700 leading-relaxed">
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
                          </div>
                        )}
                        </div>
                      )
                    })}
                  </div>
                )}
              </>
            )
          })()}
        </TabsContent>
      </Tabs>
    </div>
  )
}
