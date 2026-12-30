import { allArticles, articleUrl } from '@/lib/blog-articles'
import { SITE_SHORT_NAME, SITE_URL } from '@/lib/site-config'

export const dynamic = 'force-static'

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/** 9 AM Pacific standard time on the publication date, in RFC 822 form. */
function pubDate(date: string): string {
  return new Date(`${date}T17:00:00Z`).toUTCString()
}

export function GET() {
  const items = allArticles
    .map((article) => {
      const url = escapeXml(articleUrl(article))
      return `    <item>
      <title>${escapeXml(article.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${pubDate(article.date)}</pubDate>
      <category>${escapeXml(article.category)}</category>
      <description>${escapeXml(article.summary)}</description>
    </item>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${SITE_SHORT_NAME} Blog`)}</title>
    <link>${SITE_URL}/blog</link>
    <description>Las Vegas 55+ market updates and community guides from Dr. Jan Duffy.</description>
    <language>en-us</language>
    <lastBuildDate>${pubDate(allArticles[0].date)}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>
`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, must-revalidate',
    },
  })
}
