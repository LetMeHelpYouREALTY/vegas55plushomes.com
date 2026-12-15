import { buildMetadata } from '@/lib/page-metadata'
import { siteImages } from '@/lib/site-images'

export const metadata = buildMetadata({
  title: 'Accessibility | Vegas 55 Plus Homes',
  description: 'Accessibility for Vegas55PlusHomes.com, run by Dr. Jan Duffy, REALTOR® with Berkshire Hathaway HomeServices Nevada Properties.',
  path: '/accessibility',
  image: siteImages.logo,
})

export default function Page() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 text-foreground leading-relaxed">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Accessibility</h1>
        <p className="text-sm text-muted-foreground mb-8">Last updated December 15, 2026</p>
        <p className="mb-4">We want everyone to be able to use Vegas55PlusHomes.com, including people who use screen readers, keyboard navigation or larger text.</p>
        <p className="mb-4">If any page, form or home search is hard for you to use, please tell us. We will give you the information another way, by phone, email or mail, and work to fix the problem.</p>
        <p className="mb-4">Phone: <a className="underline" href="tel:+17029963758">(702) 996-3758</a><br />Email: <a className="underline" href="mailto:DrDuffySells@Vegas55PlusHomes.com">DrDuffySells@Vegas55PlusHomes.com</a></p>
    </div>
  )
}
