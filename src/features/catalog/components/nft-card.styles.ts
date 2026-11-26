import { tv } from 'tailwind-variants/lite'

export const nftCard = tv({
  slots: {
    art: [
      'relative grid h-[200px] overflow-hidden place-items-center rounded-3xl bg-card p-1',
      'sm:h-[300px] lg:rounded-none',
      'transition-[translate,box-shadow] duration-300 ease-out',
      'group-hover:-translate-y-1.5 group-hover:shadow-[0_18px_40px_-18px] group-hover:shadow-primary/50',
    ],
    image: [
      'aspect-square w-full max-w-[250px] rounded-2xl',
      'transition-transform duration-500 ease-out group-hover:scale-105',
    ],
    badge: [
      'absolute top-4 left-0 w-[68px] px-2 py-1.5 lg:hidden',
      'bg-primary text-sm font-medium text-primary-foreground',
    ],
    favorite: [
      'circle absolute top-3 right-2.5 size-7 not-data-[visible=true]:lg:hidden',
      'border bg-card text-primary',
    ],
    name: [
      'mt-2 truncate px-2 text-[15px] leading-5',
      'lg:mt-2.5 lg:px-0 lg:text-base lg:leading-5',
    ],
    price: [
      'px-2 text-base leading-4 font-bold text-highlight',
      'lg:mt-2 lg:px-0 lg:text-lg lg:leading-4',
    ],
    previousPrice: [
      'ml-3 font-normal whitespace-nowrap text-subtle',
      'no-underline max-sm:hidden',
    ],
  },
})()
