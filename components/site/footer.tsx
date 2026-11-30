import { Logo } from './logo'

const columns = [
  {
    title: 'Rent',
    links: [
      { label: 'Gear', href: '#gear' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'How It Works', href: '#how-it-works' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'FAQ', href: '#faq' },
      { label: 'Damage policy', href: '#faq' },
      { label: 'Delivery area', href: '#faq' },
    ],
  },
  {
    title: 'Visit',
    links: [
      { label: '412 Ridge Road, Unit B', href: '#top' },
      { label: 'Fri 9am–7pm · Mon 8am–6pm', href: '#top' },
      { label: 'hello@trailhead.rent', href: 'mailto:hello@trailhead.rent' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-[1.5fr_repeat(3,1fr)] md:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-muted-foreground">
            Weekend hiking and camping gear rentals. Packed Friday, back Monday.
          </p>
        </div>
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="text-sm font-semibold uppercase tracking-wider">{col.title}</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-4 py-6 text-sm text-muted-foreground md:px-8">
          © {new Date().getFullYear()} Trailhead Gear Co. Leave no trace.
        </p>
      </div>
    </footer>
  )
}
