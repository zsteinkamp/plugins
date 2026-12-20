import Link from 'next/link'
import Image from 'next/image'
import Footer from '@/components/Footer'
import KnobblerSaleBanner from '@/components/KnobblerSaleBanner'
import { headers } from 'next/headers'
import SideNav from '@/components/SideNav'
import DownloadButton from '@/components/DownloadButton'
import NewsletterSignup from '@/components/NewsletterSignup'
import DocPages from '@/components/DocPages'
import TableOfContents from '@/components/TableOfContents'
import { getReleases, getSortedPluginData } from '@/lib/dataUtils'

const DOCS_HREF = '/m4l-Knobbler4/index'
const REPO_RELEASES = 'https://github.com/zsteinkamp/m4l-Knobbler4/releases'
const IOS_STORE_URL = 'https://apps.apple.com/app/knobbler/id6740183923'
const ANDROID_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.anonymous.knobblernative'

export default async function KnobblerSite() {
  // The sale banner goes straight to the store for the visitor's platform.
  // Everything that isn't Android gets the App Store: iPadOS Safari reports
  // itself as a Mac, so "not Android" is the only test that catches iPads.
  const userAgent = (await headers()).get('user-agent') ?? ''
  const saleHref = /android/i.test(userAgent)
    ? ANDROID_STORE_URL
    : IOS_STORE_URL
  const release = getReleases('m4l-Knobbler4')
  const downloadUrl: string =
    release?.assets?.[0]?.browser_download_url ?? REPO_RELEASES
  const releaseName: string | undefined = release?.name
  return (
    <div className="flex w-full">
      <div className="relative min-w-0 flex-1 bg-background text-foreground overflow-x-hidden">
        {/* Hero */}
        <section className="relative min-h-[100svh] flex flex-col items-center overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/knobbler/dual-tablets.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/55 to-background" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-transparent to-background/40" />
          </div>

          {/* Full-width shaded strip across the top of the hero */}
          <div className="relative z-10 w-full flex flex-col items-center sm:flex-row sm:items-center sm:justify-between gap-x-8 px-6 sm:px-10 bg-black/55 backdrop-blur-sm shadow-2xl">
            <DownloadButton plugin="m4l-Knobbler4" />
            <div className="sm:pt-6">
              <NewsletterSignup hideBlurb />
            </div>
          </div>
          {/* The sale banner's usual upward shift is cancelled here, and pt-8
              matches gap-6 + mb-2 below it, so it sits centered between the
              top strip and the hero card. */}
          <div className="relative z-10 flex flex-col items-center gap-6 mx-4 sm:mx-10 my-auto pt-8 pb-12">
            <KnobblerSaleBanner
              href={saleHref}
              className="sm:!translate-y-0 mb-2"
            />
            <div className="max-w-4xl px-8 py-16 sm:px-16 sm:py-20 text-center bg-black/[0.66] backdrop-blur-sm rounded-md ring-1 ring-white/10 shadow-2xl">
              <h1 className="font-heading text-5xl sm:text-7xl lg:text-8xl leading-[0.95] text-highlight mb-8">
                Mix, Launch, Sculpt
                <br />
                All in your hands.
              </h1>
              <p className="font-heading font-bold text-highlight2 text-[4rem] sm:text-[5rem] leading-none [text-shadow:0_1px_8px_rgba(0,0,0,0.9)]">
                Knobbler
              </p>
              <p className="text-highlight text-lg sm:text-2xl [text-shadow:0_1px_8px_rgba(0,0,0,0.9)] mb-6">
                for Ableton Live or Push 3 Standalone
              </p>
              <p className="text-lg sm:text-2xl text-foreground/85 max-w-3xl mx-auto leading-relaxed mb-4">
                An auto-labeling, auto-coloring, multitouch control surface for
                Ableton Live — running on the iPad, iPhone, or Android device
                you already own.
              </p>
              <p className="text-lg sm:text-2xl text-highlight max-w-3xl mx-auto leading-relaxed mb-4">
                Now with Split view, button sliders, and macro variations!
              </p>
              <p className="text-base sm:text-xl text-foreground/75 max-w-3xl mx-auto leading-relaxed mb-12">
                Five views, a tap apart. <strong>Knobbler</strong> puts
                assignable faders, buttons and X-Y pads on any parameter you can
                map, across as many named pages as you need.{' '}
                <strong>Bluhand</strong> grabs every knob on the selected
                device. <strong>Mixer</strong> covers the whole set,{' '}
                <strong>Clips</strong> launches it, and the new{' '}
                <strong>Split</strong> view puts any two of them on screen at
                once.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href={IOS_STORE_URL}
                  className="inline-flex items-center px-7 py-4 bg-highlight text-lcdbg font-heading text-xl tracking-wide rounded-sm hover:bg-highlight2 transition-colors"
                >
                  Get it on iOS
                </Link>
                <Link
                  href={ANDROID_STORE_URL}
                  className="inline-flex items-center px-7 py-4 border border-highlight2 text-highlight2 font-heading text-xl tracking-wide rounded-sm hover:bg-highlight2 hover:text-lcdbg transition-colors"
                >
                  Get it on Android
                </Link>
              </div>
              <div className="mt-6 flex flex-col items-center gap-1">
                <Link
                  href={downloadUrl}
                  className="font-heading text-base sm:text-lg text-highlight2 hover:text-highlight underline underline-offset-4 decoration-highlight2/40 hover:decoration-highlight tracking-wide"
                >
                  ↓ Download the free Max for Live device
                </Link>
                {releaseName && (
                  <span className="text-xs sm:text-sm text-foreground/55 font-heading uppercase tracking-widest">
                    Latest: {releaseName}
                  </span>
                )}
              </div>
              <div className="mt-10 text-sm text-foreground/60 font-heading uppercase tracking-[0.3em]">
                Scroll to see it in action ↓
              </div>
            </div>
          </div>
        </section>

        {/* Push 3 Standalone */}
        <section className="relative py-24 sm:py-32 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <span className="inline-flex items-center gap-2 px-3 py-1 mb-6 bg-highlight/15 border border-highlight/40 rounded-full text-highlight font-heading uppercase tracking-widest text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-highlight animate-pulse" />
                New
              </span>
              <h2 className="font-heading text-4xl sm:text-6xl text-highlight mb-6">
                Push 3 Standalone,
                <br />
                native support.
              </h2>
              <p className="text-base sm:text-xl text-foreground/85 leading-relaxed mb-4">
                Knobbler now talks directly to Ableton Push 3 in standalone mode
                — no laptop required. Bring just the Push and your tablet to the
                stage and have the whole control surface in your hands.
              </p>
              <p className="text-sm sm:text-base text-foreground/65">
                Same auto-labeling, auto-coloring, and instant feedback you get
                when running with a Live set on a computer.
              </p>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative aspect-[4/3] rounded-md overflow-hidden ring-1 ring-bghighlight shadow-2xl">
                <Image
                  src="/images/knobbler/push3-standalone.jpg"
                  alt="Knobbler running with Push 3 in standalone mode"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Split view spotlight */}
        <section className="relative py-24 sm:py-32 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <span className="inline-flex items-center gap-2 px-3 py-1 mb-6 bg-highlight/15 border border-highlight/40 rounded-full text-highlight font-heading uppercase tracking-widest text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-highlight animate-pulse" />
                New
              </span>
              <h2 className="font-heading text-4xl sm:text-6xl text-highlight mb-6">
                Split screen,
                <br />
                two views at once.
              </h2>
              <p className="text-base sm:text-xl text-foreground/85 leading-relaxed mb-4">
                The new <strong>Split</strong> view stacks any two app pages,
                one above the other — Mixer over Clips, Knobbler over Bluhand,
                whatever your set calls for. Tap the bar on either pane to
                change what it shows.
              </p>
              <p className="text-sm sm:text-base text-foreground/65">
                Launch a scene up top and ride the mixer below, or keep two
                pages of faders, buttons, and X-Y pads on screen at the same
                time.
              </p>
            </div>
            <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative w-full max-w-sm aspect-[3/4] rounded-md overflow-hidden ring-1 ring-bghighlight shadow-2xl">
                <Image
                  src="/images/knobbler/split.jpg"
                  alt="Knobbler Split view showing two app pages stacked on one screen"
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Five views showcase */}
        <section className="relative py-24 sm:py-32 px-6 sm:px-10 bg-tilebg/40">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="font-heading uppercase tracking-[0.4em] text-highlight2 text-xs sm:text-sm mb-4">
                Five views, one app
              </p>
              <h2 className="font-heading text-4xl sm:text-6xl text-highlight">
                Map it. Mix it. Launch it.
              </h2>
              <p className="mt-6 text-base sm:text-lg text-foreground/75 max-w-2xl mx-auto">
                Every view is a single tap away — and all of them are
                auto-labeled and auto-colored from your Live set.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-8 sm:gap-10">
              <figure className="group">
                <div className="relative aspect-[4/3] bg-lcdbg rounded-md overflow-hidden ring-1 ring-bghighlight shadow-xl">
                  <Image
                    src="/images/knobbler/mixer-levels.jpg"
                    alt="Fingers riding Knobbler mixer faders, with live level meters"
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="mt-5 text-center">
                  <h3 className="font-heading text-2xl sm:text-3xl text-highlight2 mb-2">
                    Mixer
                  </h3>
                  <p className="text-sm sm:text-base text-foreground/75">
                    Full-screen multi-track mixer with volume, pan, mute, solo,
                    sends, and live output meters. Swipe out a channel strip for
                    the selected track.
                  </p>
                </figcaption>
              </figure>
              <figure className="group">
                <div className="relative aspect-[4/3] bg-lcdbg rounded-md overflow-hidden ring-1 ring-bghighlight shadow-xl">
                  <Image
                    src="/images/knobbler/clips-launch.jpg"
                    alt="Launching clips from the Knobbler clip grid on an iPad, with Push 3 behind"
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover object-[center_75%] transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="mt-5 text-center">
                  <h3 className="font-heading text-2xl sm:text-3xl text-highlight2 mb-2">
                    Clips
                  </h3>
                  <p className="text-sm sm:text-base text-foreground/75">
                    Launch, record, recolor, and delete clips and scenes from a
                    grid that mirrors your Live session — with real-time playing
                    clip progress.
                  </p>
                </figcaption>
              </figure>
            </div>
            <div className="mt-8 sm:mt-10 grid sm:grid-cols-3 gap-6 sm:gap-8">
              <div className="h-full p-6 bg-lcdbg/60 rounded-md ring-1 ring-bghighlight">
                <h3 className="font-heading text-xl sm:text-2xl text-highlight2 mb-2">
                  Knobbler
                </h3>
                <p className="text-sm sm:text-base text-foreground/75">
                  Assignable faders, buttons and X-Y pads across as many named
                  pages as you need. Touch any parameter in Live to map it to
                  the next free slider — no menu diving, no manual labeling.
                </p>
              </div>
              <div className="h-full p-6 bg-lcdbg/60 rounded-md ring-1 ring-bghighlight">
                <h3 className="font-heading text-xl sm:text-2xl text-highlight2 mb-2">
                  Bluhand
                </h3>
                <p className="text-sm sm:text-base text-foreground/75">
                  Every parameter of the currently selected device, instantly,
                  with proper units (dB, ms, %). Double-tap any slider to snap
                  back to default.
                </p>
              </div>
              <div className="h-full p-6 bg-lcdbg/60 rounded-md ring-1 ring-bghighlight">
                <h3 className="font-heading text-xl sm:text-2xl text-highlight2 mb-2">
                  Split
                </h3>
                <p className="text-sm sm:text-base text-foreground/75">
                  Put any two views — Mixer, Clips, Knobbler or Bluhand — on
                  screen at once, top and bottom. Launch a scene and ride the
                  levels without switching.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What's new */}
        <section className="relative py-24 sm:py-32 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="font-heading uppercase tracking-[0.4em] text-highlight2 text-xs sm:text-sm mb-4">
                More in this release
              </p>
              <h2 className="font-heading text-4xl sm:text-6xl text-highlight">
                Buttons, variations &amp; more.
              </h2>
              <p className="mt-6 text-base sm:text-lg text-foreground/75 max-w-2xl mx-auto">
                The latest Knobbler also turns slots into buttons, puts rack
                variations on the page, and sharpens scene feedback.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              <div className="h-full p-6 bg-lcdbg/60 rounded-md ring-1 ring-bghighlight">
                <h3 className="font-heading text-xl sm:text-2xl text-highlight2 mb-2">
                  Button sliders
                </h3>
                <p className="text-sm sm:text-base text-foreground/75">
                  Turn any slot into a Momentary or Toggle button that jumps
                  between two values you set — defaulting to the
                  parameter&apos;s full range.
                </p>
              </div>
              <div className="h-full p-6 bg-lcdbg/60 rounded-md ring-1 ring-bghighlight">
                <h3 className="font-heading text-xl sm:text-2xl text-highlight2 mb-2">
                  Macro variations
                </h3>
                <p className="text-sm sm:text-base text-foreground/75">
                  Drop a rack&apos;s macro variations onto a Knobbler slot and
                  recall them straight from the page, like scene buttons for
                  your sound.
                </p>
              </div>
              <div className="h-full p-6 bg-lcdbg/60 rounded-md ring-1 ring-bghighlight">
                <h3 className="font-heading text-xl sm:text-2xl text-highlight2 mb-2">
                  Named pages &amp; Layout
                </h3>
                <p className="text-sm sm:text-base text-foreground/75">
                  Name your Knobbler pages — up to 16 per set — and drag any
                  fader, button or X-Y pad anywhere with Layout mode.
                </p>
              </div>
            </div>
            <div className="mt-10 text-center">
              <Link
                href="/m4l-Knobbler4/timeline"
                className="font-heading text-base sm:text-lg text-highlight2 hover:text-highlight underline underline-offset-4 decoration-highlight2/40 hover:decoration-highlight tracking-wide"
              >
                See the full release timeline →
              </Link>
            </div>
          </div>
        </section>

        {/* Demo video */}
        <section className="relative py-24 sm:py-32 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="font-heading uppercase tracking-[0.4em] text-highlight2 text-xs sm:text-sm mb-4">
                Sixty seconds
              </p>
              <h2 className="font-heading text-4xl sm:text-6xl text-highlight mb-4">
                See it in action.
              </h2>
              <p className="text-base sm:text-lg text-foreground/75 max-w-2xl mx-auto">
                A quick tour of what Knobbler feels like to play, mix, and
                perform with.
              </p>
            </div>

            <div className="relative aspect-video w-full bg-lcdbg rounded-md overflow-hidden shadow-2xl ring-1 ring-bghighlight">
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/zRUngy4AaFM?rel=0"
                title="Knobbler — Setup &amp; Feature Walkthrough"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-foreground/70 font-heading uppercase tracking-widest">
              <Link
                href="https://www.youtube.com/watch?v=IXMD_2z16_A"
                className="hover:text-highlight transition-colors"
              >
                5-min Setup →
              </Link>
              <Link
                href="https://www.youtube.com/watch?v=zRUngy4AaFM"
                className="hover:text-highlight transition-colors"
              >
                20-min Walkthrough →
              </Link>
              <Link
                href="https://www.youtube.com/@zsteinkamp"
                className="hover:text-highlight transition-colors"
              >
                Full channel →
              </Link>
            </div>
          </div>
        </section>

        {/* Secondary visual */}
        <section className="relative">
          <div className="relative aspect-[16/8] sm:aspect-[16/6] w-full overflow-hidden">
            <Image
              src="/images/knobbler/battle-station.jpg"
              alt="Knobbler controlling a full Ableton studio setup"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
            <div className="absolute inset-0 flex items-end sm:items-center justify-center">
              <div className="max-w-3xl px-6 sm:px-10 pb-12 sm:pb-0 text-center">
                <h3 className="font-heading text-3xl sm:text-5xl text-highlight mb-4">
                  Auto-labeled. Auto-colored. Always in sync.
                </h3>
                <p className="text-base sm:text-lg text-foreground/85">
                  Knobbler mirrors your Live set in real time — track names,
                  colors, parameters. No more squinting at a generic surface
                  wondering what fader 7 controls.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="py-24 sm:py-32 px-6 sm:px-10 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-4xl sm:text-6xl text-highlight mb-6">
              Free Max for Live device.
              <br />
              Companion app on the stores.
            </h2>
            <p className="text-base sm:text-lg text-foreground/80 mb-10">
              Drop the free Max for Live device into Ableton, install the
              companion app on your tablet or phone, and you&apos;re playing.
            </p>
            <KnobblerSaleBanner href={saleHref} className="sm:!translate-y-0 !mb-16" />
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href={DOCS_HREF}
                className="inline-flex items-center px-7 py-4 bg-highlight text-lcdbg font-heading text-xl tracking-wide rounded-sm hover:bg-highlight2 transition-colors"
              >
                Documentation &amp; Download
              </Link>
              <Link
                href="https://discord.gg/8W6VeKq5SN"
                className="inline-flex items-center px-7 py-4 border border-foreground/40 text-foreground font-heading text-xl tracking-wide rounded-sm hover:border-highlight hover:text-highlight transition-colors"
              >
                Join the Discord
              </Link>
            </div>
            <div className="mt-12 space-y-2 text-xs sm:text-sm text-foreground/55 font-heading uppercase tracking-widest">
              <p>
                Mac &amp; Windows · iOS &amp; Android · Phones &amp; Tablets
              </p>
              <p>
                Requires Live 12.4+ (Suite, or Standard + Max for Live Add-On),
                or a Push 3 Standalone.
              </p>
            </div>
          </div>
        </section>
        <div className="max-w-5xl mx-auto mt-16 px-2">
          <Footer />
        </div>
      </div>
      <SideNav>
        <h4 className="font-heading text-highlight mb-8">
          <Link href="/" className="text-highlight2">
            Home
          </Link>
        </h4>
        <h4 className="font-heading text-highlight">
          <Link href={DOCS_HREF}>Knobbler Docs</Link>
        </h4>
        <div className="mb-8">
          <DocPages plugin="m4l-Knobbler4" />
        </div>
        <h4 className="font-heading text-highlight mt-8 mb-4">Other Plugins</h4>
        <TableOfContents
          pluginData={getSortedPluginData()}
          className="max-h-screen overflow-y-auto"
        />
      </SideNav>
    </div>
  )
}
