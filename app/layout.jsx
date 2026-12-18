import Header from '../components/header';
import { ContactMethods } from '../components/contact-methods';
import { services, enquiryServices } from '../lib/services';
import { solutions } from '../lib/solutions';
import './globals.css';

const serviceLinks = services.map(({ slug, title, aliases }) => [title, '/services/' + slug, aliases]);

const menu = [
  { label: 'Services', href: '/services', links: serviceLinks },
  { label: 'Solutions', href: '/solutions', links: solutions.map(({slug, title}) => [title, '/solutions/' + slug]), secondaryLinks: serviceLinks },
  { label: 'Our work', href: '/portfolio', links: [['Case Studies', '/case-studies']] },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' }
];

export const metadata = {
  title: { default: 'RK Technology | Websites, Apps & Software', template: '%s | RK Technology' },
  description: 'RK Technology builds business websites, mobile apps, custom software and automation.'
};

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body id="top">
        <a className="skip" href="#main">Skip to content</a>
        <Header menu={menu} serviceOptions={enquiryServices} />
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-main">
            <div>
              <a className="brand" href="/" aria-label="RK Technology home"><span className="brand-mark" aria-hidden="true">RK</span>RK Technology</a>
              <p>Websites, apps and software for the way your business works.</p>
              <ContactMethods />
            </div>
            <div className="footer-links" aria-label="Explore"><a href="/services">Services</a><a href="/solutions">Solutions</a><a href="/portfolio">Portfolio</a><a href="/case-studies">Case Studies</a></div>
            <div className="footer-links" aria-label="Company"><a href="/about">About</a><a href="/blog">Blog</a><a href="/contact">Contact</a></div>
          </div>
        </footer>
      </body>
    </html>
  );
}
