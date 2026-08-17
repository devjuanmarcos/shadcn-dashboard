// Adapted from @shadcn-dashboard/pagination-01.
// Source: https://shadcndashboard.dev/components/pagination
// License: Free / MIT with attribution.
import { useState } from 'react'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'

export default function PaginationFloatingPillAdapted() {
  const [activePage, setActivePage] = useState(2)
  return <Pagination><PaginationContent className="rounded-full border bg-background/80 p-1"><PaginationItem><PaginationPrevious href="#" onClick={(event) => { event.preventDefault(); setActivePage((page) => Math.max(1, page - 1)) }} className="rounded-full hover:bg-muted" /></PaginationItem><div className="relative mx-1 flex items-center">{Array.from({ length: 5 }, (_, index) => { const page = index + 1; const active = page === activePage; return <PaginationItem key={page} className="relative"><PaginationLink href="#" isActive={active} onClick={(event) => { event.preventDefault(); setActivePage(page) }} className={cn('relative z-10 h-9 w-9 rounded-full border-0 text-xs font-bold transition-colors', active ? 'text-primary-foreground hover:bg-transparent' : 'text-muted-foreground hover:bg-muted hover:text-foreground')}>{page}</PaginationLink>{active && <motion.div layoutId="adapted-pagination-pill" className="absolute inset-0 rounded-full bg-primary shadow-md" transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }} />}</PaginationItem> })}</div><PaginationItem><PaginationNext href="#" onClick={(event) => { event.preventDefault(); setActivePage((page) => Math.min(5, page + 1)) }} className="rounded-full hover:bg-muted" /></PaginationItem></PaginationContent></Pagination>
}
