import { tv } from 'tailwind-variants/lite'

export const mobileSheet = tv({
  slots: {
    sheet: ['relative -mx-6 -mt-8 px-6 py-8 lg:hidden', 'rounded-t-sheet bg-card'],
    rating: [
      'flex items-center gap-1 px-1.5 py-0.5',
      'rounded-full border border-primary',
      'text-sm font-medium whitespace-nowrap',
    ],
    buyBar: [
      'fixed inset-x-0 bottom-0 z-40 px-6 pt-5 pb-8',
      'rounded-t-sheet bg-card shadow-sheet',
    ],
  },
})()
