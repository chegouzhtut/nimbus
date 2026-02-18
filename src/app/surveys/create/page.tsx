'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronLeft, ChevronRight, BarChart3, Users, UserPlus, LogOut, Plus, Check, ChevronUp, ChevronDown, Trash2, Pencil, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Switch } from '@/components/ui/switch'
import { Toggle } from '@/components/ui/toggle'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { employees, type Department, defaultENPSQuestions, type Question } from '@/data/mock'

const steps = [
  { id: 1, label: 'Основное' },
  { id: 2, label: 'Участники' },
  { id: 3, label: 'Сроки' },
  { id: 4, label: 'Вопросы' },
  { id: 5, label: 'Превью' },
]

const departmentNames: Record<Department, string> = {
  'c-level': 'C-Level',
  'product': 'Product',
  'frontend': 'Frontend',
  'backend': 'Backend',
  'design': 'Design',
  'sales': 'Sales',
  'marketing': 'Marketing',
  'hr': 'HR'
}

export default function CreateSurveyPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [visitedSteps, setVisitedSteps] = useState([1])
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'enps' as const,
    startDate: new Date().toISOString().split('T')[0],
    deadline: '',
    reminders: true
  })
  const [errors, setErrors] = useState<{ 
    title?: string
    deadline?: string
  }>({})
  const [selectedParticipants, setSelectedParticipants] = useState<string[]>([])
  const [questions, setQuestions] = useState<Question[]>(defaultENPSQuestions)
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null)
  const [editingText, setEditingText] = useState('')
  const [isAddingQuestion, setIsAddingQuestion] = useState(false)
  const [newQuestion, setNewQuestion] = useState({
    text: '',
    type: 'scale_1_5' as Question['type'],
    required: false
  })
  const [highlightedQuestionId, setHighlightedQuestionId] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Группировка сотрудников по отделам
  const departments = Object.keys(departmentNames).map(deptKey => {
    const dept = deptKey as Department
    return {
      id: dept,
      name: departmentNames[dept],
      employees: employees.filter(e => e.department === dept)
    }
  })

  // Helper функция для минимальной даты дедлайна
  const getMinDeadline = () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return tomorrow.toISOString().split('T')[0]
  }

  // Форматирование даты для превью
  const formatDate = (dateString: string) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const handleNext = () => {
    const newErrors: Record<string, string> = {}

    // Валидация для Шага 1
    if (currentStep === 1) {
      if (!formData.title.trim()) {
        newErrors.title = 'Название обязательно'
      }
    }

    // Валидация для Шага 2
    if (currentStep === 2) {
      if (selectedParticipants.length === 0) {
        newErrors.title = 'Выберите минимум одного участника'
      }
    }

    // Валидация для Шага 3
    if (currentStep === 3) {
      if (!formData.deadline) {
        newErrors.deadline = 'Выберите дедлайн'
      } else if (formData.deadline < formData.startDate) {
        newErrors.deadline = 'Дедлайн не может быть раньше даты старта'
      }
    }

    // Валидация для Шага 4
    if (currentStep === 4) {
      if (questions.length === 0) {
        newErrors.title = 'Добавьте хотя бы один вопрос'
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // Очистить ошибки
    setErrors({})

    if (currentStep < 5) {
      const nextStep = currentStep + 1
      setCurrentStep(nextStep)
      if (!visitedSteps.includes(nextStep)) {
        setVisitedSteps([...visitedSteps, nextStep])
      }
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleBreadcrumbClick = (stepId: number) => {
    if (visitedSteps.includes(stepId)) {
      setCurrentStep(stepId)
    }
  }

  // Функции для работы с участниками
  const toggleEmployee = (empId: string) => {
    setSelectedParticipants(prev =>
      prev.includes(empId)
        ? prev.filter(id => id !== empId)
        : [...prev, empId]
    )
  }

  const toggleDepartment = (deptId: Department) => {
    const dept = departments.find(d => d.id === deptId)
    if (!dept) return

    const deptEmployeeIds = dept.employees.map(e => e.id)
    const allSelected = deptEmployeeIds.every(id => selectedParticipants.includes(id))

    if (allSelected) {
      setSelectedParticipants(prev => prev.filter(id => !deptEmployeeIds.includes(id)))
    } else {
      setSelectedParticipants(prev => {
        const newIds = deptEmployeeIds.filter(id => !prev.includes(id))
        return [...prev, ...newIds]
      })
    }
  }

  const isDepartmentSelected = (deptId: Department) => {
    const dept = departments.find(d => d.id === deptId)
    if (!dept) return false
    return dept.employees.every(e => selectedParticipants.includes(e.id))
  }

  const isDepartmentIndeterminate = (deptId: Department) => {
    const dept = departments.find(d => d.id === deptId)
    if (!dept) return false
    const selected = dept.employees.filter(e => selectedParticipants.includes(e.id))
    return selected.length > 0 && selected.length < dept.employees.length
  }

  const selectAll = () => {
    setSelectedParticipants(employees.map(e => e.id))
  }

  const deselectAll = () => {
    setSelectedParticipants([])
  }

  // Функции управления вопросами
  const startEditQuestion = (id: string, text: string) => {
    setEditingQuestionId(id)
    setEditingText(text)
  }

  const saveQuestionEdit = (id: string) => {
    if (!editingText.trim()) return
    setQuestions(prev => prev.map(q => 
      q.id === id ? { ...q, text: editingText } : q
    ))
    setEditingQuestionId(null)
    setEditingText('')
  }

  const cancelEdit = () => {
    setEditingQuestionId(null)
    setEditingText('')
  }

  const changeQuestionType = (id: string, type: Question['type']) => {
    setQuestions(prev => prev.map(q => 
      q.id === id ? { ...q, type } : q
    ))
  }

  const moveQuestion = (index: number, direction: 'up' | 'down') => {
    const newQuestions = [...questions]
    const targetIndex = direction === 'up' ? index - 1 : index + 1
    const movedQuestion = newQuestions[index]
    
    ;[newQuestions[index], newQuestions[targetIndex]] = [newQuestions[targetIndex], newQuestions[index]]
    setQuestions(newQuestions)
    
    // Подсветить перемещённый вопрос
    setHighlightedQuestionId(movedQuestion.id)
    setTimeout(() => setHighlightedQuestionId(null), 800)
  }

  const deleteQuestion = (id: string) => {
    if (questions.length === 1) return
    setQuestions(prev => prev.filter(q => q.id !== id))
  }

  const toggleRequired = (id: string) => {
    setQuestions(prev => prev.map(q => 
      q.id === id ? { ...q, required: !q.required } : q
    ))
  }

  const addQuestion = () => {
    if (!newQuestion.text.trim()) return
    
    const question: Question = {
      id: `q${Date.now()}`,
      text: newQuestion.text,
      type: newQuestion.type,
      required: newQuestion.required
    }
    
    setQuestions(prev => [...prev, question])
    setNewQuestion({ text: '', type: 'scale_1_5', required: false })
    setIsAddingQuestion(false)
  }

  const cancelAddQuestion = () => {
    setNewQuestion({ text: '', type: 'scale_1_5', required: false })
    setIsAddingQuestion(false)
  }

  // Функции сохранения и запуска
  const handleSaveDraft = async () => {
    setIsSubmitting(true)
    
    // Имитация задержки
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // TODO: Сохранить в mock.ts как черновик
    // В реальности здесь будет API call
    
    // Redirect на Survey Hub, таб "Черновики"
    router.push('/surveys?tab=drafts')
  }

  const handleLaunch = async () => {
    setIsSubmitting(true)
    
    // Имитация задержки
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // TODO: Сохранить в mock.ts как активный опрос
    // В реальности здесь будет API call
    
    // Redirect на страницу активных опросов
    router.push('/surveys?tab=active')
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* HEADER - Breadcrumb */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <Breadcrumb>
            <BreadcrumbList>
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <BreadcrumbItem>
                    {step.id === currentStep ? (
                      <BreadcrumbPage>{step.label}</BreadcrumbPage>
                    ) : visitedSteps.includes(step.id) ? (
                      <BreadcrumbLink
                        onClick={() => handleBreadcrumbClick(step.id)}
                      >
                        {step.label}
                      </BreadcrumbLink>
                    ) : (
                      <span className="text-[13px] text-slate-400 font-medium">
                        {step.label}
                      </span>
                    )}
                  </BreadcrumbItem>
                  {index < steps.length - 1 && <BreadcrumbSeparator />}
                </div>
              ))}
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>

      {/* MAIN - Контент шага */}
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-6 py-8">
          {currentStep === 1 && (
            <div className="space-y-6">
              {/* Название */}
              <div>
                <Label className="text-sm font-medium text-slate-900 mb-2 block">
                  Название опроса <span className="text-red-500">*</span>
                </Label>
                <Input
                  type="text"
                  placeholder="например, Q1 2025 eNPS"
                  value={formData.title}
                  onChange={(e) => {
                    setFormData({ ...formData, title: e.target.value })
                    if (errors.title) {
                      setErrors({ ...errors, title: undefined })
                    }
                  }}
                  className={`bg-white ${errors.title ? 'border-red-500' : ''}`}
                />
                {errors.title && (
                  <p className="text-xs text-red-600 mt-1">{errors.title}</p>
                )}
              </div>

              {/* Описание */}
              <div>
                <Label className="text-sm font-medium text-slate-900 mb-2 block">
                  Описание{' '}
                  <span className="text-slate-400 font-normal">(необязательно)</span>
                </Label>
                <Textarea
                  rows={3}
                  placeholder="Краткое описание цели опроса"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>

              {/* Тип опроса */}
              <div>
                <Label className="text-sm font-medium text-slate-900 mb-3 block">
                  Тип опроса <span className="text-red-500">*</span>
                </Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* eNPS - активная */}
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, type: 'enps' })}
                    className={`rounded-xl p-6 text-left transition-all relative ${
                      formData.type === 'enps'
                        ? 'border-2 border-purple-500 bg-purple-50'
                        : 'border-2 border-slate-200 bg-white hover:border-purple-300'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div
                        className={`h-12 w-12 rounded-lg flex items-center justify-center ${
                          formData.type === 'enps'
                            ? 'bg-purple-100 text-purple-600'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        <BarChart3 className="w-6 h-6" />
                      </div>
                      {formData.type === 'enps' && (
                        <div className="w-5 h-5 bg-purple-600 rounded-full flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 mb-1">
                      eNPS опрос
                    </h3>
                    <p className="text-[13px] text-slate-600">
                      Индекс лояльности и быстрый срез настроения команды
                    </p>
                  </button>

                  {/* 360° - disabled */}
                  <div className="rounded-xl p-6 opacity-60 cursor-not-allowed bg-slate-50 border-2 border-slate-200 relative">
                    <span className="absolute right-4 top-4 rounded-full bg-slate-200 px-2 py-0.5 text-xs text-slate-600">
                      Скоро
                    </span>
                    <div className="flex items-start justify-between mb-3">
                      <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-slate-200 text-slate-500">
                        <Users className="w-6 h-6" />
                      </div>
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 mb-1">
                      360° Оценка
                    </h3>
                    <p className="text-[13px] text-slate-600">
                      Сотрудники оценивают друг друга по компетенциям
                    </p>
                  </div>

                  {/* Onboarding - disabled */}
                  <div className="rounded-xl p-6 opacity-60 cursor-not-allowed bg-slate-50 border-2 border-slate-200 relative">
                    <span className="absolute right-4 top-4 rounded-full bg-slate-200 px-2 py-0.5 text-xs text-slate-600">
                      Скоро
                    </span>
                    <div className="flex items-start justify-between mb-3">
                      <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-slate-200 text-slate-500">
                        <UserPlus className="w-6 h-6" />
                      </div>
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 mb-1">
                      Onboarding Check
                    </h3>
                    <p className="text-[13px] text-slate-600">
                      Для новых сотрудников на 30/60/90 день
                    </p>
                  </div>

                  {/* Exit Interview - disabled */}
                  <div className="rounded-xl p-6 opacity-60 cursor-not-allowed bg-slate-50 border-2 border-slate-200 relative">
                    <span className="absolute right-4 top-4 rounded-full bg-slate-200 px-2 py-0.5 text-xs text-slate-600">
                      Скоро
                    </span>
                    <div className="flex items-start justify-between mb-3">
                      <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-slate-200 text-slate-500">
                        <LogOut className="w-6 h-6" />
                      </div>
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 mb-1">
                      Exit Interview
                    </h3>
                    <p className="text-[13px] text-slate-600">
                      Для уходящих сотрудников
                    </p>
                  </div>

                  {/* Создать новый - disabled, border-dashed */}
                  <div className="rounded-xl p-6 opacity-60 cursor-not-allowed bg-slate-50 border-2 border-dashed border-slate-300 relative col-span-1 md:col-span-2">
                    <span className="absolute right-4 top-4 rounded-full bg-slate-200 px-2 py-0.5 text-xs text-slate-600">
                      Скоро
                    </span>
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-slate-200 text-slate-500">
                        <Plus className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-slate-900 mb-1">
                          Создать новый
                        </h3>
                        <p className="text-[13px] text-slate-600">
                          Настройте опрос с нуля под свои задачи
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {currentStep === 2 && (
            <div className="space-y-6">
              {/* Верхняя панель */}
              <div className="flex items-center justify-between">
                <div className="flex gap-3">
                  <Button variant="outline" onClick={selectAll} className="text-[13px]">
                    Выбрать всех
                  </Button>
                  <Button variant="outline" onClick={deselectAll} className="text-[13px]">
                    Снять всех
                  </Button>
                </div>
                
                <div className="text-sm text-slate-600">
                  Выбрано: <span className="font-semibold text-purple-600">{selectedParticipants.length}</span> из {employees.length}
                </div>
              </div>

              {/* Ошибка валидации */}
              {errors.title && currentStep === 2 && (
                <p className="text-xs text-red-600">{errors.title}</p>
              )}

              {/* Список отделов */}
              <div className="space-y-3">
                {departments.map(dept => {
                  const isSelected = isDepartmentSelected(dept.id)
                  const isIndeterminate = isDepartmentIndeterminate(dept.id)

                  return (
                    <div key={dept.id} className="rounded-xl bg-white p-4 shadow-sm border border-slate-200">
                      {/* Чекбокс отдела */}
                      <div className="flex items-center gap-3">
                        <Checkbox
                          id={`dept-${dept.id}`}
                          checked={isSelected}
                          ref={(el) => {
                            if (el) {
                              // @ts-ignore - indeterminate is valid but not in types
                              el.indeterminate = isIndeterminate
                            }
                          }}
                          onCheckedChange={() => toggleDepartment(dept.id)}
                        />
                        <Label 
                          htmlFor={`dept-${dept.id}`}
                          className="text-sm font-semibold text-slate-900 cursor-pointer flex-1"
                        >
                          {dept.name} <span className="text-slate-400 font-normal">({dept.employees.length})</span>
                        </Label>
                      </div>

                      {/* Список сотрудников */}
                      <div className="ml-7 mt-3 space-y-2">
                        {dept.employees.map(emp => (
                          <div key={emp.id} className="flex items-center gap-3">
                            <Checkbox
                              id={`emp-${emp.id}`}
                              checked={selectedParticipants.includes(emp.id)}
                              onCheckedChange={() => toggleEmployee(emp.id)}
                            />
                            <Label 
                              htmlFor={`emp-${emp.id}`}
                              className="text-[13px] text-slate-700 cursor-pointer flex-1"
                            >
                              {emp.name} <span className="text-slate-400">— {emp.role}</span>
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
          {currentStep === 3 && (
            <div className="space-y-6">
              {/* Дата старта */}
              <div>
                <Label htmlFor="startDate" className="mb-2 block text-sm font-medium text-slate-900">
                  Дата старта
                </Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.startDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                  className="bg-white"
                />
                <p className="mt-1 text-[13px] text-slate-500">
                  Опрос будет доступен с этой даты
                </p>
              </div>

              {/* Дедлайн */}
              <div>
                <Label htmlFor="deadline" className="mb-2 block text-sm font-medium text-slate-900">
                  Дедлайн <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="deadline"
                  type="date"
                  value={formData.deadline}
                  min={getMinDeadline()}
                  onChange={(e) => {
                    setFormData(prev => ({ ...prev, deadline: e.target.value }))
                    if (errors.deadline) {
                      setErrors(prev => {
                        const newErrors = { ...prev }
                        delete newErrors.deadline
                        return newErrors
                      })
                    }
                  }}
                  className={`bg-white ${errors.deadline ? 'border-red-500' : ''}`}
                />
                {errors.deadline && (
                  <p className="mt-1 text-xs text-red-600">{errors.deadline}</p>
                )}
                {!errors.deadline && (
                  <p className="mt-1 text-[13px] text-slate-500">
                    Последний день для заполнения опроса
                  </p>
                )}
              </div>

              {/* Автоматические напоминания */}
              <div className="rounded-xl bg-white p-6 shadow-sm border border-slate-200">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <Label htmlFor="reminders" className="text-sm font-semibold text-slate-900 cursor-pointer block">
                      Автоматические напоминания
                    </Label>
                    <p className="mt-1 text-[13px] text-slate-600">
                      За 3 дня и за 1 день до дедлайна
                    </p>
                  </div>
                  <Switch
                    id="reminders"
                    checked={formData.reminders}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, reminders: checked }))}
                  />
                </div>
              </div>
            </div>
          )}
          {currentStep === 4 && (
            <div className="space-y-4">
              {/* Список существующих вопросов */}
              {questions.map((q, index) => (
                <div 
                  key={q.id} 
                  className={`
                    rounded-xl bg-white p-6 shadow-sm border border-slate-200
                    transition-all duration-300
                    ${highlightedQuestionId === q.id ? 'ring-2 ring-purple-500 scale-[1.02]' : ''}
                  `}
                >
                  {/* Верхняя часть: левая зона с контентом + правая зона с кнопками */}
                  <div className="flex items-start gap-4">
                    {/* Левая часть: номер, бейдж, текст */}
                    <div className="flex-1 min-w-0">
                      {/* Номер + бейдж + Toggle */}
                      <div className="mb-2 flex items-center gap-2">
                        <span className="text-xs font-semibold text-slate-400">Q{index + 1}</span>
                        
                        {/* Toggle для обязательности */}
                        <Toggle
                          pressed={q.required}
                          onPressedChange={() => toggleRequired(q.id)}
                          size="sm"
                          variant="outline"
                          className={cn(
                            "h-6 text-xs font-medium",
                            q.required 
                              ? 'bg-purple-100 text-purple-700 border-purple-200 hover:bg-purple-200' 
                              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                          )}
                        >
                          {q.required ? 'Обязательный' : 'Необязательный'}
                        </Toggle>
                      </div>

                      {/* Текст вопроса ИЛИ поле редактирования */}
                      {editingQuestionId === q.id ? (
                        <div className="space-y-2">
                          <Textarea
                            value={editingText}
                            onChange={(e) => setEditingText(e.target.value)}
                            rows={3}
                            className="bg-white"
                          />
                          <div className="flex gap-2">
                            <Button size="sm" onClick={() => saveQuestionEdit(q.id)}>
                              Сохранить
                            </Button>
                            <Button size="sm" variant="outline" onClick={cancelEdit}>
                              Отменить
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <p className="text-sm text-slate-900">{q.text}</p>
                      )}

                      {/* Тип вопроса */}
                      <div className="mt-3">
                        <Select
                          value={q.type}
                          onValueChange={(value) => changeQuestionType(q.id, value as Question['type'])}
                        >
                          <SelectTrigger className="w-48 bg-white text-[13px]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="scale_0_10">Шкала 0-10</SelectItem>
                            <SelectItem value="scale_1_5">Шкала 1-5</SelectItem>
                            <SelectItem value="text">Открытый текст</SelectItem>
                            <SelectItem value="yes_no">Да/Нет</SelectItem>
                            <SelectItem value="multiple_choice">Множественный выбор</SelectItem>
                            <SelectItem value="single_choice">Одиночный выбор</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Правая часть: ВСЕ кнопки в одной группе */}
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <Button size="sm" variant="ghost" onClick={() => startEditQuestion(q.id, q.text)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => moveQuestion(index, 'up')} disabled={index === 0}>
                        <ChevronUp className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => moveQuestion(index, 'down')} disabled={index === questions.length - 1}>
                        <ChevronDown className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => deleteQuestion(q.id)} disabled={questions.length === 1}>
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Кнопка добавить вопрос / Форма добавления */}
              {!isAddingQuestion ? (
                <button
                  onClick={() => setIsAddingQuestion(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 p-6 text-sm font-medium text-slate-600 hover:border-purple-500 hover:text-purple-600 transition-colors"
                >
                  <Plus className="h-5 w-5" />
                  Добавить вопрос
                </button>
              ) : (
                <div className="rounded-xl bg-white p-6 shadow-sm border border-slate-200 space-y-4">
                  <h3 className="text-sm font-semibold text-slate-900">Новый вопрос</h3>
                  
                  {/* Текст вопроса */}
                  <div>
                    <Label htmlFor="newQuestionText" className="mb-2 block">Текст вопроса</Label>
                    <Textarea
                      id="newQuestionText"
                      value={newQuestion.text}
                      onChange={(e) => setNewQuestion(prev => ({ ...prev, text: e.target.value }))}
                      rows={3}
                      className="bg-white"
                      placeholder="Введите вопрос"
                    />
                  </div>

                  {/* Тип вопроса */}
                  <div>
                    <Label className="mb-2 block">Тип ответа</Label>
                    <Select
                      value={newQuestion.type}
                      onValueChange={(value) => setNewQuestion(prev => ({ ...prev, type: value as Question['type'] }))}
                    >
                      <SelectTrigger className="bg-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="scale_0_10">Шкала 0-10</SelectItem>
                        <SelectItem value="scale_1_5">Шкала 1-5</SelectItem>
                        <SelectItem value="text">Открытый текст</SelectItem>
                        <SelectItem value="yes_no">Да/Нет</SelectItem>
                        <SelectItem value="multiple_choice">Множественный выбор</SelectItem>
                        <SelectItem value="single_choice">Одиночный выбор</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Чекбокс обязательности */}
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="newQuestionRequired"
                      checked={newQuestion.required}
                      onCheckedChange={(checked) => setNewQuestion(prev => ({ ...prev, required: !!checked }))}
                    />
                    <Label htmlFor="newQuestionRequired" className="text-xs cursor-pointer">
                      Сделать обязательным
                    </Label>
                  </div>

                  {/* Кнопки */}
                  <div className="flex gap-3">
                    <Button onClick={addQuestion} className="bg-purple-600 hover:bg-purple-700 text-white">
                      Добавить вопрос
                    </Button>
                    <Button variant="outline" onClick={cancelAddQuestion}>
                      Отменить
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}
          {currentStep === 5 && (
            <div className="space-y-6">
              {/* Заголовок */}
              <h2 className="text-lg font-semibold text-slate-900">Проверьте данные перед запуском</h2>

              {/* Итоговая карточка */}
              <div className="rounded-xl bg-white p-8 shadow-sm border border-slate-200">
                <div className="space-y-4">
                  {/* Название */}
                  <div className="flex justify-between border-b border-slate-100 pb-3">
                    <span className="text-sm text-slate-600">Название</span>
                    <span className="text-sm font-medium text-slate-900">{formData.title}</span>
                  </div>

                  {/* Тип */}
                  <div className="flex justify-between border-b border-slate-100 pb-3">
                    <span className="text-sm text-slate-600">Тип</span>
                    <span className="text-sm font-medium text-slate-900">eNPS опрос</span>
                  </div>

                  {/* Участников */}
                  <div className="flex justify-between border-b border-slate-100 pb-3">
                    <span className="text-sm text-slate-600">Участников</span>
                    <span className="text-sm font-medium text-slate-900">
                      {selectedParticipants.length} из {employees.length}
                    </span>
                  </div>

                  {/* Период */}
                  <div className="flex justify-between border-b border-slate-100 pb-3">
                    <span className="text-sm text-slate-600">Период</span>
                    <span className="text-sm font-medium text-slate-900">
                      {formatDate(formData.startDate)} — {formatDate(formData.deadline)}
                    </span>
                  </div>

                  {/* Вопросов */}
                  <div className="flex justify-between border-b border-slate-100 pb-3">
                    <span className="text-sm text-slate-600">Вопросов</span>
                    <span className="text-sm font-medium text-slate-900">{questions.length}</span>
                  </div>

                  {/* Напоминания */}
                  <div className="flex justify-between pb-3">
                    <span className="text-sm text-slate-600">Напоминания</span>
                    <span className="text-sm font-medium text-slate-900">
                      {formData.reminders ? 'Включены' : 'Выключены'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Кнопки действий */}
              <div className="flex gap-4">
                <Button
                  variant="outline"
                  onClick={handleSaveDraft}
                  disabled={isSubmitting}
                  className="flex-1 text-[13px]"
                >
                  {isSubmitting ? 'Сохранение...' : 'Сохранить черновик'}
                </Button>
                
                <Button
                  onClick={handleLaunch}
                  disabled={isSubmitting}
                  className="flex-1 bg-purple-600 hover:bg-purple-700 text-white text-[13px]"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Запуск...
                    </span>
                  ) : (
                    'Запустить сейчас'
                  )}
                </Button>
              </div>
            </div>
          )}

          {/* Кнопки навигации */}
          <div className="mt-8 flex items-center justify-between">
            <div>
              {currentStep > 1 && (
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStep === 5 && isSubmitting}
                  className="text-[13px]"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Назад
                </Button>
              )}
            </div>
            <div>
              {currentStep < 5 && (
                <Button
                  onClick={handleNext}
                  className="bg-purple-600 hover:bg-purple-700 text-white text-[13px]"
                >
                  Далее
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
