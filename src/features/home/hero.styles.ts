import { tv } from 'tailwind-variants/lite'

export const hero = tv({
  slots: {
    banner: [
      'relative mt-[101px] h-[190px] overflow-hidden rounded-3xl lg:hidden',
      'bg-linear-to-r from-primary/45 to-secondary/60',
    ],
    bubble: 'absolute size-[248px] rounded-full bg-primary/15',
    artwork: [
      'relative mt-[5px] size-[138px] shrink-0',
      'max-[413px]:-mr-2 max-[413px]:size-[122px]',
    ],
  },
})()
