'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { survey360Q1Data } from '@/lib/employee-mock'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ArrowLeft, ChevronRight, CheckCircle2 } from 'lucide-react'

function getStatusBadge(status: string) {
  if (status === 'completed') {
    return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 text-[10px] font-semibold">Завершено ✓</Badge>
  }
  if (status === 'in_progress') {
    return <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200 text-[10px] font-semibold">В процессе</Badge>
  }
  return <Badge variant="outline" className="bg-blue-50 text-blue-600 border-blue-200 text-[10px] font-semibold">Ожидает</Badge>
}

function getDepartmentLabel(dept: string) {
  const labels: Record<string, string> = {
    frontend: 'Frontend',
    backend: 'Backend',
    design: 'Design',
    product: 'Product',
    sales: 'Sales',
    marketing: 'Marketing',
    hr: 'HR',
    'c-level': 'C-Level'
  }
  return labels[dept] || dept
}

export default function EmployeeSurveyPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const surveyData = survey360Q1Data

  const progressPercent = Math.round((surveyData.completedReviews / surveyData.totalReviews) * 100)

  return (
    <div className="min-h-screen bg-[#F7F8FA] p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <Link 
            href="/employee"
            className="inline-flex items-center gap-2 text-[13px] text-slate-500 hover:text-slate-900 transition-colors mb-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Вернуться к опросам
          </Link>
          <h1 className="text-[20px] font-semibold text-slate-900">
            {surveyData.surveyTitle}
          </h1>
        </div>

        {/* Progress Card */}
        <div className="rounded-xl bg-white border border-slate-200 shadow-sm p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-[15px] font-semibold text-slate-900">Общий прогресс</h3>
                <p className="text-[13px] text-slate-500">
                  {surveyData.completedReviews} из {surveyData.totalReviews} завершено
                </p>
              </div>
              <div className="text-4xl font-bold text-purple-600">
                {progressPercent}%
              </div>
            </div>
            <Progress value={progressPercent} className="h-2" />
          </div>
        </div>

        {/* Self Review */}
        <div className={`rounded-xl bg-white border shadow-sm p-6 ${surveyData.selfReview.status === 'pending' ? 'border-purple-300 bg-purple-50' : 'border-slate-200'}`}>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="text-[15px] font-semibold text-slate-900">👤 Самооценка</h3>
                {getStatusBadge(surveyData.selfReview.status)}
              </div>
              <p className="text-[13px] text-slate-500">
                Оцените свою работу за прошедший квартал
              </p>
            </div>
            {surveyData.selfReview.status === 'pending' && (
              <Button 
                className="bg-purple-600 hover:bg-purple-700 text-white text-[12px] h-8"
                onClick={() => router.push(`/employee/survey/${params.id}/self-review`)}
              >
                Начать самооценку
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            )}
            {surveyData.selfReview.status === 'completed' && (
              <div className="flex items-center gap-2 text-[13px] text-green-700">
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  Завершено {surveyData.selfReview.completedAt && 
                    new Date(surveyData.selfReview.completedAt).toLocaleDateString('ru-RU', { 
                      day: 'numeric', 
                      month: 'short' 
                    })
                  }
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Colleagues Table */}
        <div className="rounded-xl bg-white border border-slate-200 shadow-sm p-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-[15px] font-semibold text-slate-900">Оценка коллег</h3>
              <p className="text-[13px] text-slate-500">
                Оцените работу ваших коллег из команды
              </p>
            </div>
            
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-[13px] font-medium text-slate-600 uppercase">СОТРУДНИК</TableHead>
                  <TableHead className="text-[13px] font-medium text-slate-600 uppercase">ОТДЕЛ</TableHead>
                  <TableHead className="text-[13px] font-medium text-slate-600 uppercase">СТАТУС</TableHead>
                  <TableHead className="text-right text-[13px] font-medium text-slate-600 uppercase">ДЕЙСТВИЕ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {surveyData.colleagues.map((colleague) => (
                  <TableRow key={colleague.employeeId}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img 
                          src={colleague.avatarUrl} 
                          alt={colleague.name}
                          className="h-8 w-8 rounded-full"
                        />
                        <div>
                          <div className="text-[14px] text-slate-900 font-medium">{colleague.name}</div>
                          <div className="text-[13px] text-slate-500">{colleague.role}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-[14px] text-slate-700">{getDepartmentLabel(colleague.department)}</TableCell>
                    <TableCell>{getStatusBadge(colleague.status)}</TableCell>
                    <TableCell className="text-right">
                      {colleague.status === 'pending' && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="text-[12px] h-8"
                          onClick={() => router.push(`/employee/survey/${params.id}/peer/${colleague.employeeId}`)}
                        >
                          Начать оценку
                        </Button>
                      )}
                      {colleague.status === 'completed' && (
                        <div className="flex items-center justify-end gap-1.5 text-[13px] text-green-700">
                          <CheckCircle2 className="h-4 w-4" />
                          <span>
                            {colleague.completedAt && 
                              new Date(colleague.completedAt).toLocaleDateString('ru-RU', { 
                                day: 'numeric', 
                                month: 'short' 
                              })
                            }
                          </span>
                        </div>
                      )}
                      {colleague.status === 'in_progress' && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="text-[12px] h-8"
                          onClick={() => router.push(`/employee/survey/${params.id}/peer/${colleague.employeeId}`)}
                        >
                          Продолжить
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  )
}
