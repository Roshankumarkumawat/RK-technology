export const projectImages = {
  shop: 'web',
  booking: 'mobile',
  workflow: 'software'
};

export const mobileAppCover = '/assets/mobile-app-cover.webp';

const serviceImages = {
  Mobile: 'mobile',
  Commerce: 'e-commerce',
  Web: 'web',
  Software: 'software',
  Engineering: 'studio-development',
  Cloud: 'ai',
  Enterprise: 'software',
  AI: 'ai',
  Consulting: 'consultation',
  Design: 'studio-design'
};

const serviceCatalogImages = {
  'mobile-app-development': mobileAppCover,
  'web-app-development': '/assets/hero-studio.webp',
  'web-portal-development': '/assets/solutions/workspace.webp',
  'android-app-development': '/assets/android-hero.webp',
  'ios-app-development': '/assets/solutions/community.webp',
  'full-stack-development': 'studio-team',
  'backend-development': 'ai',
  'frontend-development': 'studio-design',
  'cloud-migration-services': '/assets/hero.webp',
  'devops-consulting-services': 'studio-planning',
  'aws-cloud-services': 'studio-development',
  'erp-software-development': 'logistics',
  'ai-chatbot-development': 'workflow',
  'ai-agent-development': '/assets/hero-studio.webp',
  'software-consulting-services': 'professional-services',
  'iot-app-development': '/assets/solutions/wellness.webp',
  'pos-development': '/assets/solutions/hospitality.webp',
  'b2b-portal-development': '/assets/solutions/storefront.webp',
  'business-automation': 'workflow'
};

const solutionImages = {
  'e-commerce': 'storefront',
  healthcare: 'healthcare',
  'real-estate': 'property',
  logistics: 'logistics',
  education: 'education',
  'professional-services': 'workspace',
  'warehouse-management-software': 'logistics',
  'construction-management-software': 'field-service',
  'on-demand-app': 'field-service',
  'reservation-software': 'hospitality'
};

const solutionCategoryImages = {
  Delivery: 'delivery',
  Social: 'community',
  'Home Services': 'field-service',
  Mobility: 'mobility',
  Operations: 'workspace',
  'Food & Hospitality': 'hospitality',
  Services: 'workspace',
  Media: 'media',
  Commerce: 'storefront',
  Finance: 'finance',
  Games: 'gaming',
  'Care & Wellness': 'wellness',
  Travel: 'travel',
  Healthcare: 'healthcare',
  Lifestyle: 'community',
  'Product Development': 'workspace',
  Agriculture: 'agriculture',
  Hiring: 'recruiting',
  Retail: 'storefront'
};

export const articleImages = {
  Web: 'web',
  Mobile: 'mobile',
  AI: 'ai',
  Automation: 'workflow'
};

export function serviceImage({ category }) {
  return serviceImages[category] ?? 'software';
}

export function serviceCatalogImage(service) {
  return serviceCatalogImages[service.slug] ?? serviceImage(service);
}

export function solutionImage({ slug, category }) {
  const name = solutionImages[slug] ?? solutionCategoryImages[category] ?? 'workspace';
  return '/assets/solutions/' + name + '.webp';
}

export function imagePath(image) {
  return image.startsWith('/') ? image : '/assets/home/' + image + '.webp';
}
