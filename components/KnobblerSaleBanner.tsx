import Link from 'next/link'

// Year-end sale. Every page that shows this renders per request
// (force-dynamic), so the banner takes itself down at midnight Pacific on
// Dec 31 with no redeploy.
export const SALE_ENDS = Date.parse('2027-01-01T08:00:00Z')
export const SALE_PRICE = '$12.99 US'
export const REGULAR_PRICE = '$19.99'
export const saleIsOn = () => Date.now() < SALE_ENDS

const SIZES = {
  large: {
    // A tilt makes the box taller than its layout box, so the vertical margin
    // keeps the corners clear of what's above and below it.
    box: 'gap-2 sm:gap-6 max-w-4xl px-5 py-4 sm:px-8 sm:py-6 my-6 sm:my-8',
    label: 'gap-2 sm:gap-3 text-base sm:text-[28px]',
    dot: 'h-3 w-3 sm:h-4 sm:w-4',
    text: 'text-2xl sm:text-[40px]',
  },
  small: {
    box: 'gap-2 sm:gap-4 max-w-2xl px-5 py-3 my-3',
    label: 'gap-2 text-sm',
    dot: 'h-2 w-2',
    text: 'text-base sm:text-lg',
  },
}

export default function KnobblerSaleBanner({
  href,
  size = 'large',
  className = '',
}: {
  href: string
  size?: keyof typeof SIZES
  className?: string
}) {
  if (!saleIsOn()) return null
  const s = SIZES[size]
  return (
    <Link
      href={href}
      className={`not-prose inline-flex flex-col sm:flex-row items-center text-center ${s.box} bg-yellow-300 hover:bg-yellow-200 transition-colors text-black rounded-md shadow-2xl ring-2 ring-yellow-100 rotate-[-5deg] sm:-translate-y-1/2 ${className}`}
    >
      <span
        className={`inline-flex shrink-0 items-center ${s.label} font-heading uppercase tracking-widest font-bold`}
      >
        <span className={`${s.dot} rounded-full bg-black animate-pulse`} />
        Year-end sale
      </span>
      <span className={`${s.text} leading-tight`}>
        Knobbler Lifetime for <strong>{SALE_PRICE}</strong>{' '}
        <span className="text-black/60">
          (was <s>{REGULAR_PRICE}</s>)
        </span>{' '}
        on iOS and Android through December 31.
      </span>
    </Link>
  )
}
