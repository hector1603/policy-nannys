import React from 'react'

interface PolicySectionProps {
  number: string
  title: string
  children: React.ReactNode
}

export default function PolicySection({ number, title, children }: PolicySectionProps) {
  return (
    <section className="mb-6 sm:mb-10">
      <div className="flex items-start gap-2 sm:gap-3 mb-4">
        <span className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#6B4FA0] text-white flex items-center justify-center text-xs sm:text-sm font-bold">
          {number}
        </span>
        <h2 className="text-lg sm:text-xl font-bold text-[#1a1a2e] pt-0.5">{title}</h2>
      </div>
      <div className="pl-8 sm:pl-11 text-xs sm:text-base text-[#374151] leading-relaxed">
        {children}
      </div>
    </section>
  )
}

export function PolicySubItem({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-3 sm:mb-4">
      <p className="text-xs sm:text-base">
        <span className="font-semibold text-[#4A3570]">{title}:</span>{' '}
        <span>{children}</span>
      </p>
    </div>
  )
}

export function PolicyList({ items }: { items: string[] }) {
  return (
    <ul className="list-none space-y-1.5 sm:space-y-2 mb-4 text-xs sm:text-base">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2">
          <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C084E0]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function PolicyNumberedList({ items }: { items: string[] }) {
  return (
    <ol className="list-none space-y-2 sm:space-y-3 mb-4 text-xs sm:text-base">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 sm:gap-3">
          <span className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#F0EBF8] text-[#6B4FA0] flex items-center justify-center text-xs font-bold">
            {i + 1}
          </span>
          <span className="pt-0.5">{item}</span>
        </li>
      ))}
    </ol>
  )
}

interface TableRow {
  situation: string
  sanction: string
}

export function SanctionsTable({ rows }: { rows: TableRow[] }) {
  return (
    <div className="flex justify-center mb-4">
      <div className="w-full overflow-x-auto border border-[#E5D9F5] max-w-md sm:max-w-none">
        <table className="policy-table">
          <thead>
            <tr>
              <th>Situación</th>
              <th>Multa o Sanción</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                <td className="font-medium text-[#4A3570]">{row.situation}</td>
                <td>{row.sanction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
