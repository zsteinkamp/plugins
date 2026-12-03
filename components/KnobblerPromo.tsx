import Link from 'next/link'
import React, { FC } from 'react'
import { REGULAR_PRICE, SALE_PRICE, saleIsOn } from './KnobblerSaleBanner'
import NewsletterSignup from './NewsletterSignup'

interface ComponentProps {
  className?: string
  /** Side-column placements also offer the newsletter. */
  newsletter?: boolean
}
const KnobblerPromo: FC<ComponentProps> = ({
  className = '',
  newsletter = false,
}) => {
  return (
    <div className={className}>
      {newsletter && <NewsletterSignup />}
      <Link href="/m4l-Knobbler4">
        <div className="flex flex-col">
          <img
            src="/images/knobbler-promo.jpg"
            alt="Knobbler in action"
            className="not-prose min-w-32 max-w-64"
          />
          <p className="not-prose text-highlight">
            Find new creative flow in Ableton Live with <strong>Knobbler</strong> for
            iPad, iPhone, and Android.
          </p>
          {saleIsOn() && (
            <p className="not-prose text-highlight mt-1">
              Year-end sale: Lifetime for <strong>{SALE_PRICE}</strong> (was{' '}
              <s>{REGULAR_PRICE}</s>) through December 31.
            </p>
          )}
        </div>
      </Link>
    </div>
  )
}

export default KnobblerPromo
