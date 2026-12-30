import {
  getDataForPlugin,
  getDocMeta,
  getDocsPath,
  getReadmePath,
  getSortedPluginData,
} from '@/lib/dataUtils'
import fs from 'node:fs'
import fsp from 'node:fs/promises'
import { notFound } from 'next/navigation'
import Markdown, { Components } from 'react-markdown'
import Link from 'next/link'
import HeadingIndex from '@/components/HeadingIndex'
import { HeadingType } from '@/index'
import React, { ReactNode } from 'react'
import DocPages from '@/components/DocPages'
import DownloadButton from '@/components/DownloadButton'
import rehypeRaw from 'rehype-raw'
import remarkGfm from 'remark-gfm'
import TableOfContents from '@/components/TableOfContents'
import { Metadata } from 'next'
import PageContents from '@/components/PageContents'
import KnobblerPromo from '@/components/KnobblerPromo'
import DiscordButton from '@/components/DiscordButton'
import path from 'node:path'

export const dynamic = 'force-dynamic'

const headingId = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

// The H2s and H3s, for the sidebar. Read from the markdown, not collected while
// it renders: React finishes a long page after the sidebar, which then listed
// only the first few.
const headingsOf = (markdown: string): HeadingType[] =>
  [
    ...markdown
      .replace(/^ *(```|~~~)[\s\S]*?^ *\1/gm, '')
      .matchAll(/^(#{2,3})\s+(.+?)\s*#*\s*$/gm),
  ].map(([, hashes, text]) => {
    const title = text
      .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/[*`]/g, '')
    return { level: hashes.length, key: headingId(title), title }
  })

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>
}): Promise<Metadata> {
  const slug = (await params).slug
  const plugin = slug[0]
  const pluginData = getDataForPlugin(plugin)
  if (pluginData) {
    const docsUri = slug.slice(1).join('/')
    const meta = getDocMeta(plugin, docsUri, {
      title: pluginData.title,
      description: pluginData.description,
      image: pluginData.image,
    })
    return {
      title: meta.title,
      description: meta.description,
      openGraph: {
        title: meta.title,
        description: meta.description,
        images: meta.image,
      },
    }
  }
  return {}
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string[] }>
}) {
  const slug = (await params).slug
  const plugin = slug.shift()
  if (!plugin) {
    return <h1>Error</h1>
  }
  const docsUri = slug.join('/')
  const readmePath = getReadmePath(plugin)
  const docsPath = getDocsPath(plugin, docsUri)

  if (!fs.existsSync(docsPath) && !fs.existsSync(readmePath)) {
    return notFound()
  }

  const pluginData = getDataForPlugin(plugin)
  if (!pluginData) {
    return notFound()
  }
  let rawMarkdown = null
  let usedDocs = false
  if (fs.existsSync(docsPath)) {
    // lets just start with index
    rawMarkdown = await fsp.readFile(docsPath, 'utf-8')
    usedDocs = true
  } else {
    rawMarkdown = await fsp.readFile(readmePath, 'utf-8')
  }

  const toc = headingsOf(rawMarkdown)

  // used by H2, H3; the id is what the sidebar links to
  const withId = (
    tagName: string,
    {
      children,
    }: {
      children?: ReactNode
    }
  ) => {
    const level = Number(tagName.match(/h(\d)/)?.slice(1))
    if (level && children) {
      return React.createElement(
        tagName,
        { id: headingId(children.toString()) },
        children
      )
    } else {
      return React.createElement(tagName, {}, null)
    }
  }

  const renderers: Components = {
    h1: () => null,
    h2: (props) => withId('h2', props),
    h3: (props) => withId('h3', props),
    a: ({
      href,
      title,
      children,
    }: {
      href?: string
      title?: string
      children?: ReactNode
    }) => {
      // in-page anchors stay as-is; joining them onto the plugin root would
      // send them to the plugin's index page
      if (href && href.indexOf('http') !== 0 && href[0] !== '#') {
        href = path.join('/', plugin, href.replace(/\.md$/, ''))
      }
      return (
        <a href={href} title={title}>
          {children || null}
        </a>
      )
    },
    code: ({ children }: { children?: ReactNode }) => {
      return (
        <code className="not-prose bg-lcdbg p-2 rounded">
          {children || null}
        </code>
      )
    },
    img: (props) => {
      const { alt, title, width, height, style }: { alt?: string; title?: string; width?: string | number; height?: string | number; style?: React.CSSProperties } = {
        ...props,
      }
      let { src }: { src?: string | Blob } = {
        ...props,
      }
      if (!src) {
        return null
      }
      if (src && src.toString().indexOf('http') !== 0) {
        src = '/cache/' + plugin + (usedDocs ? '/docs/' : '/') + src
      }
      return (
        <img
          className={'markdown-image'}
          alt={alt}
          src={src.toString()}
          title={title}
          width={width}
          height={height}
          style={style}
        />
      )
    },
  }

  return (
    <PageContents
      title={pluginData.title}
      sidebar={
        <>
          {plugin !== 'm4l-Knobbler4' ? (
            <div>
              <KnobblerPromo className="mb-8" newsletter />
            </div>
          ) : null}
          <h4 className="font-heading text-highlight mb-8">
            <Link href="/" className="text-highlight2">
              Home
            </Link>
          </h4>
          {usedDocs && (
            <>
              <h4 className="font-heading text-highlight">
                <Link href={'/' + pluginData.key}>{pluginData.title}</Link>
              </h4>
              <div className="mb-8">
                <DocPages plugin={plugin} />
              </div>
            </>
          )}
          <HeadingIndex headings={toc} />
          <h4 className="font-heading text-highlight mt-8 mb-4">
            Other Plugins
          </h4>
          <TableOfContents
            pluginData={getSortedPluginData()}
            className="max-h-screen overflow-y-auto"
          />
        </>
      }
    >
      <div className="m-auto prose lg:prose-xl prose-invert px-8">
        <div className="flex flex-row">
          <div className="min-w-0 flex-grow">
            <DownloadButton plugin={plugin} />
            <DiscordButton className="" pluginData={pluginData} />
            <Markdown
              className="prose-headings:text-highlight"
              components={renderers}
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeRaw]}
            >
              {rawMarkdown}
            </Markdown>
            <DiscordButton className="" pluginData={pluginData} />
            <DownloadButton plugin={plugin} />
            <div className="mt-8">
              <KnobblerPromo className="mt-8 w-1/2" />
            </div>
          </div>
        </div>
      </div>
    </PageContents>
  )
}
