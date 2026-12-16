import type { L } from '../i18n';

export const contact = {
  email: 'djivoedoarsene@gmail.com',
  phoneDisplay: '+229 43 44 86 19',
  whatsapp: '22943448619',
  linkedin: 'https://www.linkedin.com/in/djivoedo-arsene-838293302/',
  github: 'https://github.com/Ars98-dji',
};

export const whatsappLink = (text: string) => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav: { id: string; label: L }[] = [
  { id: 'projets', label: { fr: 'Réalisations', en: 'Work' } },
  { id: 'services', label: { fr: 'Services', en: 'Services' } },
  { id: 'a-propos', label: { fr: 'À propos', en: 'About' } },
  { id: 'contact', label: { fr: 'Contact', en: 'Contact' } },
];

export const home = {
  title: { fr: 'Arsène Djivoedo · Développeur web full-stack à Cotonou', en: 'Arsène Djivoedo · Full-stack web developer in Cotonou' },
  eyebrow: { fr: 'Développeur web full-stack · Cotonou, Bénin', en: 'Full-stack web developer · Cotonou, Benin' },
  headline: {
    fr: 'Des sites et des applications web qui font tourner votre activité.',
    en: 'Websites and web apps that keep your business running.',
  },
  intro: {
    fr: 'Je conçois et je développe des plateformes complètes : réservation, vente en ligne, outils de gestion. Paiement par Mobile Money, versions française et anglaise, et un espace d’administration que votre équipe utilise sans formation technique.',
    en: 'I design and build complete platforms: bookings, online sales, management tools. Mobile Money payments, French and English versions, and an admin area your team can use without technical training.',
  },
  ctaPrimary: { fr: 'Parler de votre projet', en: 'Talk about your project' },
  ctaSecondary: { fr: 'Voir les réalisations', en: 'See the work' },
  whatsappText: {
    fr: 'Bonjour Arsène, j’ai vu votre portfolio et j’aimerais parler d’un projet.',
    en: 'Hello Arsène, I saw your portfolio and would like to talk about a project.',
  },
  facts: [
    { value: { fr: '4 ans', en: '4 years' }, label: { fr: 'd’expérience en développement web', en: 'of web development experience' } },
    { value: { fr: '3 plateformes', en: '3 platforms' }, label: { fr: 'en ligne, à tester', en: 'live, ready to try' } },
    { value: { fr: 'Mobile Money', en: 'Mobile Money' }, label: { fr: 'MTN, Moov, Celtiis, carte, PayPal', en: 'MTN, Moov, Celtiis, card, PayPal' } },
    { value: { fr: 'FR / EN', en: 'FR / EN' }, label: { fr: 'sites bilingues', en: 'bilingual sites' } },
  ],
  portraitCaption: { fr: 'Arsène Djivoedo, Cotonou', en: 'Arsène Djivoedo, Cotonou' },
};

export const work = {
  eyebrow: { fr: 'Réalisations', en: 'Work' },
  title: { fr: 'Trois plateformes complètes, en ligne et testables.', en: 'Three complete platforms, live and ready to try.' },
  text: {
    fr: 'Chacune a son site public, ouvert à tous, et un espace d’administration privé et sécurisé. Les écrans du back-office sont présentés dans chaque étude de cas.',
    en: 'Each one has a public site anyone can open, and a private, secured admin area. The back-office screens are shown in each case study.',
  },
  caseStudy: { fr: 'Lire l’étude de cas', en: 'Read the case study' },
  liveDemo: { fr: 'Voir le site', en: 'Open the site' },
};

