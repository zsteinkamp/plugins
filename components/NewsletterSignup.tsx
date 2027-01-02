import React, { FC } from 'react'

// Buttondown's public embed endpoint: a plain form post, no API key and no
// client JS. The Knobbler app signs people up to the same list
// (knobbler-native/lib/newsletter.ts). The new tab shows Buttondown's result.
const ENDPOINT = 'https://buttondown.com/api/emails/embed-subscribe/knobbler'

const NewsletterSignup: FC<{
  /** Hide the one-line blurb under the heading (for tight spots). */
  hideBlurb?: boolean
}> = ({ hideBlurb = false }) => {
  return (
    <form
      action={ENDPOINT}
      method="post"
      target="_blank"
      className="not-prose mb-6 max-w-64 text-base"
    >
      <h4 className={`text-highlight ${hideBlurb ? 'mb-2' : ''}`}>
        Knobbler Newsletter
      </h4>
      {!hideBlurb && (
        <p className="mb-2">
          I&apos;ll write when there&apos;s a new feature, and share tips and
          workflows for getting more out of Knobbler.
        </p>
      )}
      <input type="hidden" name="embed" value="1" />
      <input type="hidden" name="tag" value="website" />
      <div className="flex flex-col gap-2">
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          aria-label="Email address for the Knobbler newsletter"
          className="w-full min-w-0 rounded border border-bghighlight bg-lcdbg px-2 py-1"
        />
        <button
          type="submit"
          className="rounded bg-highlight px-3 py-1 font-bold text-black"
        >
          Subscribe
        </button>
      </div>
    </form>
  )
}

export default NewsletterSignup
