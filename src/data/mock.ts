// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// NIMBUS HR — Mock Data
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// ━━━ TYPES ━━━

export type Department = 'c-level' | 'product' | 'frontend' | 'backend' | 'design' | 'sales' | 'marketing' | 'hr'
export type SurveyStatus = 'draft' | 'active' | 'completed'
export type SurveyType = 'pulse' | '360' | 'onboarding' | 'exit'
export type ParticipantStatus = 'pending' | 'in_progress' | 'completed'

export interface Employee {
  id: string
  name: string
  role: string
  department: Department
  isManager: boolean
  managerId: string | null
  avatarUrl: string
  joinDate: string
}

export interface Participant {
  employeeId: string
  status: ParticipantStatus
  completedAt: string | null
}

export interface DepartmentAnalytics {
  eNPS: number
  management: number
  jobSatisfaction: number
  communication: number
  compensation: number
  overall: number
}

export interface AIRisk {
  level: 'critical' | 'warning' | 'good'
  category: string
  score: number
  points: string[]
  department?: Department
  stats: {
    totalEmployees: number
    responded: number
    belowThreshold: number
    previousScore: number
    trend: number
  }
  topConcerns: Array<{
    text: string
    mentions: number
    quotes: string[]
  }>
  actionPlan?: {
    week1: string[]
    week2: string[]
    metrics: string[]
  }
}

export interface AIInsights {
  summary: string
  risks: AIRisk[]
  recommendation: string
}

export interface SurveyAnalytics {
  companyOverall: DepartmentAnalytics & { eNPS: number }
  eNPSBreakdown: { promoters: number; passives: number; detractors: number }
  previousPeriod: DepartmentAnalytics & { eNPS: number }
  departments: Record<Department, DepartmentAnalytics>
  aiInsights?: AIInsights
}

export interface Survey {
  id: string
  title: string
  type: SurveyType
  status: SurveyStatus
  createdAt: string
  startDate?: string
  deadline?: string
  reminderEnabled?: boolean
  participantsTotal?: number
  participantsCompleted?: number
  participants?: Participant[]
  analytics?: SurveyAnalytics
}

// Добавить после типов, перед EMPLOYEES DATA

export type QuestionType = 'scale_0_10' | 'scale_1_5' | 'text' | 'yes_no' | 'multiple_choice' | 'single_choice'

export interface Question {
  id: string
  text: string
  type: QuestionType
  required: boolean
  options?: string[] // для multiple_choice и single_choice
}

// Шаблон вопросов eNPS
export const defaultENPSQuestions: Question[] = [
  { id: 'q1', text: 'По шкале 0-10, насколько вероятно, что вы порекомендуете Nimbus как место работы?', type: 'scale_0_10', required: true },
  { id: 'q2', text: 'Что главным образом повлияло на вашу оценку?', type: 'text', required: false },
  { id: 'q3', text: 'Мой руководитель даёт мне своевременный и полезный фидбек', type: 'scale_1_5', required: false },
  { id: 'q4', text: 'Я чувствую поддержку и доверие со стороны моего руководителя', type: 'scale_1_5', required: false },
  { id: 'q5', text: 'Расскажите об опыте взаимодействия с руководителем', type: 'text', required: false },
  { id: 'q6', text: 'Моя работа позволяет мне профессионально развиваться', type: 'scale_1_5', required: false },
  { id: 'q7', text: 'Я понимаю, как мой вклад влияет на результат всей компании', type: 'scale_1_5', required: false },
  { id: 'q8', text: 'Что в вашей работе приносит наибольшее удовлетворение?', type: 'text', required: false },
  { id: 'q9', text: 'Я узнаю о важных изменениях в компании своевременно', type: 'scale_1_5', required: false },
  { id: 'q10', text: 'Решения руководства компании мне понятны и обоснованы', type: 'scale_1_5', required: false },
  { id: 'q11', text: 'Что можно улучшить в коммуникации внутри компании?', type: 'text', required: false },
  { id: 'q12', text: 'Моя компенсация соответствует моему вкладу и рыночному уровню', type: 'scale_1_5', required: false },
  { id: 'q13', text: 'Система бонусов в компании прозрачна и справедлива', type: 'scale_1_5', required: false },
  { id: 'q14', text: 'Что в системе вознаграждения вы хотели бы изменить?', type: 'text', required: false },
  { id: 'q15', text: 'Есть ли что-то важное, о чём вы хотите сообщить?', type: 'text', required: false },
]

// ━━━ EMPLOYEES DATA ━━━