export const services = {
  eyebrow: { fr: 'Services', en: 'Services' },
  title: { fr: 'Ce que je peux construire pour vous.', en: 'What I can build for you.' },
  items: [
    {
      title: { fr: 'Site vitrine et réservation', en: 'Showcase site and bookings' },
      text: {
        fr: 'Pour un restaurant, un hôtel, un cabinet ou un salon : un site qui présente votre activité et prend les réservations en ligne, avec acompte si besoin.',
        en: 'For a restaurant, hotel, practice or salon: a site that presents your business and takes bookings online, with a deposit if needed.',
      },
      points: {
        fr: ['Pages en français et en anglais', 'Réservation par créneau', 'Bon référencement et aperçu soigné sur WhatsApp'],
        en: ['Pages in French and English', 'Booking by time slot', 'Good search visibility and clean WhatsApp previews'],
      },
      example: 'lexcellence',
    },
    {
      title: { fr: 'Vente en ligne et paiement', en: 'Online sales and payments' },
      text: {
        fr: 'Une boutique où vos clients paient avec ce qu’ils utilisent déjà, et où chaque commande est confirmée sans vérification à la main.',
        en: 'A store where customers pay with what they already use, and every order is confirmed without manual checks.',
      },
      points: {
        fr: ['MTN MoMo, Moov Money, carte (FedaPay) et PayPal', 'Espace client et suivi de commande', 'Codes promo et fidélité'],
        en: ['MTN MoMo, Moov Money, card (FedaPay) and PayPal', 'Customer area and order tracking', 'Promo codes and loyalty'],
      },
      example: 'tatlight',
    },
    {
      title: { fr: 'Application de gestion sur mesure', en: 'Custom management app' },
      text: {
        fr: 'Un outil interne qui remplace les tableurs : vos données au même endroit, des tableaux de bord clairs, et chacun ne voit que ce qui le concerne.',
        en: 'An internal tool that replaces spreadsheets: your data in one place, clear dashboards, and everyone sees only what concerns them.',
      },
      points: {
        fr: ['Tableaux de bord et graphiques', 'Rôles et droits d’accès', 'Documents PDF générés automatiquement'],
        en: ['Dashboards and charts', 'Roles and access rights', 'Automatically generated PDF documents'],
      },
      example: 'luxe-agency',
    },
  ],
  exampleLabel: { fr: 'Exemple', en: 'Example' },
};

export const process = {
  eyebrow: { fr: 'Méthode', en: 'How I work' },
  title: { fr: 'Comment se passe un projet.', en: 'How a project runs.' },
  steps: [
    {
      title: { fr: 'Échange', en: 'Conversation' },
      text: {
        fr: 'Un appel ou un message WhatsApp pour comprendre votre activité, vos clients et ce que le site doit changer pour vous.',
        en: 'A call or a WhatsApp message to understand your business, your customers and what the site needs to change for you.',
      },
    },
    {
      title: { fr: 'Proposition', en: 'Proposal' },
      text: {
        fr: 'Une proposition écrite : les fonctionnalités, les étapes, le délai et le budget. Vous savez exactement ce que vous aurez.',
        en: 'A written proposal: features, milestones, timeline and budget. You know exactly what you will get.',
      },
    },
    {
      title: { fr: 'Développement', en: 'Build' },
      text: {
        fr: 'Vous suivez l’avancement sur une version en ligne, mise à jour à chaque étape, et vous donnez votre avis au fur et à mesure.',
        en: 'You follow progress on a live version, updated at each milestone, and give feedback along the way.',
      },
    },
    {
      title: { fr: 'Mise en ligne', en: 'Launch' },
      text: {
        fr: 'Hébergement, nom de domaine, paiements en mode réel, et une prise en main de l’administration avec vous.',
        en: 'Hosting, domain name, live payments, and a walkthrough of the admin area with you.',
      },
    },
  ],
};

export const about = {
  eyebrow: { fr: 'À propos', en: 'About' },
  title: { fr: 'Un seul interlocuteur, de l’idée à la mise en ligne.', en: 'One person, from idea to launch.' },
  paragraphs: {
    fr: [
      'Je m’appelle Arsène Djivoedo, développeur web full-stack basé à Cotonou, avec 4 ans d’expérience. Titulaire d’une licence en informatique et télécommunications de l’INSTI, je poursuis un master en sécurité informatique à l’IFRI (Université d’Abomey-Calavi).',
      'Je construis des applications web de bout en bout : l’interface, le serveur, la base de données, les paiements et la mise en ligne.',
      'Je travaille pour que le résultat soit fiable autant que beau : des prix toujours vérifiés côté serveur, des paiements confirmés auprès du prestataire, des tests automatisés, et des sites qui s’affichent bien sur les téléphones de vos clients.',
      'Je travaille en français et en anglais.',
    ],
    en: [
      'I’m Arsène Djivoedo, a full-stack web developer based in Cotonou with 4 years of experience. I hold a bachelor’s degree in computer science and telecommunications from INSTI, and I’m studying for a master’s in IT security at IFRI (University of Abomey-Calavi).',
      'I build web applications end to end: the interface, the server, the database, payments and deployment.',
      'I care about the result being reliable as much as good-looking: prices always checked on the server, payments confirmed with the provider, automated tests, and sites that work well on your customers’ phones.',
      'I work in French and English.',
    ],
  },
  skillsTitle: { fr: 'Compétences et formation', en: 'Skills and education' },
  skills: [
    { group: { fr: 'Interface', en: 'Front end' }, items: { fr: ['React', 'TypeScript', 'Tailwind CSS', 'Three.js'], en: ['React', 'TypeScript', 'Tailwind CSS', 'Three.js'] } },
    { group: { fr: 'Serveur', en: 'Back end' }, items: { fr: ['Laravel (PHP)', 'Django (Python)', 'API REST', 'MySQL, PostgreSQL, SQLite'], en: ['Laravel (PHP)', 'Django (Python)', 'REST APIs', 'MySQL, PostgreSQL, SQLite'] } },
    { group: { fr: 'Paiement', en: 'Payments' }, items: { fr: ['FedaPay (MTN MoMo, Moov Money, carte)', 'PayPal'], en: ['FedaPay (MTN MoMo, Moov Money, card)', 'PayPal'] } },
    { group: { fr: 'Qualité', en: 'Quality' }, items: { fr: ['Tests automatisés', 'Sécurité applicative', 'Sites bilingues', 'Déploiement'], en: ['Automated tests', 'Application security', 'Bilingual sites', 'Deployment'] } },
    { group: { fr: 'Formation', en: 'Education' }, items: { fr: ['Master en sécurité informatique, IFRI (en cours)', 'Licence en informatique et télécommunications, INSTI'], en: ['Master’s in IT security, IFRI (in progress)', 'Bachelor’s in computer science and telecommunications, INSTI'] } },
  ],
};

