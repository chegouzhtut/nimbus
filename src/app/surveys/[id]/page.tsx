'use client'

import { use, useState, useMemo } from 'react'
import Link from 'next/link'
import { ChevronRight, Bell, StopCircle } from 'lucide-react'
import { surveys, employees, type Department } from '@/data/mock'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { toast } from 'sonner'
import { columns } from './columns'
import { ParticipantsDataTable } from './data-table'

const deptLabels: Record<Department, string> = {
  'c-level': 'C-Level',
  'frontend': 'Frontend',
  'backend': 'Backend',
  'product': 'Product',
  'design': 'Design',
  'sales': 'Sales',
  'marketing': 'Marketing',
  'hr': 'HR'
}

export default function SurveyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const survey = surveys.find(s => s.id === id)
  
  const [reminderSentAll, setReminderSentAll] = useState(false)
  const [endDialogOpen, setEndDialogOpen] = useState(false)

  if (!survey) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <div className="text-center">
          <h2 className="text-[18px] font-semibold text-slate-900 mb-2">
            Опрос не найден
          </h2>
          <Link href="/surveys">
            <Button variant="outline" size="sm" className="mt-4">
              Вернуться к опросам
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const completionRate = survey.participantsTotal && survey.participantsCompleted
    ? Math.round((survey.participantsCompleted / survey.participantsTotal) * 100)
    : 0

  // Обработчики
  const handleRemindAll = () => {
    setReminderSentAll(true)
    const pendingCount = survey.participants?.filter(p => p.status === 'pending').length || 0
    toast.success(`Напоминание отправлено ${pendingCount} участникам`)
    
    setTimeout(() => {
      setReminderSentAll(false)
    }, 2000)
  }

  const handleEndSurvey = () => {
    toast.success('Опрос завершён')
    setEndDialogOpen(false)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' })
  }

  // Функция для получения прогресса отдела
  const getDeptProgress = (deptLabel: string) => {
    if (!survey.participants) return '0/0'
    
    const deptParticipants = survey.participants.filter(p => {
      const emp = employees.find(e => e.id === p.employeeId)
      return emp && deptLabels[emp.department] === deptLabel
    })
    const completed = deptParticipants.filter(p => p.status === 'completed').length
    return `${completed}/${deptParticipants.length}`
  }

  // Формируем данные таблицы
  const tableData = useMemo(() => {
    if (!survey.participants) return []
    
    return survey.participants.map(p => {
      const emp = employees.find(e => e.id === p.employeeId)
      if (!emp) return null

      const deptLabel = deptLabels[emp.department]
      
      return {
        id: p.employeeId,
        name: emp.name,
        department: deptLabel,
        deptProgress: getDeptProgress(deptLabel),
        status: p.status,
        completedAt: p.completedAt
          ? new Date(p.completedAt).toLocaleDateString('ru-RU', {
              day: 'numeric',
              month: 'short',
              year: 'numeric'
            })
          : null
      }
    }).filter(Boolean) as Array<{
      id: string
      name: string
      department: string
      deptProgress: string
      status: 'completed' | 'pending' | 'in_progress'
      completedAt: string | null
    }>
  }, [survey.participants])

  const canEndSurvey = completionRate >= 50

  return (
    <div>
      {/* Хлебные крошки */}
      <div className="flex items-center gap-2 text-[12px] text-slate-400 mb-3">
        <Link href="/surveys" className="hover:text-slate-600 transition-colors">
          Опросы
        </Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-slate-600">{survey.title}</span>
      </div>

      {/* Шапка */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <h1 className="text-[20px] font-semibold text-slate-900">
            {survey.title}
          </h1>
          {survey.status === 'active' && (
            <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">
              Активен
            </Badge>
          )}
        </div>

        {survey.status === 'active' && (
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRemindAll}
              disabled={reminderSentAll}
            >
              {reminderSentAll ? (
                <span className="text-green-600">Отправлено ✓</span>
              ) : (
                <>
                  <Bell className="w-3.5 h-3.5 mr-1.5" />
                  Напомнить всем
                </>
              )}
            </Button>

            {canEndSurvey ? (
              <Button
                variant="outline"
                size="sm"
                className="text-red-600 border-red-200 hover:bg-red-50"
                onClick={() => setEndDialogOpen(true)}
              >
                <StopCircle className="w-3.5 h-3.5 mr-1.5" />
                Завершить опрос
              </Button>
            ) : (
              <Tooltip>
                <TooltipTrigger asChild>
                  <span>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-red-300 border-red-100"
                      disabled
                    >
                      <StopCircle className="w-3.5 h-3.5 mr-1.5" />
                      Завершить опрос
                    </Button>
                  </span>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Дождитесь прохождения минимум 50%</p>
                </TooltipContent>
              </Tooltip>
            )}
          </div>
        )}
      </div>

      {/* Компактные метрики */}
      <div className="flex items-center gap-6 py-3 border-b border-slate-100 mb-6">
        <div className="flex items-center gap-2">
          <span className="text-[12px] text-slate-400">Участников</span>
          <span className="text-[13px] font-semibold text-slate-900">
            {survey.participantsTotal || 0}
          </span>
        </div>
        <div className="w-px h-3 bg-slate-200" />
        <div className="flex items-center gap-2">
          <span className="text-[12px] text-slate-400">Прошли</span>
          <span className="text-[13px] font-semibold text-emerald-600">
            {survey.participantsCompleted || 0}
          </span>
        </div>
        <div className="w-px h-3 bg-slate-200" />
        <div className="flex items-center gap-2">
          <span className="text-[12px] text-slate-400">Не прошли</span>
          <span className="text-[13px] font-semibold text-slate-900">
            {(survey.participantsTotal || 0) - (survey.participantsCompleted || 0)}
          </span>
        </div>
        <div className="w-px h-3 bg-slate-200" />
        <div className="flex items-center gap-2">
          <span className="text-[12px] text-slate-400">Прогресс</span>
          <span className="text-[13px] font-semibold text-slate-900">{completionRate}%</span>
        </div>
        {survey.deadline && (
          <>
            <div className="w-px h-3 bg-slate-200" />
            <div className="flex items-center gap-2">
              <span className="text-[12px] text-slate-400">Дедлайн</span>
              <span className="text-[13px] font-semibold text-slate-900">
                {formatDate(survey.deadline)}
              </span>
            </div>
          </>
        )}
        <div className="flex-1 relative bg-slate-100 rounded-full h-1.5 ml-4">
          <div
            className="absolute inset-y-0 left-0 bg-emerald-500 rounded-full 
                       transition-all"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>

      {/* Таблица участников */}
      <div>
        <h2 className="text-[15px] font-semibold text-slate-900 mb-4">
          Участники
        </h2>
        <ParticipantsDataTable columns={columns} data={tableData} />
      </div>

      {/* Диалог завершения опроса */}
      <Dialog open={endDialogOpen} onOpenChange={setEndDialogOpen}>
        <DialogContent className="bg-white border border-slate-200 shadow-lg">
          <DialogHeader>
            <DialogTitle className="text-slate-900 text-[16px] font-semibold">
              Завершить опрос досрочно?
            </DialogTitle>
            <DialogDescription className="text-slate-500 text-[13px]">
              Участники которые не прошли, не смогут этого сделать. Текущий охват: {completionRate}%
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEndDialogOpen(false)}>
              Отмена
            </Button>
            <Button 
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={handleEndSurvey}
            >
              Завершить
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
