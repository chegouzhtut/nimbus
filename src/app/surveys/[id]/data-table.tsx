"use client"

import * as React from "react"
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { ParticipantRow } from "./columns"

interface DataTableProps {
  columns: ColumnDef<ParticipantRow, unknown>[]
  data: ParticipantRow[]
}

export function ParticipantsDataTable({ columns, data }: DataTableProps) {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([])

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    state: { sorting, columnFilters },
    initialState: { pagination: { pageSize: 15 } },
  })

  return (
    <div className="space-y-3">
      {/* Фильтры */}
      <div className="flex items-center gap-2">
        <input
          placeholder="Поиск по имени..."
          value={
            (table.getColumn("name")?.getFilterValue() as string) ?? ""
          }
          onChange={e =>
            table.getColumn("name")?.setFilterValue(e.target.value)
          }
          className="h-8 w-56 rounded-lg border border-slate-200 
                     bg-white px-3 text-[13px] outline-none 
                     focus:border-slate-400 
                     placeholder:text-slate-400"
        />

        <Select
          onValueChange={val =>
            table.getColumn("department")?.setFilterValue(
              val === "all" ? "" : val
            )
          }
        >
          <SelectTrigger 
            className="w-36 h-8 text-[13px] bg-white border-slate-200">
            <SelectValue placeholder="Все отделы" />
          </SelectTrigger>
          <SelectContent className="bg-white border border-slate-200 
                                    shadow-lg rounded-lg z-50">
            <SelectItem value="all">Все отделы</SelectItem>
            <SelectItem value="C-Level">C-Level</SelectItem>
            <SelectItem value="Frontend">Frontend</SelectItem>
            <SelectItem value="Backend">Backend</SelectItem>
            <SelectItem value="Product">Product</SelectItem>
            <SelectItem value="Design">Design</SelectItem>
            <SelectItem value="Sales">Sales</SelectItem>
            <SelectItem value="Marketing">Marketing</SelectItem>
            <SelectItem value="HR">HR</SelectItem>
          </SelectContent>
        </Select>

        <Select
          onValueChange={val =>
            table.getColumn("status")?.setFilterValue(
              val === "all" ? "" : val
            )
          }
        >
          <SelectTrigger 
            className="w-36 h-8 text-[13px] bg-white border-slate-200">
            <SelectValue placeholder="Все статусы" />
          </SelectTrigger>
          <SelectContent className="bg-white border border-slate-200 
                                    shadow-lg rounded-lg z-50">
            <SelectItem value="all">Все статусы</SelectItem>
            <SelectItem value="completed">Прошли</SelectItem>
            <SelectItem value="pending">Не начали</SelectItem>
            <SelectItem value="in_progress">В процессе</SelectItem>
          </SelectContent>
        </Select>

        <span className="ml-auto text-[12px] text-slate-400">
          {table.getFilteredRowModel().rows.length} из {data.length}
        </span>
      </div>

      {/* Таблица */}
      <div className="overflow-hidden rounded-lg border border-slate-200 
                      bg-white">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map(headerGroup => (
              <TableRow 
                key={headerGroup.id}
                className="border-b border-slate-100 
                           hover:bg-transparent bg-slate-50/50"
              >
                {headerGroup.headers.map(header => (
                  <TableHead 
                    key={header.id}
                    className="h-9 px-4"
                  >
                    {header.isPlaceholder ? null :
                      flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )
                    }
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map(row => (
                <TableRow
                  key={row.id}
                  className="border-b border-slate-50 
                             hover:bg-slate-50/50 transition-colors"
                >
                  {row.getVisibleCells().map(cell => (
                    <TableCell key={cell.id} className="px-4 py-2.5">
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center text-[13px] text-slate-400"
                >
                  Ничего не найдено
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Пагинация */}
      <div className="flex items-center justify-between">
        <span className="text-[12px] text-slate-400">
          Страница {table.getState().pagination.pageIndex + 1} из{" "}
          {table.getPageCount()}
        </span>
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="sm"
            className="h-7 px-2 text-[12px]"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            <ChevronLeft className="h-3 w-3" />
            Назад
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-7 px-2 text-[12px]"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Вперёд
            <ChevronRight className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </div>
  )
}
