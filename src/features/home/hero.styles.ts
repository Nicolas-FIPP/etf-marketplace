import { tv } from 'tailwind-variants/lite'

export const hero = tv({
  slots: {
    banner: [
      'relative mt-[101px] h-[190px] overflow-hidden rounded-3xl',
      'bg-linear-to-br from-primary/60 via-primary/20 via-60% to-primary/10',
    ],
    bubble: 'absolute size-[248px] rounded-full bg-primary/15',
    artwork: [
      'relative mt-[5px] size-[138px] shrink-0',
      'max-[413px]:-mr-2 max-[413px]:size-[min(122px,calc(100vw-238px))]',
    ],
  },
})()
