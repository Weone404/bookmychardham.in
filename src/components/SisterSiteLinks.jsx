/**
 * Plain, crawlable links to the sister site bookmycharter.in, which covers
 * private jet, aircraft and helicopter charter across India. Same business,
 * same phone and office; this site stays focused on Char Dham and Kedarnath.
 */
const BASE = 'https://bookmycharter.in';

const LINKS = [
  { href: `${BASE}/private-charter/private-jet-charter`, label: 'Private jet charter' },
  { href: `${BASE}/helicopter-charter`, label: 'Helicopter charter across India' },
  { href: `${BASE}/aircraft`, label: 'Charter aircraft and their range' },
  { href: `${BASE}/routes`, label: 'Private flight times between cities' },
  { href: `${BASE}/services/air-ambulance`, label: 'Air ambulance' },
];

export function SisterSiteLinks() {
  return (
    <section
      aria-labelledby="sister-site-heading"
      className="w-full bg-[#F3EAE0] border-t border-[#A67C52]/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-12 py-14">
        <h2
          id="sister-site-heading"
          className="text-[22px] md:text-[26px] font-semibold text-[#6B4E3D] tracking-tight"
        >
          Flying beyond the Char Dham?
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#6B4E3D]/90">
          For private jet, aircraft and helicopter charter anywhere in India, our sister site{' '}
          <a
            href={BASE}
            className="font-semibold text-[#A67C52] underline underline-offset-4 hover:text-[#6B4E3D]"
          >
            Book My Charter
          </a>{' '}
          has the aircraft, routes and a quick quote form. Same team, same number.
        </p>
        <ul className="mt-6 flex flex-wrap gap-3">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#A67C52]/40 bg-white/60 px-4 py-2 text-[13px] font-medium text-[#6B4E3D] transition-colors hover:border-[#6B4E3D] hover:bg-white"
              >
                {link.label}
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
