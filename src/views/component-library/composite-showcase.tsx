import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import AccordionDemo from '@/components/shadcn-dashboard-library/adapted/accordion/accordion-01'
import AlertPasswordDemo from '@/components/shadcn-dashboard-library/adapted/alert/alert-01'
import CarouselCustomDots from '@/components/shadcn-dashboard-library/adapted/carousel/carousel-01'
import FileUploadProgress from '@/components/shadcn-dashboard-library/adapted/progress/progress-01'
import CardSkeletonCode from '@/components/shadcn-dashboard-library/adapted/skeleton/skeleton-02'
import SpinnerDefault from '@/components/shadcn-dashboard-library/adapted/spinner/spinner-01'
import ToastComponent from '@/components/shadcn-dashboard-library/adapted/sonner/sonner-03'

export function CompositeShowcase() {
  return <Card className="border-primary/20 shadow-none"><CardHeader><CardTitle>Componentes compostos adaptados</CardTitle><p className="text-sm text-muted-foreground">Estados de conteúdo, navegação, feedback e carregamento reaproveitando os primitives locais.</p></CardHeader><CardContent className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{[
    ['Accordion 01', <AccordionDemo key="accordion" />],
    ['Alert 01', <AlertPasswordDemo key="alert" />],
    ['Carousel 01', <CarouselCustomDots key="carousel" />],
    ['Progress 01', <FileUploadProgress key="progress" />],
    ['Skeleton 02', <CardSkeletonCode key="skeleton" />],
    ['Spinner 01', <SpinnerDefault key="spinner" />],
    ['Sonner 03', <ToastComponent key="sonner" />],
  ].map(([name, component]) => <div key={name as string} className="min-w-0 space-y-2 overflow-hidden rounded-lg border border-border/60 p-3"><p className="text-xs font-medium text-muted-foreground">{name}</p>{component}</div>)}</CardContent></Card>
}
