import type { Metadata } from 'next'

import { HubItem, LegalShell } from '@/components/legal-shell'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policies',
  description: 'Privacy policies for Solora apps.',
  alternates: { canonical: '/privacy' },
  openGraph: {
    title: 'Privacy Policies — Solora',
    description: 'Privacy policies for Solora apps.',
    url: '/privacy',
    images: [siteConfig.ogImage],
  },
}

const PrivacyHubPage = () => {
  return (
    <LegalShell
      title="Privacy Policies"
      back={{ href: '/', label: 'Back to home' }}
      prose={false}
    >
      <p className="text-muted-foreground">
        Each Solora app has its own privacy policy. Select an app below.
      </p>
      <div className="mt-6 grid gap-3">
        <HubItem
          href="/tierly/privacy"
          title="Tierly"
          description="Volume & tiered pricing"
        />
        <HubItem
          href="/mixly/privacy"
          title="Mixly"
          description="Product bundles & BOGO"
        />
        <HubItem
          href="/combined-listings/privacy"
          title="Combined Listings"
          description="Combined listings & color swatches"
        />
      </div>
      <h2 className="mt-10 text-lg font-semibold">This website</h2>
      <p className="mt-2 text-muted-foreground">
        The chat on this site is run by Crisp. It sets cookies that keep your conversation open
        between visits, and it receives what you write, the pages you view here, your IP address
        and browser details, and your email if you leave it. We use this only to answer you.
      </p>
    </LegalShell>
  )
}

export default PrivacyHubPage
