const PRODUCT_LINKS = [
  { label: "Features", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Download", href: "#" },
];

const COMPANY_LINKS = [
  { label: "About", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Contact", href: "#" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Top grid: Logo + link sections */}
        <div className="mb-8 grid gap-8 md:grid-cols-4">

          {/* Logo & Description */}
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <span className="text-2xl">🐐</span>
              <span className="bg-linear-to-r from-emerald-400 to-emerald-600 bg-clip-text text-xl font-bold text-transparent">
                Gym-Goat
              </span>
            </div>
            <p className="text-zinc-400">
              Empowering athletes worldwide to reach their peak performance through intelligent training and community support.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="mb-4 font-semibold">Product</h4>
            <ul className="space-y-2 text-zinc-400">
              {PRODUCT_LINKS.map((link, idx) => (
                <li key={`product-${idx}`}>
                  <a className="transition-colors hover:text-white" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="mb-4 font-semibold">Company</h4>
            <ul className="space-y-2 text-zinc-400">
              {COMPANY_LINKS.map((link, idx) => (
                <li key={`company-${idx}`}>
                  <a className="transition-colors hover:text-white" href={link.href}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom: Copyright & Legal */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-zinc-800 pt-8 sm:flex-row">
          <p className="text-sm text-zinc-400">© 2025 Gym-Goat. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-zinc-400">
            {LEGAL_LINKS.map((link, idx) => (
              <a key={`legal-${idx}`} className="transition-colors hover:text-white" href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
