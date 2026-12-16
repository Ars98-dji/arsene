import type { L } from '../i18n';

export type Shot = { src: string; alt: L; mobile?: boolean };

export type Project = {
  slug: string;
  name: string;
  kind: L;
  summary: L;
  /** Who the demo plays as client: always said plainly, these are demonstration projects. */
  context: L;
  stack: string[];
  liveUrl: string;
  codeUrl: string;
  demoLogin: { email: string; password: string; note: L };
  cover: Shot;
  highlights: L<string[]>;
  need: L;
  built: { title: L; items: L<string[]> }[];
  decisions: L<string[]>;
  figures: { value: string; label: L }[];
  gallery: Shot[];
};

export const projects: Project[] = [
  {
    slug: 'lexcellence',
    name: "L'Excellence",
    kind: { fr: 'Restaurant · réservation, commande, livraison', en: 'Restaurant · booking, ordering, delivery' },
    summary: {
      fr: 'Le site complet d’un restaurant de Cotonou : réservation de table avec acompte, commande en livraison ou à emporter avec suivi, paiement Mobile Money, PayPal ou espèces, un assistant IA qui répond aux clients, et un back-office pour l’équipe en service.',
      en: 'A complete website for a restaurant in Cotonou: table booking with a deposit, delivery and pickup ordering with live tracking, Mobile Money, PayPal or cash payments, an AI assistant that answers guests, and a back office the team uses during service.',
    },
    context: {
      fr: 'Projet de démonstration : le restaurant, les plats et les commandes sont fictifs.',
      en: 'Demonstration project: the restaurant, dishes and orders are fictional.',
    },
    stack: ['Laravel 12', 'React', 'TypeScript', 'Tailwind CSS', 'FedaPay', 'PayPal', 'Gemini (IA)'],
    liveUrl: 'http://excellence.lovestoblog.com',
    codeUrl: 'https://github.com/Ars98-dji/Excellence',
    demoLogin: {
      email: 'demo@lexcellence-restaurant.com',
      password: 'demo2026',
      note: { fr: 'Back-office du gérant. Les données reviennent à zéro chaque jour.', en: 'Manager back office. Data resets every day.' },
    },
    cover: { src: '/projects/excellence-home.webp', alt: { fr: 'Page d’accueil du restaurant L’Excellence', en: 'L’Excellence restaurant home page' } },
    highlights: {
      fr: ['Réservation avec places disponibles en direct', 'Paiement MTN MoMo, Moov Money, carte et PayPal', 'Assistant IA qui connaît la carte et les horaires'],
      en: ['Booking with live seat availability', 'MTN MoMo, Moov Money, card and PayPal payments', 'AI assistant that knows the menu and hours'],
    },
    need: {
      fr: 'Un restaurant qui prend ses réservations par téléphone et ses commandes sur WhatsApp perd des clients aux heures de pointe, et subit les tables réservées puis jamais honorées. Il lui faut un site où le client réserve ou commande seul, paie en ligne avec les moyens de paiement d’ici, et où l’équipe voit tout arriver au même endroit.',
      en: 'A restaurant that takes bookings by phone and orders over WhatsApp loses customers at peak hours and suffers from no-shows. It needs a site where guests book or order on their own, pay online with local payment methods, and where the team sees everything arrive in one place.',
    },
    built: [
      {
        title: { fr: 'Pour les clients', en: 'For guests' },
        items: {
          fr: [
            'Carte bilingue avec étiquettes (végétarien, épicé…), plats épuisés et plats servis uniquement sur place',
            'Livraison sur 6 zones, chacune avec ses frais, son minimum et son délai, ou retrait sur place, dès que possible ou à une heure choisie',
            'Réservation par créneau de 30 minutes, acompte par personne, ajout au calendrier',
            'Paiement par FedaPay (MTN MoMo, Moov Money, carte) ou PayPal, et nouvel essai après un paiement refusé',
            'Page de suivi de commande qui se met à jour toute seule',
            'Assistant IA en français et en anglais : plats végétariens, horaires, zones de livraison, tables libres ce soir, avec des liens vers la carte ou la réservation',
          ],
          en: [
            'Bilingual menu with labels (vegetarian, spicy…), sold-out and dine-in-only dishes',
            'Delivery to 6 areas, each with its own fee, minimum and lead time, or pickup, as soon as possible or at a chosen time',
            'Booking by 30-minute slot, deposit per guest, add to calendar',
            'Payment through FedaPay (MTN MoMo, Moov Money, card) or PayPal, with retry after a declined payment',
            'Order tracking page that updates itself',
            'AI assistant in French and English: vegetarian dishes, opening hours, delivery areas, free tables tonight, with links to the menu or booking page',
          ],
        },
      },
      {
        title: { fr: 'Pour l’équipe', en: 'For the team' },
        items: {
          fr: [
            'Vue d’ensemble : ventes du jour, panier moyen, couverts réservés, ventes sur 14 jours, meilleures ventes',
            'Tableau cuisine, avec des étapes différentes pour la livraison et le retrait',
            'Réservations du jour : placer, marquer absent, numéro de table',
            'Éditeur de carte bilingue avec photos, et bouton « épuisé » en un geste pendant le service',
            'Rôles : le personnel gère le service, seul le gérant modifie la carte et les zones',
          ],
          en: [
            'Overview: today’s sales, average ticket, covers booked, 14-day sales, best sellers',
            'Kitchen board with different steps for delivery and pickup',
            'Today’s bookings: seat, mark as no-show, table number',
            'Bilingual menu editor with photos, and a one-tap “sold out” switch during service',
            'Roles: staff run service, only the manager edits the menu and delivery areas',
          ],
        },
      },
    ],
    decisions: {
      fr: [
        'Les prix ne sont jamais repris du navigateur : chaque commande est recalculée sur le serveur à partir de la carte.',
        'Le statut d’un paiement est toujours vérifié auprès de FedaPay ou PayPal, jamais déduit de l’adresse de retour. La validation ne peut pas être appliquée deux fois.',
        'Pas de surréservation : les places sont calculées sur l’occupation maximale pendant les 2 heures de la table, et les réservations non payées libèrent leurs places au bout de 30 minutes.',
        'L’assistant IA ne répond qu’à partir des vraies données du restaurant (carte, horaires, zones, places libres), relues à chaque question. La clé reste sur le serveur, et des limites par visiteur et par jour protègent le quota gratuit.',
        'Sans clés de paiement, un paiement simulé clairement signalé remplace la page du prestataire : toute la démo se teste sans risque. Ajouter les clés suffit pour passer en réel.',
      ],
      en: [
        'Prices are never taken from the browser: every order is priced again on the server from the menu.',
        'Payment status is always confirmed with FedaPay or PayPal, never inferred from the return URL. Settling an order cannot happen twice.',
        'No double booking: seats are computed from peak occupancy over the table’s 2 hours, and unpaid bookings release their seats after 30 minutes.',
        'The AI assistant only answers from the restaurant’s real data (menu, hours, delivery areas, free tables), read again for every question. The key stays on the server, and per-visitor and daily limits protect the free quota.',
        'Without payment keys, a clearly labelled simulated checkout replaces the provider’s page, so the whole demo can be tried safely. Adding keys is enough to go live.',
      ],
    },
    figures: [
      { value: '38', label: { fr: 'tests automatisés', en: 'automated tests' } },
      { value: '3', label: { fr: 'moyens de paiement', en: 'payment methods' } },
      { value: 'FR / EN', label: { fr: 'site et back-office', en: 'site and back office' } },
    ],
    gallery: [
      { src: '/projects/excellence-menu.webp', alt: { fr: 'La carte, avec ajout au panier', en: 'The menu, with add to basket' } },
      { src: '/projects/excellence-reserve.webp', alt: { fr: 'Réservation d’une table par créneau', en: 'Booking a table by time slot' } },
      { src: '/projects/excellence-dashboard.webp', alt: { fr: 'Vue d’ensemble du back-office', en: 'Back office overview' } },
      { src: '/projects/excellence-mobile.webp', alt: { fr: 'Accueil sur mobile', en: 'Home page on mobile' }, mobile: true },
    ],
  },
  {
    slug: 'luxe-agency',
    name: 'Luxe Agency',
    kind: { fr: 'Immobilier · annonces et gestion locative', en: 'Real estate · listings and property management' },
    summary: {
      fr: 'Une plateforme pour une agence immobilière d’Afrique de l’Ouest : un site d’annonces avec visite 3D de chaque pièce, et un espace où le propriétaire gère ses biens, ses locataires, ses baux, ses loyers et ses quittances.',
      en: 'A platform for a West African real estate agency: a listings site with a 3D tour of every room, and a back office where the landlord manages properties, tenants, leases, rent and receipts.',
    },
    context: {
      fr: 'Projet de démonstration : les biens, les personnes et les montants sont fictifs.',
      en: 'Demonstration project: properties, people and amounts are fictional.',
    },
    stack: ['Laravel 12', 'React', 'TypeScript', 'Three.js', 'Leaflet', 'Tailwind CSS'],
    liveUrl: 'http://luxe-agency.kesug.com',
    codeUrl: 'https://github.com/Ars98-dji/Luxe-Agency',
    demoLogin: {
      email: 'demo@luxe-agency.com',
      password: 'demo2026',
      note: { fr: 'Espace propriétaire. Les données reviennent à zéro chaque jour.', en: 'Landlord back office. Data resets every day.' },
    },
    cover: { src: '/projects/luxe-home.webp', alt: { fr: 'Page d’accueil de Luxe Agency', en: 'Luxe Agency home page' } },
    highlights: {
      fr: ['Visite 3D générée à partir des vraies dimensions', 'Loyers, impayés et quittances PDF automatiques', 'Recherche avec carte et filtres partageables'],
      en: ['3D tour built from real room dimensions', 'Rent, arrears and automatic PDF receipts', 'Map search with shareable filters'],
    },
    need: {
      fr: 'Une agence qui loue et vend des biens à Cotonou, Abidjan et Lomé doit convaincre des clients qui ne peuvent pas toujours visiter, et suivre chaque mois des dizaines de loyers. Les tableurs et les reçus écrits à la main ne suffisent plus.',
      en: 'An agency renting and selling properties in Cotonou, Abidjan and Lomé has to convince clients who cannot always visit, and track dozens of rents every month. Spreadsheets and handwritten receipts no longer cut it.',
    },
    built: [
      {
        title: { fr: 'Site public', en: 'Public site' },
        items: {
          fr: [
            'Recherche par ville, type, budget, chambres, surface et équipements, avec les filtres dans l’adresse pour partager une recherche',
            'Vue liste ou carte (OpenStreetMap) avec les prix sur les repères',
            'Fiche de bien avec galerie, plan des pièces, localisation et demande de visite',
            'Visite 3D de chaque pièce : vue d’ensemble ou à hauteur d’œil, lumière de jour ou de nuit, meublé ou vide, couleurs des murs à essayer',
            'Aperçu correct (photo et titre) quand un bien est partagé sur WhatsApp ou LinkedIn',
          ],
          en: [
            'Search by city, type, budget, bedrooms, area and amenities, with filters kept in the URL so a search can be shared',
            'List or map view (OpenStreetMap) with prices on the markers',
            'Property page with gallery, room plan, location and viewing request',
            '3D tour of every room: overview or eye level, day or night light, furnished or empty, wall colours to try',
            'Proper preview (photo and title) when a property is shared on WhatsApp or LinkedIn',
          ],
        },
      },
      {
        title: { fr: 'Espace propriétaire', en: 'Landlord back office' },
        items: {
          fr: [
            'Tableau de bord : taux d’occupation, loyers encaissés et attendus, impayés, graphique sur 12 mois',
            'Éditeur de biens bilingue, photos redimensionnées automatiquement, éditeur de pièces avec aperçu 3D en direct',
            'Locataires et baux : créer un bail planifie automatiquement tous les loyers',
            'Suivi des loyers avec paiements partiels (Mobile Money, espèces, virement, carte) et quittances PDF en français ou en anglais',
            'Demandes de visite, messages et suivi des interventions avec leurs coûts',
          ],
          en: [
            'Dashboard: occupancy, rent collected vs expected, arrears, 12-month chart',
            'Bilingual property editor, automatically resized photos, room editor with live 3D preview',
            'Tenants and leases: creating a lease schedules every month’s rent',
            'Rent tracking with partial payments (Mobile Money, cash, transfer, card) and PDF receipts in French or English',
            'Viewing requests, messages and maintenance tracking with costs',
          ],
        },
      },
    ],
    decisions: {
      fr: [
        'Les pièces 3D sont générées à partir de leurs dimensions : aucun fichier 3D à produire ni à héberger, et la bibliothèque 3D n’est chargée que sur les pages qui en ont besoin.',
        'Le statut d’un loyer (payé, partiel, en retard) est calculé à partir des montants et des dates, jamais stocké : il ne peut pas devenir faux.',
        'Chaque propriétaire ne voit que ses propres biens et locataires, et c’est vérifié côté serveur, pas seulement masqué dans l’interface.',
        'Le site et l’API partagent la même adresse et une session sécurisée : pas de jeton stocké dans le navigateur.',
      ],
      en: [
        '3D rooms are generated from their dimensions: no 3D files to produce or host, and the 3D library only loads on the pages that need it.',
        'Rent status (paid, partial, overdue) is derived from amounts and dates, never stored, so it cannot drift.',
        'Each landlord only sees their own properties and tenants, enforced on the server, not just hidden in the interface.',
        'The site and the API share one address and a secure session: no token stored in the browser.',
      ],
    },
    figures: [
      { value: '24', label: { fr: 'tests automatisés', en: 'automated tests' } },
      { value: '3D', label: { fr: 'visite de chaque pièce', en: 'tour of every room' } },
      { value: 'FR / EN', label: { fr: 'jusqu’aux quittances PDF', en: 'down to PDF receipts' } },
    ],
    gallery: [
      { src: '/projects/luxe-tour.webp', alt: { fr: 'Visite 3D d’un séjour', en: '3D tour of a living room' } },
      { src: '/projects/luxe-list.webp', alt: { fr: 'Recherche de biens avec filtres', en: 'Property search with filters' } },
      { src: '/projects/luxe-dashboard.webp', alt: { fr: 'Tableau de bord du propriétaire', en: 'Landlord dashboard' } },
      { src: '/projects/luxe-mobile.webp', alt: { fr: 'Accueil sur mobile', en: 'Home page on mobile' }, mobile: true },
    ],
  },
  {
    slug: 'tatlight',
    name: 'TatLight',
    kind: { fr: 'Boutique de contenus numériques', en: 'Digital content store' },
    summary: {
      fr: 'Une boutique en ligne d’ebooks, de modèles et de formations : paiement par Mobile Money ou carte, téléchargement dès le paiement confirmé, programme de fidélité et espace client.',
      en: 'An online store for e-books, templates and courses: payment by Mobile Money or card, download as soon as payment is confirmed, a loyalty programme and a customer area.',
    },
    context: {
      fr: 'Projet personnel : le catalogue en ligne est un catalogue de démonstration.',
      en: 'Personal project: the online catalogue is a demonstration catalogue.',
    },
    stack: ['Django', 'Django REST', 'React', 'TypeScript', 'FedaPay', 'Tailwind CSS'],
    liveUrl: 'https://tatlight.pythonanywhere.com',
    codeUrl: 'https://github.com/Ars98-dji/tatlight',
    demoLogin: {
      email: 'client@demo.tatlight.app',
      password: 'demo2026',
      note: { fr: 'Compte client. Un compte admin en lecture seule est aussi proposé sur la page de connexion.', en: 'Customer account. A read-only admin account is also offered on the login page.' },
    },
    cover: { src: '/projects/tatlight-home.webp', alt: { fr: 'Page d’accueil de TatLight', en: 'TatLight home page' } },
    highlights: {
      fr: ['Paiement MTN MoMo, Moov Money, Celtiis et carte', 'Fichiers payants protégés, réservés aux acheteurs', 'Programme de fidélité à paliers'],
      en: ['MTN MoMo, Moov Money, Celtiis and card payments', 'Paid files protected, buyers only', 'Tiered loyalty programme'],
    },
    need: {
      fr: 'Un créateur qui vend des ebooks ou des formations par WhatsApp doit vérifier chaque paiement à la main puis envoyer le fichier, et rien n’empêche le fichier de circuler. Il faut une boutique où le client paie avec le Mobile Money qu’il utilise déjà et reçoit son contenu tout seul.',
      en: 'A creator selling e-books or courses over WhatsApp has to check every payment by hand and then send the file, and nothing stops the file from being passed around. They need a store where customers pay with the Mobile Money they already use and get their content automatically.',
    },
    built: [
      {
        title: { fr: 'Boutique', en: 'Store' },
        items: {
          fr: [
            'Catalogue par catégorie avec recherche, tri, avis vérifiés et sélection mise en avant',
            'Panier, codes promo et paiement FedaPay (MTN MoMo, Moov Money, Celtiis, carte)',
            'Confirmation automatique de la commande au retour du paiement',
            'Site entièrement en français et en anglais, y compris les données renvoyées par le serveur',
          ],
          en: [
            'Catalogue by category with search, sorting, verified reviews and a featured pick',
            'Basket, promo codes and FedaPay checkout (MTN MoMo, Moov Money, Celtiis, card)',
            'Order confirmed automatically when the customer returns from payment',
            'Whole site in French and English, including data sent by the server',
          ],
        },
      },
      {
        title: { fr: 'Espace client et administration', en: 'Customer area and admin' },
        items: {
          fr: [
            'Bibliothèque des contenus achetés avec téléchargement protégé',
            'Historique des commandes, points de fidélité, paliers Bronze à Platine et récompenses',
            'Compte avec vérification de l’e-mail, mot de passe oublié et suppression du compte',
            'Back-office : produits, catégories, commandes, clients, codes promo, avis, fidélité, newsletter et messages',
          ],
          en: [
            'Library of purchased content with protected downloads',
            'Order history, loyalty points, Bronze to Platinum tiers and rewards',
            'Account with e-mail verification, password reset and account deletion',
            'Back office: products, categories, orders, customers, promo codes, reviews, loyalty, newsletter and messages',
          ],
        },
      },
    ],
    decisions: {
      fr: [
        'Les fichiers payants sont stockés hors du dossier public : ils ne sont remis qu’à un compte connecté qui a payé la commande.',
        'La boutique et l’API sont servies par Django à la même adresse, ce qui simplifie l’hébergement et supprime toute configuration entre domaines.',
        'Les comptes de démo sont protégés (pas de changement d’e-mail ni de mot de passe) et se remettent à zéro tout seuls chaque jour.',
      ],
      en: [
        'Paid files are stored outside the public folder: they are only handed to a signed-in account that paid for the order.',
        'The store and the API are served by Django from the same address, which keeps hosting simple and removes any cross-domain setup.',
        'Demo accounts are protected (no e-mail or password change) and reset themselves every day.',
      ],
    },
    figures: [
      { value: '46', label: { fr: 'tests automatisés', en: 'automated tests' } },
      { value: '4', label: { fr: 'moyens de paiement locaux', en: 'local payment methods' } },
      { value: 'FR / EN', label: { fr: 'site et données', en: 'site and data' } },
    ],
    gallery: [
      { src: '/projects/tatlight-catalogue.webp', alt: { fr: 'Catalogue des formations', en: 'Course catalogue' } },
      { src: '/projects/tatlight-dashboard.webp', alt: { fr: 'Espace client et fidélité', en: 'Customer area and loyalty' } },
      { src: '/projects/tatlight-mobile.webp', alt: { fr: 'Accueil sur mobile', en: 'Home page on mobile' }, mobile: true },
    ],
  },
];

export const findProject = (slug: string | undefined) => projects.find((p) => p.slug === slug);
