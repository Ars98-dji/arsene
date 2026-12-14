// data/projects.ts
import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'luxe-agency',
    title: 'Luxe Agency',
    category: 'Immobilier de Prestige',
    year: '2024',
    description: 'Une plateforme immobilière haut de gamme avec une expérience utilisateur ultra-fluide.',
    longDescription: 'Luxe Agency redéfinit la recherche de biens immobiliers d\'exception. Ce projet met l\'accent sur une interface minimaliste où chaque pixel compte. J\'ai intégré des filtres de recherche complexes, une gestion de galerie haute performance et une architecture backend robuste pour garantir une rapidité de chargement exemplaire.',
    tags: ['React', 'FastAPI', 'Tailwind CSS', 'PostgreSQL'],
    thumbnail: 'https://raw.githubusercontent.com/Ars98-dji/site-images/main/images/photo-7.jpg',
    screenshots: [
      'https://raw.githubusercontent.com/Ars98-dji/site-images/main/images/photo-7.jpg',
      'https://raw.githubusercontent.com/Ars98-dji/site-images/main/images/photo-8.jpg',
      'https://raw.githubusercontent.com/Ars98-dji/site-images/main/images/photo-9.jpg'
    ],
    url: 'https://luxe-agency.vercel.app/',
    
  },
  {
    id: 'excellence-gastronomie',
    title: "L'Excellence Gastronomie",
    category: 'Gastronomie Étoilée',
    year: '2024',
    description: 'Site vitrine et système de réservation immersif pour un restaurant de luxe.',
    longDescription: 'Ce projet est une fusion entre l\'art culinaire et le design numérique. L\'interface utilise des animations subtiles pour guider l\'utilisateur à travers le menu. Un système de réservation en temps réel a été développé pour offrir une gestion simplifiée aux restaurateurs tout en restant élégant pour les clients.',
    tags: ['Next.js', 'Framer Motion', 'Django', 'Supabase'],
    thumbnail: 'https://raw.githubusercontent.com/Ars98-dji/site-images/main/images/photo-1.jpg',
    screenshots: [
      'https://raw.githubusercontent.com/Ars98-dji/site-images/main/images/photo-1.jpg',
      'https://raw.githubusercontent.com/Ars98-dji/site-images/main/images/photo-2.jpg',
        'https://raw.githubusercontent.com/Ars98-dji/site-images/main/images/photo-3.jpg'
    ],
    url: 'https://excellence-but4.vercel.app/',
   
  },
  {
    id: 'tatlight',
    title: 'TatLight',
    category: 'Marketplace de contenus digitaux',
    year: '2026',
    description: 'Plateforme de vente d\'ebooks, templates et formations, avec paiement Mobile Money et programme de fidélité.',
    longDescription: 'TatLight permet à des créateurs de vendre leurs contenus numériques (ebooks, templates, formations) et à leurs clients de les acheter en quelques clics. Le backend Django gère les comptes avec vérification d\'e-mail, le catalogue, les commandes, les codes promo, les avis et un programme de points de fidélité. Le paiement passe par FedaPay (MTN MoMo, Moov Money, carte bancaire), avec confirmation automatique de la commande au retour du paiement. Un espace client et un back-office d\'administration complètent la plateforme.',
    tags: ['React', 'TypeScript', 'Django REST', 'FedaPay', 'Mobile Money'],
    thumbnail: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=1200&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80'
    ],
    url: '',
  }
];