export const contactSection = {
  eyebrow: { fr: 'Contact', en: 'Contact' },
  title: { fr: 'Un projet en tête ? Parlons-en.', en: 'Got a project in mind? Let’s talk.' },
  text: {
    fr: 'Décrivez votre activité et ce que vous aimeriez améliorer. Je vous réponds avec des questions précises ou une première proposition.',
    en: 'Tell me about your business and what you would like to improve. I’ll reply with specific questions or a first proposal.',
  },
  labels: {
    email: { fr: 'E-mail', en: 'E-mail' },
    whatsapp: { fr: 'WhatsApp', en: 'WhatsApp' },
    linkedin: { fr: 'LinkedIn', en: 'LinkedIn' },
    github: { fr: 'GitHub', en: 'GitHub' },
  },
};

export const caseStudy = {
  back: { fr: 'Toutes les réalisations', en: 'All work' },
  meta: {
    type: { fr: 'Type', en: 'Type' },
    role: { fr: 'Mon rôle', en: 'My role' },
    roleValue: { fr: 'Conception, développement, mise en ligne', en: 'Design, development, deployment' },
    stack: { fr: 'Technologies', en: 'Stack' },
    year: { fr: 'Année', en: 'Year' },
    links: { fr: 'Liens', en: 'Links' },
  },
  liveDemo: { fr: 'Ouvrir le site', en: 'Open the site' },
  code: { fr: 'Voir le code', en: 'View the code' },
  visit: { fr: 'Essayer', en: 'Try it' },
  visitText: {
    fr: 'Le site public est ouvert : parcourez-le comme un client. Le back-office est privé et sécurisé ; ses écrans sont plus bas, et je vous le montre en direct sur demande.',
    en: 'The public site is open: browse it as a customer would. The back office is private and secured; its screens are below, and I can show it to you live on request.',
  },
  askDemo: { fr: 'Demander une présentation', en: 'Ask for a walkthrough' },
  askDemoMessage: { fr: 'Bonjour Arsène, j’aimerais une présentation du back-office de ', en: 'Hello Arsène, I would like a walkthrough of the back office of ' },
  need: { fr: 'Le besoin', en: 'The need' },
  built: { fr: 'Ce que j’ai construit', en: 'What I built' },
  decisions: { fr: 'Choix techniques', en: 'Technical choices' },
  screens: { fr: 'Écrans', en: 'Screens' },
  next: { fr: 'Projet suivant', en: 'Next project' },
  cta: { fr: 'Vous voulez quelque chose de semblable pour votre activité ?', en: 'Want something similar for your business?' },
};

export const footer = {
  rights: { fr: 'Tous droits réservés.', en: 'All rights reserved.' },
  location: { fr: 'Cotonou, Bénin', en: 'Cotonou, Benin' },
};

export const notFound = {
  title: { fr: 'Page introuvable', en: 'Page not found' },
  text: { fr: 'Cette page n’existe pas ou a été déplacée.', en: 'This page does not exist or has moved.' },
  back: { fr: 'Retour à l’accueil', en: 'Back to home' },
};
