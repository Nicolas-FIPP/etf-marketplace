import { tv } from 'tailwind-variants/lite'

export const receipt = tv({
  slots: {
    overlay: 'bg-background',
    content: [
      'block max-h-dvh overflow-y-auto border-0 bg-card p-0 sm:max-w-[578px]',
      'rounded-none border-b-[10px] border-primary pb-[60px] [&>[data-slot=dialog-close]]:text-primary',
    ],
    meta: [
      'grid grid-cols-2 gap-4 border-y border-primary px-9 py-2.5 text-muted-foreground',
      'sm:flex sm:justify-between sm:gap-2 sm:[&>*+*]:border-l sm:[&>*+*]:border-primary sm:[&>*+*]:pl-[17px]',
    ],
    body: 'px-5 pt-5 sm:px-11',
    row: 'grid grid-cols-[1fr_auto_auto] items-center gap-3 sm:grid-cols-[1fr_auto_98px] sm:gap-11',
  },
})()
