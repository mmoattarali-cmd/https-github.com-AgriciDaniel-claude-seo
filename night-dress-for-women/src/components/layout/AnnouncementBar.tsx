import { site } from '@/config/site'

export function AnnouncementBar() {
  return (
    <p className="bg-rosewood px-5 py-2.5 text-center text-[0.8125rem] leading-snug text-ivory">
      {site.announcement}
    </p>
  )
}
