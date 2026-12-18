'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { catalogMatcher } from '../lib/catalog-search';
import EnquiryForm from './enquiry';

const previousSections = {
  '#services': '/services',
  '#work': '/portfolio',
  '#about': '/about',
  '#contact': '/contact'
};

const desktopNavigation = '(width > 850px)';
const desktopHover = desktopNavigation + ' and (hover: hover)';

function CatalogPanel({ href, links, secondaryLinks, pathname }) {
  const [query, setQuery] = useState('');
  const [showServices, setShowServices] = useState(false);
  const isServices = href === '/services' || showServices;
  const label = isServices ? 'services' : 'solutions';
  const directory = showServices ? '/solutions?type=services' : href;
  const match = catalogMatcher(query);
  const matches = (showServices ? secondaryLinks : links).filter(([name, , aliases]) => match(name, aliases));

  return (
    <>
      <div className="solutions-panel-header">
        <input type="search" aria-label={'Search ' + label + ' menu'} placeholder={'Search ' + label + '…'} value={query} onChange={(event) => setQuery(event.target.value)} />
        <a href={directory} aria-current={pathname === href && !showServices ? 'page' : undefined}>All {label} <i className="arrow" aria-hidden="true" /></a>
      </div>
      {secondaryLinks && <div className="catalog-menu-switch" role="group" aria-label="Browse catalogue">
        <button type="button" aria-pressed={!showServices} onClick={() => setShowServices(false)}>Industry solutions</button>
        <button type="button" aria-pressed={showServices} onClick={() => setShowServices(true)}>Development services</button>
      </div>}
      <p className="solutions-menu-count" role="status">{matches.length} {matches.length === 1 ? (isServices ? 'service' : 'solution') : label}</p>
      {matches.length > 0 ? (
        <ul className="solutions-menu-list">
          {matches.map(([name, url]) => (
            <li key={url}><a href={url} aria-current={pathname === url ? 'page' : undefined}>{name}</a></li>
          ))}
        </ul>
      ) : <p className="solutions-menu-empty">Try another search term.</p>}
    </>
  );
}