export const employees: Employee[] = [
  // C-Level
  { id: 'alexey-gromov', name: 'Алексей Громов', role: 'CEO', department: 'c-level', isManager: true, managerId: null, avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alexey', joinDate: '2021-01-01' },
  { id: 'marina-sokolova', name: 'Марина Соколова', role: 'CTO', department: 'c-level', isManager: true, managerId: 'alexey-gromov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=marina', joinDate: '2021-01-15' },
  { id: 'dmitry-lebedev', name: 'Дмитрий Лебедев', role: 'CPO', department: 'c-level', isManager: true, managerId: 'alexey-gromov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dmitry', joinDate: '2021-02-01' },
  // Product
  { id: 'olga-pavlova', name: 'Ольга Павлова', role: 'Head of Product', department: 'product', isManager: true, managerId: 'dmitry-lebedev', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=olga', joinDate: '2021-03-01' },
  { id: 'ivan-chernov', name: 'Иван Чернов', role: 'Senior PM', department: 'product', isManager: false, managerId: 'olga-pavlova', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ivan', joinDate: '2021-06-01' },
  { id: 'anna-belova', name: 'Анна Белова', role: 'PM', department: 'product', isManager: false, managerId: 'olga-pavlova', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anna', joinDate: '2022-01-10' },
  { id: 'kirill-fedorov', name: 'Кирилл Фёдоров', role: 'Junior PM', department: 'product', isManager: false, managerId: 'olga-pavlova', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kirill', joinDate: '2023-03-01' },
  { id: 'svetlana-mironova', name: 'Светлана Миронова', role: 'Product Analyst', department: 'product', isManager: false, managerId: 'olga-pavlova', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=svetlana', joinDate: '2022-09-01' },
  // Frontend
  { id: 'maxim-orlov', name: 'Максим Орлов', role: 'Tech Lead', department: 'frontend', isManager: true, managerId: 'marina-sokolova', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maxim', joinDate: '2021-04-01' },
  { id: 'ekaterina-volkova', name: 'Екатерина Волкова', role: 'Senior Frontend', department: 'frontend', isManager: false, managerId: 'maxim-orlov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ekaterina', joinDate: '2021-07-01' },
  { id: 'pavel-zaitsev', name: 'Павел Зайцев', role: 'Senior Frontend', department: 'frontend', isManager: false, managerId: 'maxim-orlov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=pavel', joinDate: '2021-09-01' },
  { id: 'darya-smirnova', name: 'Дарья Смирнова', role: 'Middle Frontend', department: 'frontend', isManager: false, managerId: 'maxim-orlov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=darya', joinDate: '2022-03-01' },
  { id: 'roman-kozlov', name: 'Роман Козлов', role: 'Middle Frontend', department: 'frontend', isManager: false, managerId: 'maxim-orlov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=roman', joinDate: '2022-06-01' },
  { id: 'yulia-novikova', name: 'Юлия Новикова', role: 'Middle Frontend', department: 'frontend', isManager: false, managerId: 'maxim-orlov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=yulia', joinDate: '2022-11-01' },
  { id: 'artem-polyakov', name: 'Артём Поляков', role: 'Junior Frontend', department: 'frontend', isManager: false, managerId: 'maxim-orlov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=artem', joinDate: '2025-01-15' },
  { id: 'victoria-ershova', name: 'Виктория Ершова', role: 'Junior Frontend', department: 'frontend', isManager: false, managerId: 'maxim-orlov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=victoria', joinDate: '2024-09-01' },
  // Backend
  { id: 'sergey-titov', name: 'Сергей Титов', role: 'Tech Lead', department: 'backend', isManager: true, managerId: 'marina-sokolova', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sergey', joinDate: '2021-04-01' },
  { id: 'natalia-gromova', name: 'Наталья Громова', role: 'Senior Backend', department: 'backend', isManager: false, managerId: 'sergey-titov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=natalia', joinDate: '2021-08-01' },
  { id: 'andrey-morozov', name: 'Андрей Морозов', role: 'Senior Backend', department: 'backend', isManager: false, managerId: 'sergey-titov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=andrey', joinDate: '2022-01-01' },
  { id: 'elena-borisova', name: 'Елена Борисова', role: 'Middle Backend', department: 'backend', isManager: false, managerId: 'sergey-titov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=elena', joinDate: '2022-07-01' },
  { id: 'timur-aslanov', name: 'Тимур Асланов', role: 'Middle Backend', department: 'backend', isManager: false, managerId: 'sergey-titov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=timur', joinDate: '2023-01-01' },
  { id: 'ksenia-ryabova', name: 'Ксения Рябова', role: 'Junior Backend', department: 'backend', isManager: false, managerId: 'sergey-titov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ksenia', joinDate: '2023-06-01' },
  // Design
  { id: 'alina-krasnova', name: 'Алина Краснова', role: 'Head of Design', department: 'design', isManager: true, managerId: 'dmitry-lebedev', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alina', joinDate: '2021-05-01' },
  { id: 'igor-petrov', name: 'Игорь Петров', role: 'Senior Designer', department: 'design', isManager: false, managerId: 'alina-krasnova', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=igor', joinDate: '2021-10-01' },
  { id: 'maria-zakharova', name: 'Мария Захарова', role: 'Middle Designer', department: 'design', isManager: false, managerId: 'alina-krasnova', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mariya', joinDate: '2022-04-01' },
  { id: 'denis-frolov', name: 'Денис Фролов', role: 'Junior Designer', department: 'design', isManager: false, managerId: 'alina-krasnova', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=denis', joinDate: '2024-02-01' },
  // Sales
  { id: 'nikolay-vlasov', name: 'Николай Власов', role: 'Head of Sales', department: 'sales', isManager: true, managerId: 'alexey-gromov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=nikolay', joinDate: '2021-03-15' },
  { id: 'tatiana-kulikova', name: 'Татьяна Куликова', role: 'Senior AE', department: 'sales', isManager: false, managerId: 'nikolay-vlasov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=tatiana', joinDate: '2021-07-01' },
  { id: 'vladimir-sokolov', name: 'Владимир Соколов', role: 'Account Executive', department: 'sales', isManager: false, managerId: 'nikolay-vlasov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=vladimir', joinDate: '2022-02-01' },
  { id: 'polina-zhukova', name: 'Полина Жукова', role: 'Account Executive', department: 'sales', isManager: false, managerId: 'nikolay-vlasov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=polina', joinDate: '2022-05-01' },
  { id: 'anton-medvedev', name: 'Антон Медведев', role: 'SDR', department: 'sales', isManager: false, managerId: 'nikolay-vlasov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=anton', joinDate: '2023-01-15' },
  { id: 'olesya-baranova', name: 'Олеся Баранова', role: 'SDR', department: 'sales', isManager: false, managerId: 'nikolay-vlasov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=olesya', joinDate: '2023-04-01' },
  { id: 'gleb-sidorov', name: 'Глеб Сидоров', role: 'SDR', department: 'sales', isManager: false, managerId: 'nikolay-vlasov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=gleb', joinDate: '2023-07-01' },
  // Marketing
  { id: 'yulia-stepanova', name: 'Юлия Степанова', role: 'Head of Marketing', department: 'marketing', isManager: true, managerId: 'alexey-gromov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=yulias', joinDate: '2021-06-01' },
  { id: 'alexander-gusev', name: 'Александр Гусев', role: 'Content Manager', department: 'marketing', isManager: false, managerId: 'yulia-stepanova', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alexander', joinDate: '2022-03-01' },
  { id: 'vera-lazareva', name: 'Вера Лазарева', role: 'SMM', department: 'marketing', isManager: false, managerId: 'yulia-stepanova', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=vera', joinDate: '2022-08-01' },
  { id: 'mikhail-belyaev', name: 'Михаил Беляев', role: 'Performance Manager', department: 'marketing', isManager: false, managerId: 'yulia-stepanova', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mikhail', joinDate: '2023-02-01' },
  { id: 'sofia-panova', name: 'София Панова', role: 'Brand Designer', department: 'marketing', isManager: false, managerId: 'yulia-stepanova', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sofia', joinDate: '2023-09-01' },
  // HR
  { id: 'elena-fomina', name: 'Елена Фомина', role: 'HR Manager', department: 'hr', isManager: true, managerId: 'alexey-gromov', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=elenaf', joinDate: '2021-02-15' },
  { id: 'vladislav-novikov', name: 'Владислав Новиков', role: 'HR Generalist', department: 'hr', isManager: false, managerId: 'elena-fomina', avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=vladislav', joinDate: '2022-10-01' },
]

// ━━━ SURVEYS DATA ━━━

export const surveys: Survey[] = [
  {
    id: 'survey-q1-2025',
    title: 'Опрос вовлечённости — Q1 2025',
    type: 'pulse',
    status: 'active',
    createdAt: '2025-01-25',
    startDate: '2025-02-01',
    deadline: '2025-02-28',
    reminderEnabled: true,
    participantsTotal: 47,
    participantsCompleted: 31,
    participants: [
      // completed
      { employeeId: 'alexey-gromov', status: 'completed', completedAt: '2025-02-02' },
      { employeeId: 'marina-sokolova', status: 'completed', completedAt: '2025-02-03' },
      { employeeId: 'dmitry-lebedev', status: 'completed', completedAt: '2025-02-02' },
      { employeeId: 'olga-pavlova', status: 'completed', completedAt: '2025-02-04' },
      { employeeId: 'ivan-chernov', status: 'completed', completedAt: '2025-02-05' },
      { employeeId: 'anna-belova', status: 'completed', completedAt: '2025-02-06' },
      { employeeId: 'maxim-orlov', status: 'completed', completedAt: '2025-02-03' },
      { employeeId: 'ekaterina-volkova', status: 'completed', completedAt: '2025-02-04' },
      { employeeId: 'pavel-zaitsev', status: 'completed', completedAt: '2025-02-05' },
      { employeeId: 'darya-smirnova', status: 'completed', completedAt: '2025-02-07' },
      { employeeId: 'roman-kozlov', status: 'completed', completedAt: '2025-02-08' },
      { employeeId: 'sergey-titov', status: 'completed', completedAt: '2025-02-03' },
      { employeeId: 'natalia-gromova', status: 'completed', completedAt: '2025-02-04' },
      { employeeId: 'andrey-morozov', status: 'completed', completedAt: '2025-02-06' },
      { employeeId: 'elena-borisova', status: 'completed', completedAt: '2025-02-09' },
      { employeeId: 'alina-krasnova', status: 'completed', completedAt: '2025-02-04' },
      { employeeId: 'igor-petrov', status: 'completed', completedAt: '2025-02-05' },
      { employeeId: 'maria-zakharova', status: 'completed', completedAt: '2025-02-07' },
      { employeeId: 'nikolay-vlasov', status: 'completed', completedAt: '2025-02-02' },
      { employeeId: 'tatiana-kulikova', status: 'completed', completedAt: '2025-02-03' },
      { employeeId: 'vladimir-sokolov', status: 'completed', completedAt: '2025-02-04' },
      { employeeId: 'polina-zhukova', status: 'completed', completedAt: '2025-02-05' },
      { employeeId: 'anton-medvedev', status: 'completed', completedAt: '2025-02-06' },
      { employeeId: 'olesya-baranova', status: 'completed', completedAt: '2025-02-07' },
      { employeeId: 'gleb-sidorov', status: 'completed', completedAt: '2025-02-08' },
      { employeeId: 'yulia-stepanova', status: 'completed', completedAt: '2025-02-03' },
      { employeeId: 'alexander-gusev', status: 'completed', completedAt: '2025-02-05' },
      { employeeId: 'vera-lazareva', status: 'completed', completedAt: '2025-02-06' },
      { employeeId: 'mikhail-belyaev', status: 'completed', completedAt: '2025-02-08' },
      { employeeId: 'elena-fomina', status: 'completed', completedAt: '2025-02-02' },
      { employeeId: 'vladislav-novikov', status: 'completed', completedAt: '2025-02-04' },
      // pending
      { employeeId: 'kirill-fedorov', status: 'pending', completedAt: null },
      { employeeId: 'svetlana-mironova', status: 'pending', completedAt: null },
      { employeeId: 'yulia-novikova', status: 'pending', completedAt: null },
      { employeeId: 'artem-polyakov', status: 'pending', completedAt: null },
      { employeeId: 'victoria-ershova', status: 'pending', completedAt: null },
      { employeeId: 'timur-aslanov', status: 'pending', completedAt: null },
      { employeeId: 'ksenia-ryabova', status: 'pending', completedAt: null },
      { employeeId: 'denis-frolov', status: 'pending', completedAt: null },
      { employeeId: 'sofia-panova', status: 'pending', completedAt: null },
    ],
    analytics: {
      companyOverall: { eNPS: 34, management: 3.4, jobSatisfaction: 4.1, communication: 3.6, compensation: 2.9, overall: 3.5 },
      eNPSBreakdown: { promoters: 18, passives: 16, detractors: 10 },
      previousPeriod: { eNPS: 26, management: 3.6, jobSatisfaction: 3.8, communication: 3.6, compensation: 3.6, overall: 3.6 },
      departments: {
        'c-level': { eNPS: 9.0, management: 5.0, jobSatisfaction: 4.8, communication: 4.9, compensation: 4.5, overall: 4.8 },
        frontend:  { eNPS: 5.8, management: 2.6, jobSatisfaction: 4.1, communication: 3.0, compensation: 2.8, overall: 3.1 },
        backend:   { eNPS: 7.2, management: 3.9, jobSatisfaction: 4.0, communication: 3.7, compensation: 3.4, overall: 3.8 },
        product:   { eNPS: 7.9, management: 4.4, jobSatisfaction: 4.5, communication: 4.1, compensation: 3.6, overall: 4.2 },
        design:    { eNPS: 7.5, management: 4.2, jobSatisfaction: 4.7, communication: 3.9, compensation: 2.9, overall: 3.9 },
        sales:     { eNPS: 8.3, management: 4.6, jobSatisfaction: 3.9, communication: 3.8, compensation: 4.2, overall: 4.2 },
        marketing: { eNPS: 6.8, management: 3.6, jobSatisfaction: 4.0, communication: 3.3, compensation: 2.7, overall: 3.4 },
        hr:        { eNPS: 8.6, management: 4.9, jobSatisfaction: 4.4, communication: 4.6, compensation: 4.0, overall: 4.5 },
      },
      aiInsights: {
        summary: 'Команда Nimbus демонстрирует высокую вовлечённость в задачи и рост eNPS с +26 до +34. Два системных риска требуют внимания: напряжённость в управлении в ряде команд и неудовлетворённость компенсацией среди технических специалистов. Frontend и Design — приоритетные области для HR-интервенций.',
        risks: [
          {
            level: 'critical',
            category: 'Отношения с руководителем',
            score: 2.6,
            department: 'frontend',
            stats: {
              totalEmployees: 8,
              responded: 5,
              belowThreshold: 4,
              previousScore: 2.8,
              trend: -0.2
            },
            points: [
              'Стиль управления в Frontend описывается как закрытый и директивный — инициативы команды остаются без внимания',
              'Обратная связь воспринимается преимущественно как критика, а не инструмент развития',
              'Психологическая безопасность низкая — страх высказаться блокирует открытый диалог',
            ],
            topConcerns: [
              {
                text: 'Инициативы игнорируются',
                mentions: 3,
                quotes: [
                  'Предлагал перейти на новую архитектуру компонентов месяц назад. Ответа нет, продолжаем писать на костылях.',
                  'В code review только критика. На предложения по улучшению — молчание. Такое ощущение, что моё мнение не имеет значения.',
                  'Команда хотела попробовать новый подход к стейт-менеджменту. Тимлид сказал «мы так не делаем» без объяснений.',
                ]
              },
              {
                text: 'Фидбек только критика',
                mentions: 3,
                quotes: [
                  'В 1-on-1 обсуждаем только что я сделал не так. Про то, что получилось хорошо — ни слова.',
                  'Страшно коммитить код. Знаю, что получу комментарий в стиле «это ужасно», но не пойму почему.',
                  'После каждого ревью чувствую себя плохим разработчиком. Хотя задачи закрываю в срок и багов мало.',
                ]
              },
              {
                text: 'Страх высказаться',
                mentions: 2,
                quotes: [
                  'На митингах молчу, даже когда вижу проблему. Один раз указал на риск — был публично раскритикован.',
                  'Проще соглашаться с любым решением, чем спорить. Последний раз, когда возразил, неделю со мной не разговаривали.',
                ]
              }
            ],
            actionPlan: {
              week1: [
                'Провести анонимную встречу HR с Frontend-командой (без тимлида)',
                'Запустить 360° feedback для тимлида с фокусом на стиль управления',
                'Организовать воркшоп по психологической безопасности с внешним фасилитатором',
              ],
              week2: [
                'Коучинговая сессия для тимлида с акцентом на constructive feedback',
                'Ввести практику «thanks notes» — публичное признание вклада коллег',
                'Создать анонимный канал для предложений по улучшению процессов',
              ],
              metrics: [
                'Рост оценки «Отношения с руководителем» до 3.5+ в follow-up опросе через 6 недель',
                'Минимум 3 принятых инициативы от команды в течение месяца',
                'Снижение turnover intention с 40% до 20%',
              ]
            }
          },
          {
            level: 'critical',
            category: 'Оплата труда',
            score: 2.9,
            department: 'design',
            stats: {
              totalEmployees: 4,
              responded: 4,
              belowThreshold: 3,
              previousScore: 3.2,
              trend: -0.3
            },
            points: [
              'Большинство технических специалистов убеждены, что компенсация не соответствует рыночному уровню',
              'Система бонусов воспринимается как непрозрачная — критерии начисления непонятны',
              'Design и Frontend под риском оттока senior-специалистов',
            ],
            topConcerns: [
              {
                text: 'Зарплата ниже рынка',
                mentions: 4,
                quotes: [
                  'Знаю, что коллеги в других студиях получают на 40% больше за такую же роль. Чувствую себя недооценённым.',
                  'На собеседованиях мне предлагают +60k к текущей зарплате. Сложно отказываться.',
                  'Два года не было индексации, хотя взял на себя обязанности lead-дизайнера.',
                  'Джун в соседней компании получает как я после 3 лет опыта. Это демотивирует.',
                ]
              },
              {
                text: 'Непрозрачная система бонусов',
                mentions: 3,
                quotes: [
                  'Не понимаю, от чего зависит мой бонус. В прошлом квартале выполнил все OKR — получил 50% от обещанного.',
                  'HR говорит «зависит от результата компании», но цифры никто не показывает.',
                  'Кто-то получил годовой бонус, кто-то нет. Критерии непонятны, ощущение фаворитизма.',
                ]
              },
              {
                text: 'Риск потери senior-специалистов',
                mentions: 2,
                quotes: [
                  'Наш lead designer ходит на собеседования. Если уйдёт — проект встанет.',
                  'Три человека из команды уже обновили LinkedIn. Все ищут.',
                ]
              }
            ],
            actionPlan: {
              week1: [
                'Заказать рыночный salary benchmark у HR-консультанта',
                'Провести ревизию грейдов для Design и Tech ролей',
                'Встреча CEO с каждым senior-специалистом (retention talks)',
              ],
              week2: [
                'Презентация новой бонусной системы с прозрачными метриками',
                'Анонс плана индексации на Q2 2025',
                'Запуск программы «Golden handcuffs» для ключевых сотрудников',
              ],
              metrics: [
                'Зарплаты топ-специалистов доведены до медианы рынка',
                'Retention rate senior+ повысился с 70% до 90%',
                'NPS по компенсации вырос с 2.9 до 3.8',
              ]
            }
          },
          {
            level: 'warning',
            category: 'Коммуникация и прозрачность',
            score: 3.3,
            department: 'marketing',
            stats: {
              totalEmployees: 6,
              responded: 5,
              belowThreshold: 2,
              previousScore: 3.6,
              trend: -0.3
            },
            points: [
              'Marketing и Frontend отмечают частую смену приоритетов без объяснения причин',
              'Команды чувствуют изолированность от стратегических решений компании',
              'Негативный тренд два квартала подряд требует внимания',
            ],
            topConcerns: [
              {
                text: 'Узнаём последними',
                mentions: 3,
                quotes: [
                  'О смене positioning компании узнали из рассылки клиентам. Нас даже не предупредили.',
                  'CEO анонсировал новый продукт на конференции. Маркетинг узнал вместе с рынком.',
                  'Стратегия на квартал меняется каждые 3 недели. Мы не успеваем перестраивать кампании.',
                ]
              },
              {
                text: 'Смена приоритетов без объяснений',
                mentions: 4,
                quotes: [
                  'Вчера сказали «фокус на сегмент B». Сегодня «забудьте, делаем B2C». Почему — никто не объясняет.',
                  'Две недели готовили запуск. За день до старта отменили. Причину не назвали.',
                  'Отменяют проекты, в которые вложили месяцы работы. Обратной связи ноль.',
                  'Не понимаю логику решений. Чувствую себя винтиком без контекста.',
                ]
              }
            ]
          },
          {
            level: 'warning',
            category: 'Удовлетворённость работой',
            score: 3.9,
            department: 'sales',
            stats: {
              totalEmployees: 7,
              responded: 6,
              belowThreshold: 1,
              previousScore: 4.0,
              trend: -0.1
            },
            points: [
              'Sales отмечает усталость от однотипных задач, запрос на профессиональный рост',
              'Желание развиваться в смежные области (customer success, product management)',
            ],
            topConcerns: [
              {
                text: 'Однотипные задачи',
                mentions: 3,
                quotes: [
                  'Каждый день одно и то же: звонки, письма, CRM. Хочу чего-то нового.',
                  'Два года делаю одинаковые презентации. Нет челленджа, нет роста.',
                  'Мечтаю попробовать себя в продакт-менеджменте, но возможностей нет.',
                ]
              },
              {
                text: 'Нет карьерного роста',
                mentions: 2,
                quotes: [
                  'В отделе нет позиций выше. Дорасти можно только до team lead, но эта роль занята.',
                  'Хочу развиваться в аналитику продаж, но обучения не предлагают.',
                ]
              }
            ]
          },
        ],
        recommendation: 'Провести срочную встречу HR с Frontend-командой без тимлида. Заказать рыночный бенчмарк зарплат для технических специалистов. Рассмотреть ревизию грейдов и пересмотр бонусной системы. Зафиксировать квартальные приоритеты совместно с командами. Frontend и Design — приоритет №1 для HR-интервенций.'
      }
    }
  },
  {
    id: 'survey-onboarding-polyakov',
    title: 'Onboarding Check — Артём Поляков',
    type: 'onboarding',
    status: 'draft',
    createdAt: '2025-02-10',
    participantsTotal: 1,
    participantsCompleted: 0,
    participants: [
      { employeeId: 'artem-polyakov', status: 'pending', completedAt: null }
    ]
  },
  {
    id: 'survey-q4-2024',
    title: 'Опрос вовлечённости — Q4 2024',
    type: 'pulse',
    status: 'completed',
    createdAt: '2024-11-20',
    startDate: '2024-12-01',
    deadline: '2024-12-20',
    participantsTotal: 47,
    participantsCompleted: 43,
    analytics: {
      companyOverall: {
        eNPS: 34,
        management: 3.4,
        jobSatisfaction: 4.1,
        communication: 3.6,
        compensation: 2.9,
        overall: 3.5
      },
      eNPSBreakdown: {
        promoters: 18,
        passives: 16,
        detractors: 10
      },
      previousPeriod: {
        eNPS: 22,
        management: 3.6,
        jobSatisfaction: 3.8,
        communication: 3.6,
        compensation: 3.6,
        overall: 3.6
      },
      departments: {
        'c-level': {
          eNPS: 9.0,
          management: 5.0,
          jobSatisfaction: 4.8,
          communication: 4.9,
          compensation: 4.5,
          overall: 4.8
        },
        frontend: {
          eNPS: 5.8,
          management: 2.6,
          jobSatisfaction: 4.1,
          communication: 3.0,
          compensation: 2.8,
          overall: 3.1
        },
        backend: {
          eNPS: 7.2,
          management: 3.9,
          jobSatisfaction: 4.0,
          communication: 3.7,
          compensation: 3.4,
          overall: 3.8
        },
        product: {
          eNPS: 7.9,
          management: 4.4,
          jobSatisfaction: 4.5,
          communication: 4.1,
          compensation: 3.6,
          overall: 4.2
        },
        design: {
          eNPS: 7.5,
          management: 4.2,
          jobSatisfaction: 4.7,
          communication: 3.9,
          compensation: 2.9,
          overall: 3.9
        },
        sales: {
          eNPS: 8.3,
          management: 4.6,
          jobSatisfaction: 3.9,
          communication: 3.8,
          compensation: 4.2,
          overall: 4.2
        },
        marketing: {
          eNPS: 6.8,
          management: 3.6,
          jobSatisfaction: 4.0,
          communication: 3.3,
          compensation: 2.7,
          overall: 3.4
        },
        hr: {
          eNPS: 8.6,
          management: 4.9,
          jobSatisfaction: 4.4,
          communication: 4.6,
          compensation: 4.0,
          overall: 4.5
        }
      },
      aiInsights: {
        summary: 'Команда Nimbus демонстрирует высокую вовлечённость в задачи и рост eNPS с +26 до +34. Два системных риска требуют внимания: напряжённость в управлении в ряде команд и неудовлетворённость компенсацией среди технических специалистов. Frontend и Design — приоритетные области для HR-интервенций.',
        risks: [
          {
            level: 'critical',
            category: 'Отношения с руководителем',
            score: 2.6,
            department: 'frontend',
            stats: {
              totalEmployees: 8,
              responded: 5,
              belowThreshold: 4,
              previousScore: 2.8,
              trend: -0.2
            },
            points: [
              'Стиль управления в Frontend описывается как закрытый и директивный — инициативы команды остаются без внимания',
              'Обратная связь воспринимается преимущественно как критика, а не инструмент развития',
              'Психологическая безопасность низкая — страх высказаться блокирует открытый диалог',
            ],
            topConcerns: [
              {
                text: 'Инициативы игнорируются',
                mentions: 3,
                quotes: [
                  'Предлагал перейти на новую архитектуру компонентов месяц назад. Ответа нет, продолжаем писать на костылях.',
                  'В code review только критика. На предложения по улучшению — молчание. Такое ощущение, что моё мнение не имеет значения.',
                  'Команда хотела попробовать новый подход к стейт-менеджменту. Тимлид сказал «мы так не делаем» без объяснений.',
                ]
              },
              {
                text: 'Фидбек только критика',
                mentions: 3,
                quotes: [
                  'В 1-on-1 обсуждаем только что я сделал не так. Про то, что получилось хорошо — ни слова.',
                  'Страшно коммитить код. Знаю, что получу комментарий в стиле «это ужасно», но не пойму почему.',
                  'После каждого ревью чувствую себя плохим разработчиком. Хотя задачи закрываю в срок и багов мало.',
                ]
              },
              {
                text: 'Страх высказаться',
                mentions: 2,
                quotes: [
                  'На митингах молчу, даже когда вижу проблему. Один раз указал на риск — был публично раскритикован.',
                  'Проще соглашаться с любым решением, чем спорить. Последний раз, когда возразил, неделю со мной не разговаривали.',
                ]
              }
            ],
            actionPlan: {
              week1: [
                'Провести анонимную встречу HR с Frontend-командой (без тимлида)',
                'Запустить 360° feedback для тимлида с фокусом на стиль управления',
                'Организовать воркшоп по психологической безопасности с внешним фасилитатором',
              ],
              week2: [
                'Коучинговая сессия для тимлида с акцентом на constructive feedback',
                'Ввести практику «thanks notes» — публичное признание вклада коллег',
                'Создать анонимный канал для предложений по улучшению процессов',
              ],
              metrics: [
                'Рост оценки «Отношения с руководителем» до 3.5+ в follow-up опросе через 6 недель',
                'Минимум 3 принятых инициативы от команды в течение месяца',
                'Снижение turnover intention с 40% до 20%',
              ]
            }
          },
          {
            level: 'critical',
            category: 'Оплата труда',
            score: 2.9,
            department: 'design',
            stats: {
              totalEmployees: 4,
              responded: 4,
              belowThreshold: 3,
              previousScore: 3.2,
              trend: -0.3
            },
            points: [
              'Большинство технических специалистов убеждены, что компенсация не соответствует рыночному уровню',
              'Система бонусов воспринимается как непрозрачная — критерии начисления непонятны',
              'Design и Frontend под риском оттока senior-специалистов',
            ],
            topConcerns: [
              {
                text: 'Зарплата ниже рынка',
                mentions: 4,
                quotes: [
                  'Знаю, что коллеги в других студиях получают на 40% больше за такую же роль. Чувствую себя недооценённым.',
                  'На собеседованиях мне предлагают +60k к текущей зарплате. Сложно отказываться.',
                  'Два года не было индексации, хотя взял на себя обязанности lead-дизайнера.',
                  'Джун в соседней компании получает как я после 3 лет опыта. Это демотивирует.',
                ]
              },
              {
                text: 'Непрозрачная система бонусов',
                mentions: 3,
                quotes: [
                  'Не понимаю, от чего зависит мой бонус. В прошлом квартале выполнил все OKR — получил 50% от обещанного.',
                  'HR говорит «зависит от результата компании», но цифры никто не показывает.',
                  'Кто-то получил годовой бонус, кто-то нет. Критерии непонятны, ощущение фаворитизма.',
                ]
              },
              {
                text: 'Риск потери senior-специалистов',
                mentions: 2,
                quotes: [
                  'Наш lead designer ходит на собеседования. Если уйдёт — проект встанет.',
                  'Три человека из команды уже обновили LinkedIn. Все ищут.',
                ]
              }
            ],
            actionPlan: {
              week1: [
                'Заказать рыночный salary benchmark у HR-консультанта',
                'Провести ревизию грейдов для Design и Tech ролей',
                'Встреча CEO с каждым senior-специалистом (retention talks)',
              ],
              week2: [
                'Презентация новой бонусной системы с прозрачными метриками',
                'Анонс плана индексации на Q2 2025',
                'Запуск программы «Golden handcuffs» для ключевых сотрудников',
              ],
              metrics: [
                'Зарплаты топ-специалистов доведены до медианы рынка',
                'Retention rate senior+ повысился с 70% до 90%',
                'NPS по компенсации вырос с 2.9 до 3.8',
              ]
            }
          },
          {
            level: 'warning',
            category: 'Коммуникация и прозрачность',
            score: 3.3,
            department: 'marketing',
            stats: {
              totalEmployees: 6,
              responded: 5,
              belowThreshold: 2,
              previousScore: 3.6,
              trend: -0.3
            },
            points: [
              'Marketing и Frontend отмечают частую смену приоритетов без объяснения причин',
              'Команды чувствуют изолированность от стратегических решений компании',
              'Негативный тренд два квартала подряд требует внимания',
            ],
            topConcerns: [
              {
                text: 'Узнаём последними',
                mentions: 3,
                quotes: [
                  'О смене positioning компании узнали из рассылки клиентам. Нас даже не предупредили.',
                  'CEO анонсировал новый продукт на конференции. Маркетинг узнал вместе с рынком.',
                  'Стратегия на квартал меняется каждые 3 недели. Мы не успеваем перестраивать кампании.',
                ]
              },
              {
                text: 'Смена приоритетов без объяснений',
                mentions: 4,
                quotes: [
                  'Вчера сказали «фокус на сегмент B». Сегодня «забудьте, делаем B2C». Почему — никто не объясняет.',
                  'Две недели готовили запуск. За день до старта отменили. Причину не назвали.',
                  'Отменяют проекты, в которые вложили месяцы работы. Обратной связи ноль.',
                  'Не понимаю логику решений. Чувствую себя винтиком без контекста.',
                ]
              }
            ]
          },
          {
            level: 'warning',
            category: 'Удовлетворённость работой',
            score: 3.9,
            department: 'sales',
            stats: {
              totalEmployees: 7,
              responded: 6,
              belowThreshold: 1,
              previousScore: 4.0,
              trend: -0.1
            },
            points: [
              'Sales отмечает усталость от однотипных задач, запрос на профессиональный рост',
              'Желание развиваться в смежные области (customer success, product management)',
            ],
            topConcerns: [
              {
                text: 'Однотипные задачи',
                mentions: 3,
                quotes: [
                  'Каждый день одно и то же: звонки, письма, CRM. Хочу чего-то нового.',
                  'Два года делаю одинаковые презентации. Нет челленджа, нет роста.',
                  'Мечтаю попробовать себя в продакт-менеджменте, но возможностей нет.',
                ]
              },
              {
                text: 'Нет карьерного роста',
                mentions: 2,
                quotes: [
                  'В отделе нет позиций выше. Дорасти можно только до team lead, но эта роль занята.',
                  'Хочу развиваться в аналитику продаж, но обучения не предлагают.',
                ]
              }
            ]
          },
        ],
        recommendation: 'Провести срочную встречу HR с Frontend-командой без тимлида. Заказать рыночный бенчмарк зарплат для технических специалистов. Рассмотреть ревизию грейдов и пересмотр бонусной системы. Зафиксировать квартальные приоритеты совместно с командами. Frontend и Design — приоритет №1 для HR-интервенций.'
      }
    }
  },
  {
    id: 'survey-q3-2024',
    title: '360° Performance Review — Q3 2024',
    type: '360',
    status: 'completed',
    createdAt: '2024-08-25',
    startDate: '2024-09-01',
    deadline: '2024-09-30',
    participantsTotal: 47,
    participantsCompleted: 40,
  }
]

// ━━━ CURRENT USER ━━━

export const currentUser = employees.find(e => e.id === 'elena-fomina')!

// ━━━ DEPARTMENT INSIGHTS (AI ANALYSIS) ━━━

interface DepartmentInsight {
  overall: number
  management: {
    score: number
    status: 'critical' | 'neutral' | 'good'
    points: string[]
  }
  compensation: {
    score: number
    status: 'critical' | 'neutral' | 'good'
    points: string[]
  }
  jobSatisfaction: {
    score: number
    status: 'critical' | 'neutral' | 'good'
    points: string[]
  }
  recommendation: string
}

export const departmentInsights: Record<Department, DepartmentInsight> = {
  'c-level': {
    overall: 4.8,
    management: {
      score: 5.0,
      status: 'good' as const,
      points: [
        'Высокое стратегическое видение и прозрачность коммуникации',
        'Команда C-level демонстрирует наивысшую удовлетворённость в компании'
      ]
    },
    compensation: {
      score: 4.5,
      status: 'good' as const,
      points: ['Компенсация соответствует ожиданиям']
    },
    jobSatisfaction: {
      score: 4.8,
      status: 'good' as const,
      points: ['Высокая вовлечённость в стратегию и развитие компании']
    },
    recommendation: 'Транслировать успешные управленческие практики на уровень тимлидов.'
  },
  frontend: {
    overall: 3.3,
    management: {
      score: 2.6,
      status: 'critical' as const,
      points: [
        'Стиль управления описывается как закрытый и директивный — инициативы команды остаются без внимания',
        'Обратная связь воспринимается преимущественно как критика, а не инструмент развития',
        'Психологическая безопасность низкая — страх высказаться блокирует открытый диалог',
      ]
    },
    compensation: {
      score: 2.8,
      status: 'critical' as const,
      points: [
        'Большинство убеждены, что компенсация не соответствует рыночному уровню для их грейда',
        'Система бонусов воспринимается как непрозрачная — критерии начисления непонятны',
      ]
    },
    jobSatisfaction: { 
      score: 4.1, 
      status: 'good' as const,
      points: [
        'Высоко ценят технические задачи несмотря на управленческие трудности', 
        'Гордость за качество продукта остаётся значимым мотиватором'
      ] 
    },
    recommendation: 'Провести срочную встречу HR с командой без тимлида. Рассмотреть ревизию грейдов и рыночный бенчмарк зарплат. Frontend — приоритет №1.'
  },
  backend: {
    overall: 3.9,
    management: { 
      score: 3.9, 
      status: 'neutral' as const,
      points: [
        'Тимлид воспринимается как компетентный, но хронически перегружен', 
        'Доступность для обратной связи ограничена'
      ] 
    },
    compensation: { 
      score: 3.4, 
      status: 'neutral' as const,
      points: ['Основной запрос — прозрачные критерии карьерного роста'] 
    },
    jobSatisfaction: { 
      score: 4.0, 
      status: 'good' as const,
      points: ['Высокая удовлетворённость техническими задачами'] 
    },
    recommendation: 'Ввести еженедельные 1-on-1. Описать и опубликовать карьерные треки для Backend-инженеров.'
  },
  product: {
    overall: 4.1,
    management: { 
      score: 4.4, 
      status: 'good' as const,
      points: ['Head of Product даёт чёткие приоритеты, защищает команду от избыточных требований'] 
    },
    compensation: { 
      score: 3.6, 
      status: 'neutral' as const,
      points: ['PM-ы ощущают недооценённость вклада'] 
    },
    jobSatisfaction: { 
      score: 4.5, 
      status: 'good' as const,
      points: ['Наивысший score по работе — команда чувствует смысл и влияние решений'] 
    },
    recommendation: 'Рассмотреть product bonus-схему привязанную к метрикам. Масштабировать практики управления на другие отделы.'
  },
  design: {
    overall: 3.9,
    management: { 
      score: 4.2, 
      status: 'good' as const,
      points: [
        'Head of Design создаёт творческую и поддерживающую атмосферу', 
        'Команда ценит свободу в принятии дизайн-решений'
      ] 
    },
    compensation: { 
      score: 2.9, 
      status: 'critical' as const,
      points: [
        'Дизайнеры убеждены что их рыночная стоимость значительно выше текущей компенсации', 
        'Риск потери senior-специалиста критически высок для команды из 4 человек'
      ] 
    },
    jobSatisfaction: { 
      score: 4.7, 
      status: 'good' as const,
      points: ['Наивысший score по удовлетворённости работой в компании 🏆'] 
    },
    recommendation: 'Срочно провести market benchmark для дизайнеров. Потеря одного senior при текущем размере команды — критический риск.'
  },
  sales: {
    overall: 4.2,
    management: { 
      score: 4.6, 
      status: 'good' as const,
      points: [
        'Лучший результат по руководству в компании 🏆', 
        'Прозрачные цели, публичное признание результатов, личная поддержка'
      ] 
    },
    compensation: { 
      score: 4.2, 
      status: 'good' as const,
      points: [
        'Единственный отдел где большинство удовлетворено компенсацией', 
        'Прозрачная бонусная схема работает'
      ] 
    },
    jobSatisfaction: { 
      score: 3.9, 
      status: 'neutral' as const,
      points: ['Усталость от однотипных задач, запрос на профессиональный рост'] 
    },
    recommendation: 'Задокументировать управленческие практики Head of Sales как внутренний стандарт для компании.'
  },
  marketing: {
    overall: 3.6,
    management: { 
      score: 3.6, 
      status: 'neutral' as const,
      points: ['Частая смена приоритетов лишает команду фокуса'] 
    },
    compensation: { 
      score: 3.1, 
      status: 'neutral' as const,
      points: ['Неудовлетворённость у performance-специалистов'] 
    },
    jobSatisfaction: { 
      score: 4.0, 
      status: 'neutral' as const,
      points: ['Команда чувствует изолированность от стратегических решений'] 
    },
    recommendation: 'Зафиксировать квартальные приоритеты совместно с командой. Подключить Marketing к еженедельному company-wide синку.'
  },
  hr: {
    overall: 4.5,
    management: { 
      score: 4.9, 
      status: 'good' as const,
      points: [
        'Наивысший общий score в компании', 
        'Высокое понимание стратегии и сильные отношения с руководством'
      ] 
    },
    compensation: { 
      score: 4.0, 
      status: 'good' as const, 
      points: [] 
    },
    jobSatisfaction: { 
      score: 4.4, 
      status: 'good' as const, 
      points: [] 
    },
    recommendation: '⚠️ Результаты следует интерпретировать с осторожностью — малый размер группы (2 чел.) влияет на репрезентативность.'
  },
}
