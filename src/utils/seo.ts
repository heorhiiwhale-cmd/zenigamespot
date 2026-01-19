export interface SEOMetadata {
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogUrl: string;
}

const DOMAIN = 'https://zenigamespot.com';

export const seoMetadata: Record<string, SEOMetadata> = {
  home: {
    title: 'Plateformes Jeux Légaux France | Opérateurs Agréés ANJ',
    description: 'Découvrez notre analyse éditoriale des opérateurs de paris sportifs et poker en ligne agréés ANJ. Comparaison objective et informations sur le jeu responsable.',
    canonical: `${DOMAIN}/`,
    ogTitle: 'Plateformes Jeux Légaux France | Opérateurs Agréés ANJ',
    ogDescription: 'Analyse éditoriale indépendante des opérateurs de jeux en ligne agréés par l\'ANJ. Paris sportifs, poker en ligne et loteries autorisées en France.',
    ogUrl: `${DOMAIN}/`
  },
  methodology: {
    title: 'Méthodologie d\'Évaluation | Critères et Processus',
    description: 'Découvrez notre méthodologie rigoureuse d\'analyse des plateformes agréées ANJ : critères pondérés, processus de validation et approche objective.',
    canonical: `${DOMAIN}/methodologie`,
    ogTitle: 'Notre Méthodologie d\'Évaluation des Opérateurs ANJ',
    ogDescription: 'Processus détaillé et transparent d\'analyse des plateformes de jeux en ligne agréées en France. Critères objectifs et pondération explicite.',
    ogUrl: `${DOMAIN}/methodologie`
  },
  glossary: {
    title: 'Glossaire des Jeux en Ligne Légaux en France',
    description: 'Définitions claires des termes essentiels : ANJ, agrément, paris sportifs, poker en ligne, jeu responsable, RGPD et réglementation française.',
    canonical: `${DOMAIN}/glossaire`,
    ogTitle: 'Glossaire Complet des Jeux en Ligne Autorisés',
    ogDescription: 'Comprendre le vocabulaire des jeux en ligne en France : termes réglementaires, techniques et organismes de contrôle.',
    ogUrl: `${DOMAIN}/glossaire`
  },
  legal: {
    title: 'Mentions Légales | Informations Éditeur et Responsabilité',
    description: 'Mentions légales du site : identification de l\'éditeur, propriété intellectuelle, limitation de responsabilité et droit applicable en France.',
    canonical: `${DOMAIN}/mentions-legales`,
    ogTitle: 'Mentions Légales et Informations Juridiques',
    ogDescription: 'Informations légales obligatoires : éditeur, hébergement, responsabilité et cadre juridique du site éditorial.',
    ogUrl: `${DOMAIN}/mentions-legales`
  },
  privacy: {
    title: 'Politique de Confidentialité RGPD | Protection des Données',
    description: 'Notre politique de confidentialité conforme au RGPD : collecte de données, droits des utilisateurs, sécurité et traitement des informations personnelles.',
    canonical: `${DOMAIN}/confidentialite`,
    ogTitle: 'Politique de Confidentialité et Protection RGPD',
    ogDescription: 'Transparence totale sur la collecte et le traitement de vos données personnelles. Conformité RGPD et respect de votre vie privée.',
    ogUrl: `${DOMAIN}/confidentialite`
  },
  about: {
    title: 'Qui Sommes-Nous ? | Équipe Éditoriale Indépendante',
    description: 'Découvrez notre équipe éditoriale indépendante, notre mission d\'information objective et notre engagement pour le jeu responsable en France.',
    canonical: `${DOMAIN}/a-propos`,
    ogTitle: 'Notre Équipe et Mission Éditoriale',
    ogDescription: 'Une équipe de professionnels dédiée à l\'analyse indépendante des opérateurs de jeux en ligne agréés ANJ.',
    ogUrl: `${DOMAIN}/a-propos`
  }
};

export function updatePageMetadata(pageKey: string): void {
  const metadata = seoMetadata[pageKey] || seoMetadata.home;

  document.title = metadata.title;

  updateMetaTag('name', 'description', metadata.description);
  updateMetaTag('property', 'og:title', metadata.ogTitle);
  updateMetaTag('property', 'og:description', metadata.ogDescription);
  updateMetaTag('property', 'og:url', metadata.ogUrl);

  updateLinkTag('canonical', metadata.canonical);

  updateStructuredData(pageKey, metadata);
}

function updateMetaTag(attribute: string, name: string, content: string): void {
  let element = document.querySelector(`meta[${attribute}="${name}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function updateLinkTag(rel: string, href: string): void {
  let element = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement;
  if (!element) {
    element = document.createElement('link');
    element.rel = rel;
    document.head.appendChild(element);
  }
  element.href = href;
}

function updateStructuredData(pageKey: string, metadata: SEOMetadata): void {
  const scriptId = 'structured-data-webpage';
  let script = document.getElementById(scriptId);

  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    'name': metadata.title,
    'url': metadata.canonical,
    'description': metadata.description,
    'inLanguage': 'fr-FR',
    'isPartOf': {
      '@type': 'WebSite',
      'url': DOMAIN + '/'
    }
  };

  script.textContent = JSON.stringify(structuredData);
}

export function getPlatformMetadata(platformName: string, platformId: string): SEOMetadata {
  return {
    title: `${platformName} Avis et Analyse | Plateforme Agréée ANJ`,
    description: `Analyse complète de ${platformName} : ergonomie, sécurité, conformité ANJ. Découvrez notre évaluation objective de cet opérateur légal.`,
    canonical: `${DOMAIN}/plateforme/${platformId}`,
    ogTitle: `${platformName} : Analyse Détaillée et Évaluation`,
    ogDescription: `Tout savoir sur ${platformName}, opérateur agréé ANJ : services proposés, points forts, sécurité et jeu responsable.`,
    ogUrl: `${DOMAIN}/plateforme/${platformId}`
  };
}