export default function Header({ menu, serviceOptions }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState('');
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const header = useRef(null);
  const menuToggle = useRef(null);
  const dialog = useRef(null);
  const opener = useRef(null);
  const closeTimer = useRef(null);

  function closeMenu() {
    setExpanded('');
    setMobileOpen(false);
  }

  useEffect(() => {
    if (window.location.pathname === '/' && Object.hasOwn(previousSections, window.location.hash)) {
      window.location.replace(previousSections[window.location.hash]);
    }
    function dismiss(event) {
      if (!header.current.contains(event.target)) closeMenu();
    }
    function escapeOutsideHeader(event) {
      if (event.key === 'Escape' && !header.current.contains(event.target) && !dialog.current.open) closeMenu();
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escapeOutsideHeader);
    const layout = window.matchMedia(desktopNavigation);
    layout.addEventListener('change', closeMenu);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', escapeOutsideHeader);
      layout.removeEventListener('change', closeMenu);
      clearTimeout(closeTimer.current);
    };
  }, []);

  function handleEscape(event) {
    if (event.key !== 'Escape' || dialog.current.open) return;
    if (expanded === '/solutions' || expanded === '/services') {
      setExpanded('');
      header.current.querySelector(`[aria-controls="nav-${expanded.slice(1)}"]`)?.focus();
    } else {
      closeMenu();
      if (mobileOpen) menuToggle.current?.focus();
    }
  }

  function openOnHover(event, href) {
    if (event.pointerType !== 'mouse' || !window.matchMedia(desktopHover).matches) return;
    clearTimeout(closeTimer.current);
    setExpanded(href);
  }

  function closeOnLeave(event, href) {
    if (event.pointerType !== 'mouse' || !window.matchMedia(desktopHover).matches) return;
    const group = event.currentTarget;
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      if (!group.contains(document.activeElement)) setExpanded((current) => current === href ? '' : current);
    }, 180);
  }

  function startProject(event) {
    event.preventDefault();
    opener.current = event.currentTarget;
    closeMenu();
    setEnquiryOpen(true);
    dialog.current.showModal();
  }

  return (
    <>
      <header className="site-header" ref={header} onKeyDown={handleEscape}>
        <div className="wrap header-inner">
          <a className="brand" href="/" aria-label="RK Technology home"><span className="brand-mark" aria-hidden="true">RK</span><span>RK Technology</span></a>
          <button type="button" className="menu-toggle" ref={menuToggle} aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-controls="navigation" aria-expanded={mobileOpen} onClick={() => mobileOpen ? closeMenu() : setMobileOpen(true)}><span aria-hidden="true">{mobileOpen ? '×' : '☰'}</span></button>
          <nav id="navigation" className={mobileOpen ? 'open' : ''} aria-label="Main navigation">
            {menu.map(({label, href, links, secondaryLinks}) => {
              const active = pathname === href || pathname.startsWith(href + '/') || (href === '/portfolio' && pathname.startsWith('/case-studies'));
              if (!links) return <a href={href} aria-current={pathname === href ? 'page' : undefined} key={href}>{label}</a>;
              const id = 'nav-' + href.slice(1);
              if (href === '/solutions' || href === '/services') {
                return (
                  <div className="nav-group nav-group-solutions" key={href} onPointerEnter={(event) => openOnHover(event, href)} onPointerLeave={(event) => closeOnLeave(event, href)}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(':hover')) {
                        setExpanded((current) => current === href ? '' : current);
                      }
                    }}>
                    <button type="button" className={active ? 'nav-trigger active' : 'nav-trigger'}
                      aria-expanded={expanded === href} aria-controls={id}
                      onClick={(event) => {
                        const desktopPointer = event.detail > 0 && window.matchMedia(desktopHover + ' and (pointer: fine)').matches;
                        setExpanded((current) => current === href && !desktopPointer ? '' : href);
                      }}>
                      {label}<span className="nav-chevron" aria-hidden="true" />
                    </button>
                    <div className="nav-panel solutions-panel" id={id} hidden={expanded !== href}>
                      {expanded === href && <CatalogPanel href={href} links={links} secondaryLinks={secondaryLinks} pathname={pathname} />}
                    </div>
                  </div>
                );
              }
              return (
                <div className="nav-group" key={href}>
                  <button type="button" className={active ? 'nav-trigger active' : 'nav-trigger'} aria-expanded={expanded === href} aria-controls={id} onClick={() => setExpanded(expanded === href ? '' : href)}>{label}<span className="nav-chevron" aria-hidden="true" /></button>
                  <div className="nav-panel" id={id} hidden={expanded !== href}>
                    <a href={href} aria-current={pathname === href ? 'page' : undefined}>{href === '/portfolio' ? 'Portfolio' : 'All ' + label.toLowerCase()}</a>
                    {links.map(([name, url]) => <a href={url} key={url} aria-current={pathname === url ? 'page' : undefined}>{name}</a>)}
                  </div>
                </div>
              );
            })}
            <a href="/contact" aria-current={pathname === '/contact' ? 'page' : undefined}>Contact</a>
          </nav>
          <a className="button button-primary header-action" href="/contact" onClick={startProject}>Start a project <i className="arrow" aria-hidden="true" /></a>
        </div>
      </header>
      <dialog className="enquiry-dialog" ref={dialog} aria-labelledby="enquiry-title" onClose={() => { setEnquiryOpen(false); opener.current?.focus(); }}>
        <div className="dialog-heading"><h2 id="enquiry-title">Start a project</h2><button type="button" className="dialog-close" onClick={() => dialog.current.close()} aria-label="Close enquiry form">×</button></div>
        {enquiryOpen && <EnquiryForm serviceOptions={serviceOptions} />}
      </dialog>
    </>
  );
}
