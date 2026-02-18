// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// NIMBUS HR — Employee Mock Data (Артём Поляков)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { Employee } from '@/data/mock'

// ━━━ CURRENT EMPLOYEE ━━━

export const currentEmployee: Employee = {
  id: 'artem-polyakov',
  name: 'Артём Поляков',
  role: 'Junior Frontend',
  department: 'frontend',
  isManager: false,
  managerId: 'maxim-orlov',
  avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=artem',
  joinDate: '2025-01-15'
}

// ━━━ EMPLOYEE SURVEYS ━━━

export type EmployeeSurveyStatus = 'pending' | 'in_progress' | 'completed'

export interface EmployeeSurvey {
  id: string
  title: string
  type: 'pulse' | '360' | 'onboarding' | 'exit'
  status: EmployeeSurveyStatus
  deadline: string | null
  description: string
  estimatedTime: number // в минутах
  completedAt?: string
  totalQuestions?: number
  completedQuestions?: number
}

// Опросы для Артёма Полякова
export const employeeSurveys: EmployeeSurvey[] = [
  {
    id: 'survey_360_q1',
    title: '360° Review — Q1 2025',
    type: '360',
    status: 'pending',
    deadline: '2025-03-01',
    description: 'Оцените работу ваших коллег и получите обратную связь от команды. Анонимный опрос для развития.',
    estimatedTime: 15,
    totalQuestions: 20,
    completedQuestions: 0
  },
  {
    id: 'survey-q1-2025',
    title: 'Pulse опрос — Вовлечённость Q1',
    type: 'pulse',
    status: 'pending',
    deadline: '2025-02-28',
    description: 'Ежеквартальный опрос для оценки вовлечённости сотрудников. Ваши ответы помогут улучшить рабочую среду.',
    estimatedTime: 10,
    totalQuestions: 15,
    completedQuestions: 0
  },
  {
    id: 'survey-onboarding-polyakov',
    title: 'Onboarding Check — Артём Поляков',
    type: 'onboarding',
    status: 'pending',
    deadline: '2025-02-25',
    description: 'Расскажите о своём опыте первого месяца работы в Nimbus. Это поможет нам улучшить онбординг.',
    estimatedTime: 5,
    totalQuestions: 8,
    completedQuestions: 0
  }
]

// Флаг доступности опросов (для MVP)
export const surveyAvailability: Record<string, boolean> = {
  'survey_360_q1': true, // ✅ Готов к прохождению
  'survey-q1-2025': false, // 🚧 В разработке
  'survey-onboarding-polyakov': false // 🚧 В разработке
}

// ━━━ 360° SURVEY DATA ━━━

export type ReviewStatus = 'pending' | 'in_progress' | 'completed'

export interface ColleagueToReview {
  employeeId: string
  name: string
  role: string
  department: string
  avatarUrl: string
  status: ReviewStatus
  completedAt?: string
}

export interface Survey360Data {
  surveyId: string
  surveyTitle: string
  totalReviews: number // Всего человек для оценки (включая себя)
  completedReviews: number // Сколько завершено
  selfReview: {
    status: ReviewStatus
    completedAt?: string
  }
  colleagues: ColleagueToReview[]
}

// Данные для 360° опроса Q1 2025
export const survey360Q1Data: Survey360Data = {
  surveyId: 'survey_360_q1',
  surveyTitle: '360° Review — Q1 2025',
  totalReviews: 5, // 1 самооценка + 4 коллеги
  completedReviews: 2, // 40% прогресс
  selfReview: {
    status: 'pending'
  },
  colleagues: [
    {
      employeeId: 'ekaterina-volkova',
      name: 'Екатерина Волкова',
      role: 'Senior Frontend',
      department: 'frontend',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ekaterina',
      status: 'completed',
      completedAt: '2025-02-15'
    },
    {
      employeeId: 'darya-smirnova',
      name: 'Дарья Смирнова',
      role: 'Middle Frontend',
      department: 'frontend',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=darya',
      status: 'completed',
      completedAt: '2025-02-16'
    },
    {
      employeeId: 'roman-kozlov',
      name: 'Роман Козлов',
      role: 'Middle Frontend',
      department: 'frontend',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=roman',
      status: 'pending'
    },
    {
      employeeId: 'victoria-ershova',
      name: 'Виктория Ершова',
      role: 'Junior Frontend',
      department: 'frontend',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=victoria',
      status: 'pending'
    }
  ]
}

// ━━━ 360° QUESTIONS ━━━

export type QuestionType = 'scale_1_5' | 'text'

export interface SurveyQuestion {
  id: string
  text: string
  type: QuestionType
  required: boolean
}

// Вопросы для самооценки (раздел 4.3 BRD)
export const selfReviewQuestions: SurveyQuestion[] = [
  {
    id: 'q1',
    text: 'Я эффективно выполняю задачи и достигаю поставленных целей',
    type: 'scale_1_5',
    required: true
  },
  {
    id: 'q2',
    text: 'Я проявляю инициативу и предлагаю улучшения в работе команды',
    type: 'scale_1_5',
    required: true
  },
  {
    id: 'q3',
    text: 'Я активно помогаю коллегам и делюсь знаниями',
    type: 'scale_1_5',
    required: true
  },
  {
    id: 'q4',
    text: 'Опишите ваши главные достижения за последний квартал',
    type: 'text',
    required: false
  },
  {
    id: 'q5',
    text: 'Я открыт к обратной связи и готов развивать свои навыки',
    type: 'scale_1_5',
    required: true
  }
]

// ━━━ AI VOICE PROCESSING MOCK (раздел 5.2 BRD) ━━━

export interface AIVoiceResult {
  transcript: string
  summary: string
  sentiment: 'positive' | 'neutral' | 'negative'
  tone: string
  criticalPoints: string[]
  triggers?: {
    detected: boolean
    category: string
    followUpQuestions: string[]
  }
}

// Моковый результат AI обработки голоса Артёма (сценарий из раздела 5.2)
export const mockAIVoiceResult: AIVoiceResult = {
  transcript: 'За последний квартал я освоил React и TypeScript, помог запустить новую фичу в продакшн. Правда, честно говоря, немного разочарован зарплатой — знаю, что джуны в других компаниях получают больше. И ещё... иногда мне кажется, что руководитель не всегда прислушивается к моим идеям. Но в целом работа нравится, команда классная.',
  summary: 'Сотрудник освоил React и TypeScript, успешно запустил новую фичу. Удовлетворён работой и командой, но выражает недовольство уровнем компенсации и ощущает недостаток внимания к своим инициативам со стороны руководителя.',
  sentiment: 'neutral',
  tone: 'Смешанный (позитив + опасения)',
  criticalPoints: [
    '💰 Неудовлетворённость компенсацией (сравнение с рынком)',
    '👔 Недостаток внимания руководителя к инициативам'
  ],
  triggers: {
    detected: true,
    category: 'Компенсация + Отношения с руководителем',
    followUpQuestions: [
      'Что конкретно в общении с руководителем вы хотели бы улучшить?',
      'Есть ли что-то ещё, что влияет на вашу удовлетворённость работой?'
    ]
  }
}
