import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import JsonLd from '@/components/json-ld'
import PageHero from '@/components/page-hero'
import RealScoutOfficeListings from '@/components/realscout-office-listings'
import { formatArticleDate, getMarketPost, marketPosts } from '@/lib/blog-articles'
import { buildMetadata } from '@/lib/page-metadata'
import { AGENT_NAME, PHONE_DISPLAY, PHONE_TEL } from '@/lib/site-config'
import { siteImages } from '@/lib/site-images'
import { generateArticleSchema, generatePageGraph } from '@/lib/structured-data'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return marketPosts.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getMarketPost((await params).slug)
  if (!post) return {}
  return buildMetadata({
    title: `${post.title} | ${AGENT_NAME}`,
    description: post.paragraphs[0],
    path: post.href,
    image: siteImages.golf,
  })
}

export default async function MarketPostPage({ params }: Props) {
  const post = getMarketPost((await params).slug)
  if (!post) notFound()

  return (
    <div>
      <JsonLd
        id="market-post-graph"
        data={generatePageGraph({
          pageType: 'WebPage',
          name: post.title,
          description: post.paragraphs[0],
          path: post.href,
          image: siteImages.golf,
          dateModified: post.date,
          breadcrumbs: [
            { name: 'Home', url: '/' },
            { name: 'Blog', url: '/blog' },
            { name: post.title, url: post.href },
          ],
          extra: [
            generateArticleSchema({
              headline: post.title,
              description: post.paragraphs[0],
              datePublished: post.date,
              url: post.href,
              image: siteImages.golf,
            }),
          ],
        })}
      />
      <PageHero
        image={siteImages.golf}
        title={post.title}
        subtitle={`${formatArticleDate(post.date)} · ${AGENT_NAME}`}
        breadcrumbs={[{ label: 'Blog', href: '/blog' }, { label: post.category }]}
        showOfficeListings={false}
      />
      <article className="container mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        {post.paragraphs.map((paragraph) => (
          <p key={paragraph} className="mb-4 leading-relaxed">
            {paragraph}
          </p>
        ))}
        <p className="mb-4 leading-relaxed">
          <strong>What it means for you:</strong> {post.takeaway}{' '}
          <a href={`tel:${PHONE_TEL}`} className="underline">
            {PHONE_DISPLAY}
          </a>
          .
        </p>
        <p className="mb-8 text-sm italic opacity-70">{post.sources}</p>
        <Link href="/blog" className="font-medium text-primary underline">
          All articles
        </Link>
      </article>
      <RealScoutOfficeListings />
    </div>
  )
}
