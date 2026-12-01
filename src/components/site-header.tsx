import Link from 'next/link'

import { Brand } from '@/components/brand'
import { NavMenu } from '@/components/nav-menu'
import { buttonVariants } from '@/components/ui/button'
import { siteConfig } from '@/lib/site'
import { cn } from '@/lib/utils'

const docsLinks = [
  { href: '/tierly/docs', label: 'Tierly' },
  { href: '/mixly/docs', label: 'Mixly' },
  { href: '/combined-listings/docs', label: 'Combined Listings' },
]

const navLinks = [
  { href: '/#apps', label: 'Apps' },
  { href: '/#features', label: 'Why Solora' },
  { href: '/blog', label: 'Blog' },
  { href: '/support', label: 'Support' },
]

const mobileLinks = [
  ...navLinks.slice(0, 2),
  ...docsLinks.map(({ href, label }) => ({ href, label: `${label} docs` })),
  ...navLinks.slice(2),
]

const itemClass = 'block rounded-md px-3 py-2 transition-colors hover:bg-accent hover:text-accent-foreground'

export const SiteHeader = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Brand />
        <nav
          aria-label="Main"
          className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex"
        >
          {navLinks.slice(0, 2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <NavMenu
            label="Docs"
            summaryClassName="transition-colors hover:text-foreground"
            panelClassName="left-0 w-52"
          >
            {docsLinks.map((link) => (
              <Link key={link.href} href={link.href} className={itemClass}>
                {link.label}
              </Link>
            ))}
          </NavMenu>
          {navLinks.slice(2).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <NavMenu
            label="Menu"
            className="md:hidden"
            summaryClassName={cn(buttonVariants({ variant: 'ghost', size: 'sm' }))}
            panelClassName="right-0 w-56"
          >
            <nav aria-label="Mobile">
              {mobileLinks.map((link) => (
                <Link key={link.href} href={link.href} className={itemClass}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </NavMenu>
          <a
            href={`mailto:${siteConfig.email}`}
            className={cn(buttonVariants({ variant: 'outline', size: 'sm' }))}
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  )
}
