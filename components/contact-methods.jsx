import { contactEmail } from '../lib/enquiry-options';

const phone = '7357168894';
const displayPhone = '+91 ' + phone;

export const whatsappUrl = 'https://wa.me/91' + phone;

const methods = [
  ['email', 'Email', contactEmail, 'mailto:' + contactEmail],
  ['phone', 'Phone', displayPhone, 'tel:+91' + phone],
  ['whatsapp', 'WhatsApp', displayPhone, whatsappUrl]
];

const icons = {
  email: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 6.9 5.1a1.8 1.8 0 0 0 2.2 0L20 7" /></>,
  phone: <path d="M7.3 3.5H5.5a2 2 0 0 0-2 2.2 17.6 17.6 0 0 0 14.8 14.8 2 2 0 0 0 2.2-2v-1.8a1.4 1.4 0 0 0-1-1.3l-3-1a1.4 1.4 0 0 0-1.5.4l-1.1 1.2a13.1 13.1 0 0 1-5.9-5.9l1.2-1.1a1.4 1.4 0 0 0 .4-1.5l-1-3a1.4 1.4 0 0 0-1.3-1Z" />,
  whatsapp: <><path d="M20.8 11.7a8.8 8.8 0 0 1-12.9 7.8l-4.7 1.3 1.3-4.6a8.8 8.8 0 1 1 16.3-4.5Z" /><path d="M8.4 7.5h.9l1.2 2.6-1.2 1.2a7.2 7.2 0 0 0 3.4 3.4l1.2-1.2 2.6 1.2v.9a1.2 1.2 0 0 1-1.3 1.2A9.2 9.2 0 0 1 7.2 8.8a1.2 1.2 0 0 1 1.2-1.3Z" /></>
};

export function ContactMethods() {
  return (
    <address className="contact-methods" aria-label="RK Technology contact details">
      {methods.map(([icon, label, value, href]) => (
        <a key={icon} href={href}>
          <span className={'contact-method-icon contact-method-icon-' + icon} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" focusable="false">
              {icons[icon]}
            </svg>
          </span>
          <span className="contact-method-text"><small>{label}</small><strong>{value}</strong></span>
          <i className="arrow" aria-hidden="true" />
        </a>
      ))}
    </address>
  );
}
