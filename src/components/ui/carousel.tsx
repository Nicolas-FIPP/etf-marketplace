import { cn } from 'cn'
import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react'
import { createContext, use, useEffect, useState } from 'react'

type CarouselApi = UseEmblaCarouselType[1]
type CarouselOptions = Parameters<typeof useEmblaCarousel>[0]
type CarouselPlugins = Parameters<typeof useEmblaCarousel>[1]

interface CarouselContextValue {
  ref: UseEmblaCarouselType[0]
  api: CarouselApi
}

const CarouselContext = createContext<CarouselContextValue | null>(null)

function useCarousel() {
  const context = use(CarouselContext)
  if (!context) throw new Error('useCarousel must be used within <Carousel />')
  return context
}

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches

export function autoplay(delay: number) {
  return Autoplay({
    delay,
    active: !reducedMotion,
    stopOnInteraction: false,
    stopOnMouseEnter: true,
    stopOnFocusIn: true,
  })
}

interface CarouselProps extends React.ComponentProps<'div'> {
  opts?: CarouselOptions
  plugins?: CarouselPlugins
}

export function Carousel({ opts, plugins, className, ...props }: CarouselProps) {
  const [ref, api] = useEmblaCarousel({ duration: 28, ...opts }, plugins)

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'ArrowLeft') api?.scrollPrev()
    if (event.key === 'ArrowRight') api?.scrollNext()
  }

  return (
    <CarouselContext value={{ ref, api }}>
      <section
        aria-roledescription="carrossel"
        onKeyDownCapture={handleKeyDown}
        className={cn('relative', className)}
        {...props}
      />
    </CarouselContext>
  )
}

export function CarouselContent({ className, ...props }: React.ComponentProps<'div'>) {
  const { ref } = useCarousel()

  return (
    <div ref={ref} className="overflow-hidden">
      <div className={cn('flex touch-pan-y', className)} {...props} />
    </div>
  )
}

export function CarouselItem({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      className={cn('min-w-0 shrink-0 grow-0 basis-full', className)}
      {...props}
    />
  )
}

function useSelectedSnap(api: CarouselApi) {
  const [snap, setSnap] = useState({ selected: 0, snaps: [] as number[] })

  useEffect(() => {
    if (!api) return
    const sync = () =>
      setSnap({ selected: api.selectedScrollSnap(), snaps: api.scrollSnapList() })
    sync()
    api.on('select', sync).on('reInit', sync)
    return () => {
      api.off('select', sync).off('reInit', sync)
    }
  }, [api])

  return snap
}

interface CarouselDotsProps {
  label: (index: number) => string
  className?: string
  dotClassName: string
}

export function CarouselDots({ label, className, dotClassName }: CarouselDotsProps) {
  const { api } = useCarousel()
  const { selected, snaps } = useSelectedSnap(api)
  const names = snaps.map((_, index) => label(index))

  if (names.length < 2) return null

  return (
    <div className={cn('flex', className)}>
      {names.map((name, index) => (
        <button
          key={name}
          type="button"
          aria-label={name}
          aria-current={index === selected}
          onClick={() => api?.scrollTo(index)}
          className="group grid size-6 place-items-center"
        >
          <span
            className={cn(
              'rounded-full bg-primary/35 transition-colors duration-300 group-aria-current:bg-primary',
              dotClassName,
            )}
          />
        </button>
      ))}
    </div>
  )
}
