import { tv } from 'tailwind-variants/lite'

export const auth = tv({
  slots: {
    content: [
      'flex max-h-dvh flex-col gap-0 overflow-y-auto border-0 p-7 pt-20',
      'max-lg:h-dvh max-lg:max-w-none max-lg:rounded-none max-lg:bg-background',
      'lg:max-w-[500px] lg:border-b-[10px] lg:border-primary lg:bg-card',
      'lg:px-20 lg:pt-12 lg:pb-20',
    ],
    form: [
      'grid gap-3 [&_input]:h-[50px] [&_input]:rounded-lg [&_input]:px-4',
      '[&_input]:text-sm lg:[&_input]:h-10 lg:[&_input]:rounded-sm',
      '[&_input::placeholder]:text-subtle',
    ],
    submit: 'gap-[1ch] mt-7 h-[60px] w-full text-base font-bold lg:mt-3 lg:h-[45px]',
    social: 'h-10 w-full gap-3 bg-transparent text-[13px] text-muted-foreground',
  },
})()
