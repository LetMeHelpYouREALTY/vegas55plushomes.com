import { SITE_URL } from '@/lib/site-config'

/**
 * Single list of blog articles. The /blog page, the article pages, the sitemap
 * and /feed.xml all read from here, so a new article is one new entry.
 *
 * `summary` is shown on /blog, in search results and in the feed. The feed's
 * summary is also what gets shared to social pages, so write it as plain text
 * that makes sense on its own, with no brackets or symbols.
 */
export interface BlogArticle {
  title: string
  /** Publication date, YYYY-MM-DD. */
  date: string
  summary: string
  category: string
  /** Page the article opens on. */
  href: string
}

export interface MarketPost extends BlogArticle {
  slug: string
  paragraphs: string[]
  /** "What it means for you" text. The phone number is added after it. */
  takeaway: string
  sources: string
}

const marketPostHref = (slug: string) => `/blog/${slug}`

export const marketPosts: MarketPost[] = [
  {
    slug: 'las-vegas-55-homes-december-2026',
    href: marketPostHref('las-vegas-55-homes-december-2026'),
    title: 'Las Vegas 55+ Homes, December 2026: More Homes to Compare This Winter',
    date: '2026-12-26',
    category: 'Market Update',
    summary:
      "Sun City Summerlin had 168 homes for sale on December 24, and 28 sold in November. Those sales took a median of 47 days, up from 34 over the past 12 months, so buyers have more time to compare. Across Southern Nevada, the median single-family home sold for $476,000 in November, down 2.7% from a year earlier. Selling a 55+ home? Price it from the last 60 to 90 days of nearby sales, not last spring's. Buying? It's a fair time to ask about repairs or help with closing costs.",
    paragraphs: [
      'Buyers looking at Las Vegas 55+ communities have more homes to compare this winter. In Sun City Summerlin, 168 homes were for sale on December 24, and 28 sold in November.',
      'Those November sales took a median of 47 days, up from 34 days over the last 12 months. The median sale price over those 12 months was $440,000.',
      'The wider market has cooled too. Across Southern Nevada, the median single-family home sold for $476,000 in November, down 2.7% from a year earlier. At month end, 7,753 houses were listed without an offer, up 10.2%.',
      'The average 30-year fixed rate was 7.21% on December 24. Many buyers skip the loan: 26.7% of November sales across Southern Nevada were cash.',
    ],
    takeaway:
      "If you're buying, it's a fair time to ask about repairs or help with closing costs. If you're selling, price from the last 60 to 90 days of nearby sales, not last spring's. Thinking about a move into or within a 55+ community? Call or text Dr. Jan at",
    sources:
      'Sources: Las Vegas REALTORS November 2026 report (December 8, 2026); Las Vegas REALTORS MLS data for Sun City Summerlin as of December 24, 2026, as reported by a local brokerage; Freddie Mac weekly rate survey (December 24, 2026). Listing counts change daily.',
  },
  {
    slug: 'las-vegas-55-communities-november-2026',
    href: marketPostHref('las-vegas-55-communities-november-2026'),
    title: "Las Vegas 55+ Communities, November 2026: Prices, Pace and What's for Sale",
    date: '2026-11-14',
    category: 'Market Update',
    summary:
      'Across Las Vegas 55+ communities, the median sale price over the 12 months to mid-November was $430,000. Homes sold in a median 37 days, at about 96.4% of their original asking price.',
    paragraphs: [
      'Across Las Vegas 55+ communities, the median sale price over the last 12 months was $430,000. Homes sold in a median 37 days, at about 96.4% of their original asking price.',
      "There are 456 homes for sale right now, about 4.9 months of supply. That's a balanced market.",
      'In Sun City Summerlin, the median was $444,875 for the three months ending September, down 8.1% from a year earlier. Homes took about 67 days to sell. One recent sale: 10701 Back Plains Dr closed October 22 at $629,000.',
      'Rates matter here too. The 30-year fixed averaged 7.11% the week of November 12.',
    ],
    takeaway:
      'Buyers have more time and more choice than a year ago. Sellers who price right from day one still sell close to asking. Thinking about a move into or within a 55+ community? Call or text Dr. Jan at',
    sources:
      'Sources: Las Vegas REALTORS MLS data as of November 13, 2026, as reported by a local brokerage; Redfin Sun City Summerlin (3 months ending September 2026); Freddie Mac weekly rate survey (November 12, 2026).',
  },
]

export const guideArticles: BlogArticle[] = [
  {
    title: 'Top 10 Gated 55+ Communities in Las Vegas',
    date: '2025-10-28',
    summary:
      'Las Vegas is an attractive destination for retirees. Discover the top 10 gated 55+ communities offering enhanced security, privacy, exclusivity, and exceptional amenities for active adults seeking secure retirement living.',
    category: 'Las Vegas 55+ Communities',
    href: '/las-vegas-55-guide/top-10-gated',
  },
  {
    title: 'Top 10 Las Vegas 55+ Communities with Pickleball Courts',
    date: '2025-08-15',
    summary:
      'Pickleball has rapidly grown in popularity among active adults. Discover Las Vegas 55+ communities featuring pickleball courts and learn why this sport has become so popular in active adult communities across the valley.',
    category: 'Community Amenities',
    href: '/las-vegas-55-guide/top-10-pickleball',
  },
  {
    title: 'Las Vegas 55+ Real Estate Trends | Google Trends Insights',
    date: '2025-10-30',
    summary:
      'Discover trending search terms and insights for Las Vegas 55+ real estate communities. Use Google Trends data to understand market interest, seasonal patterns, and regional search behavior.',
    category: 'Market Insights',
    href: '/blog/google-trends-insights',
  },
]

/** Every dated article, newest first. */
export const allArticles: BlogArticle[] = [...marketPosts, ...guideArticles].sort((a, b) =>
  b.date.localeCompare(a.date),
)

export function getMarketPost(slug: string): MarketPost | undefined {
  return marketPosts.find((post) => post.slug === slug)
}

export function articleUrl(article: BlogArticle): string {
  return `${SITE_URL}${article.href}`
}

export function formatArticleDate(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}
