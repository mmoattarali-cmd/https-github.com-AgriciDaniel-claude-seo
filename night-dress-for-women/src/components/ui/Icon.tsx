import type { ReactNode, SVGProps } from 'react'

/** The site's own icon set, drawn on a 24px grid with one line weight. */
const paths = {
  search: <><circle cx="10.5" cy="10.5" r="6.25" /><path d="m15.2 15.2 5.05 5.05" /></>,
  account: <><circle cx="12" cy="8" r="4" /><path d="M4 20.5c1-4 4-6 8-6s7 2 8 6" /></>,
  bag: <><path d="M5 8.5h14l1 12H4z" /><path d="M8.5 11V7a3.5 3.5 0 0 1 7 0v4" /></>,
  menu: <path d="M3.5 7.5h17M3.5 16.5h17" />,
  close: <path d="m5.5 5.5 13 13M18.5 5.5l-13 13" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  eye: <><path d="M2.5 12S6 5.75 12 5.75 21.5 12 21.5 12 18 18.25 12 18.25 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="2.75" /></>,
  sleepMask: <><path d="M2.75 10.25c0-2.250 1.750-3.250 4.250-3.250h10c2.500 0 4.250 1 4.250 3.250 0 4-1.900 7-4.900 7-2.200 0-2.700-2.250-4.350-2.250s-2.150 2.250-4.350 2.250c-3 0-4.900-3-4.900-7Z" /><path d="M6 11c1 1.100 2.700 1.100 3.700 0M14.300 11c1 1.100 2.700 1.100 3.700 0" /></>,
  hanger: <path d="M10 6a2 2 0 1 1 2.600 1.900c-.4.150-.6.400-.6.800v.800L2.900 16.300a.9.9 0 0 0 .5 1.700h17.200a.9.9 0 0 0 .5-1.700L12 9.500" />,
  whatsapp: <><path d="M3.500 20.500 4.700 16.200A8.750 8.750 0 1 1 7.900 19.300Z" /><path d="M9.200 7.600c-.900.500-1.200 1.500-.800 2.600.900 2.600 2.800 4.500 5.400 5.400 1.100.400 2.100.100 2.600-.800.200-.400.100-.800-.200-1l-1.500-.900c-.300-.200-.700-.100-.900.100l-.500.600c-1.200-.500-2.300-1.600-2.900-2.900l.600-.500c.300-.200.300-.600.200-.900l-.900-1.500c-.300-.400-.700-.400-1.100-.200Z" /></>,
  message: <path d="M4 5.5h16v11h-8.5L7 20.5v-4H4z" />,
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof paths

export function Icon({ name, size = 22, ...rest }: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {paths[name]}
    </svg>
  )
}
