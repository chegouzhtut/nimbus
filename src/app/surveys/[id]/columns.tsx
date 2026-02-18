"use client"

import { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export type ParticipantRow = {
  id: string
  name: string
  department: string
  deptProgress: string
  status: 'completed' | 'pending' | 'in_progress'
  completedAt: string | null
}

export const columns: ColumnDef<ParticipantRow>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="h-8 px-2 text-[12px] font-medium text-slate-500 
                   hover:text-slate-900 -ml-2"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Сотрудник
        <ArrowUpDown className="ml-1 h-3 w-3" />
      </Button>
    ),
    cell: ({ row }) => (
      <span className="text-[13px] font-medium text-slate-900">
        {row.getValue("name")}
      </span>
    ),
  },
  {
    accessorKey: "department",
    header: () => (
      <span className="text-[12px] font-medium text-slate-500">
        Отдел
      </span>
    ),
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <span className="text-[12px] text-slate-600 bg-slate-100 
                        px-2 py-0.5 rounded-md font-medium">
          {row.getValue("department")}
        </span>
        <span className="text-[11px] text-slate-400">
          {row.original.deptProgress}
        </span>
      </div>
    ),
    filterFn: (row, id, value) => {
      if (!value || value === "all") return true
      return row.getValue(id) === value
    },
  },
  {
    accessorKey: "status",
    header: () => (
      <span className="text-[12px] font-medium text-slate-500">
        Статус
      </span>
    ),
    cell: ({ row }) => {
      const status = row.getValue("status") as string
      if (status === "completed") return (
        <span className="inline-flex items-center text-[12px] 
                        font-medium text-emerald-700 bg-emerald-50 
                        px-2 py-0.5 rounded-md border border-emerald-200">
          Прошёл ✓
        </span>
      )
      if (status === "pending") return (
        <span className="inline-flex items-center text-[12px] 
                        text-slate-400 bg-slate-50 px-2 py-0.5 
                        rounded-md border border-slate-200">
          Не начал
        </span>
      )
      return (
        <span className="inline-flex items-center text-[12px] 
                        text-amber-700 bg-amber-50 px-2 py-0.5 
                        rounded-md border border-amber-200">
          В процессе
        </span>
      )
    },
    filterFn: (row, id, value) => {
      if (!value || value === "all") return true
      return row.getValue(id) === value
    },
  },
  {
    accessorKey: "completedAt",
    header: () => (
      <span className="text-[12px] font-medium text-slate-500">
        Дата прохождения
      </span>
    ),
    cell: ({ row }) => (
      <span className="text-[12px] text-slate-400">
        {row.getValue("completedAt") ?? "—"}
      </span>
    ),
  },
  {
    id: "actions",
    header: () => null,
    cell: ({ row }) => {
      if (row.original.status === "completed") return null
      return (
        <button
          onClick={() => toast.success(
            `Напоминание отправлено: ${row.original.name}`
          )}
          className="text-[12px] text-slate-400 hover:text-slate-900 
                     transition-colors px-2 py-1 rounded-md 
                     hover:bg-slate-100"
        >
          Напомнить
        </button>
      )
    },
  },
]
