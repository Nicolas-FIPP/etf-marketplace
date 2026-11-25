import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { useCatalogFilters } from '../use-catalog-filters'

const MIN_PRICE = 0.02
const MAX_PRICE = 12.3

const formatter = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 })

export function PriceFilter() {
  const { filters, updateFilters } = useCatalogFilters()
  const [range, setRange] = useState([
    Number(filters.minPrice ?? MIN_PRICE),
    Number(filters.maxPrice ?? MAX_PRICE),
  ])
  const [min = MIN_PRICE, max = MAX_PRICE] = range

  return (
    <fieldset>
      <legend className="text-lg font-bold">Faixa de preço</legend>
      <div className="mt-5 space-y-4 pl-3">
        <Slider
          min={MIN_PRICE}
          max={MAX_PRICE}
          step={0.01}
          value={range}
          onValueChange={setRange}
        />
        <p className="text-[15px]">
          Preço: {formatter.format(min)} - {formatter.format(max)} ETH
        </p>
        <Button
          className="font-bold"
          onClick={() =>
            updateFilters({ minPrice: min.toFixed(2), maxPrice: max.toFixed(2) })
          }
        >
          Aplicar
        </Button>
      </div>
    </fieldset>
  )
}
