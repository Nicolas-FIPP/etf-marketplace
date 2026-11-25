import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import type { NftPage } from '@/contracts/nft'
import { formatDecimal } from '@/lib/format'
import { useCatalogFilters } from '../use-catalog-filters'

type PriceFilterProps = NftPage['facets']['price']

export function PriceFilter({ min, max }: PriceFilterProps) {
  const { filters, updateFilters } = useCatalogFilters()
  const [range, setRange] = useState([filters.minPrice ?? min, filters.maxPrice ?? max])
  const [minPrice = min, maxPrice = max] = range

  return (
    <fieldset>
      <legend className="text-lg font-bold">Faixa de preço</legend>
      <div className="pt-3.5 pl-3">
        <Slider
          min={Number(min)}
          max={Number(max)}
          step={0.01}
          value={range.map(Number)}
          onValueChange={(values) => setRange(values.map((value) => value.toFixed(2)))}
        />
        <p className="mt-[19px] text-[15px] leading-[22px]">
          Preço: {formatDecimal(minPrice)} - {formatDecimal(maxPrice)} ETH
        </p>
        <Button
          className="mt-[11px] w-[92px] text-base font-bold"
          onClick={() => updateFilters({ minPrice, maxPrice })}
        >
          Aplicar
        </Button>
      </div>
    </fieldset>
  )
}
