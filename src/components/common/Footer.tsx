import React from 'react';
import Image from 'next/image';

type LinkItem = { label: string; href: string };
type SocialItem = { label: string; href: string; icon: React.ReactNode };

type FooterProps = {
  links?: LinkItem[];
  social?: SocialItem[];
  companyName?: string;
  logoSrc?: string;
  logoAlt?: string;
};

export default function Footer({
  links = [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Contact Us', href: '#' },
  ],
  social,
  companyName = 'Makes It Web',
  logoSrc = '/logo/makesitweb.webp',
  logoAlt = 'Makes It Web',
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  const defaultSocial: SocialItem[] = [
    {
      label: 'Twitter',
      href: '#',
      icon: (
        <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      href: '#',
      icon: (
        <svg aria-hidden="true" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path clipRule="evenodd" d="M16.338 16.338H13.67V12.16c0-.995-.017-2.277-1.387-2.277-1.389 0-1.601 1.086-1.601 2.206v4.249H8.014v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.778 3.203 4.092v4.711zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.128 0c0 1.14-.931 2.065-2.065 2.065zm1.282 8.905H4.056v-8.59h2.564v8.59zM17.638 2H6.362A4.362 4.362 0 002 6.362v11.276A4.362 4.362 0 006.362 22h11.276A4.362 4.362 0 0022 17.638V6.362A4.362 4.362 0 0017.638 2z" fillRule="evenodd" />
        </svg>
      ),
    },
  ];

  const socialItems = social ?? defaultSocial;

  return (
    <footer className="flex flex-col gap-8 px-5 py-16 text-center mt-20 sm:mt-28 md:mt-36 border-t border-white/10 mx-4 lg:mx-40">
      <div className="flex items-center justify-center gap-4">
        <a href="/" aria-label={logoAlt} className="inline-flex items-center gap-3">
          <Image src={logoSrc} alt={logoAlt} width={40} height={40} />
          <span className="hidden lg:inline-block text-white/80 text-lg font-semibold">{companyName}</span>
        </a>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
        {links.map((l) => (
          <a key={l.label} className="text-white/60 hover:text-white transition-colors text-sm font-normal leading-normal" href={l.href}>
            {l.label}
          </a>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        {socialItems.map((sItem) => (
          <a key={sItem.label} className="text-white/60 hover:text-white transition-colors" href={sItem.href} aria-label={sItem.label}>
            {sItem.icon}
          </a>
        ))}
      </div>

      <p className="text-white/60 text-sm font-normal leading-normal">© {currentYear} {companyName}. All rights reserved.</p>
    </footer>
  );
}