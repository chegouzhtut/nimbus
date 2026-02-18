'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { survey360Q1Data } from '@/lib/employee-mock'

export default function PeerReviewPage({ params }: { params: { id: string; employeeId: string } }) {
  const colleague = survey360Q1Data.colleagues.find(c => c.employeeId === params.employeeId)

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <Link 
          href={`/employee/survey/${params.id}`}
          className="inline-flex items-center gap-2 text-[13px] text-muted-foreground hover:text-foreground transition-colors mb-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Вернуться к опросу
        </Link>
        <h1 className="text-lg font-semibold text-foreground">
          Оценка коллеги {colleague ? `— ${colleague.name}` : ''}
        </h1>
      </div>

      <Card className="border-border shadow-sm bg-card text-center py-12">
        <CardContent className="p-6">
          <div className="text-[48px] mb-3">👥</div>
          <h3 className="text-[16px] font-semibold text-foreground mb-2">
            Страница оценки коллеги
          </h3>
          <p className="text-[13px] text-muted-foreground">
            Эта страница будет реализована на следующем этапе
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
