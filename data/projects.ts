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
    id: 'ice-hub-experience',
    title: 'ICE HUB Experience',
    category: 'Content Management',
    year: '2023',
    description: 'Ecosystème numérique puissant pour la gestion et diffusion de contenus créatifs.',
    longDescription: 'ICE HUB est une plateforme polyvalente permettant aux créateurs de gérer leurs portfolios média. Qu\'il s\'agisse de photographie, de musique ou d\'eBooks, l\'outil propose des tableaux de bord analytiques et une interface de personnalisation complète pour chaque utilisateur.',
    tags: ['React', 'Node.js', 'Cloudinary', 'Tailwind'],
    thumbnail: 'https://raw.githubusercontent.com/Ars98-dji/site-images/main/images/photo-4.jpg',
    screenshots: [
      'https://raw.githubusercontent.com/Ars98-dji/site-images/main/images/photo-4.jpg',
      'https://raw.githubusercontent.com/Ars98-dji/site-images/main/images/photo-5.jpg',
      'https://raw.githubusercontent.com/Ars98-dji/site-images/main/images/photo-6.jpg'
    ],
    url: 'https://excellence-1h1e.vercel.app/',
   
  }
];
