import { currentEmployee } from '@/lib/employee-mock'

export default function EmployeeLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      {/* Header */}
      <header className="h-11 bg-white border-b border-slate-200 px-6">
        <div className="h-full flex items-center justify-between">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="text-[16px] font-bold text-slate-900">
              Nimbus HR
            </div>
            <div className="w-px h-4 bg-slate-200" />
            <div className="text-[13px] text-slate-500">
              Опросы сотрудников
            </div>
          </div>

          {/* User info */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-[13px] font-medium text-slate-900">
                {currentEmployee.name}
              </div>
              <div className="text-[11px] text-slate-500">
                {currentEmployee.role}
              </div>
            </div>
            <img
              src={currentEmployee.avatarUrl}
              alt={currentEmployee.name}
              className="w-8 h-8 rounded-full"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        {children}
      </main>
    </div>
  )
}
