import type { Metadata } from 'next'
import KnobblerSite from '@/components/KnobblerSite'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Knobbler: A Touch Control Surface for Ableton Live',
  description:
    'Knobbler turns your iPad, iPhone, or Android device into a multitouch control surface that picks up its labels and colors from your Live set.',
}

export default function KnobblerPage() {
  return <KnobblerSite />
}
