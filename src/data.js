export const LINKS = {
  github: 'https://github.com/Yves-marcel',
  linkedin: 'https://www.linkedin.com/in/yvesmarcel-mangoua-b26725159/',
  email: 'mangahua@gmail.com',
  whatsapp: { label: '+225 07 09 42 88 73', url: 'https://wa.me/2250709428873' },
}

export const NAV = [
  ['À propos', '#apropos'],
  ['Expertise', '#expertise'],
  ['Parcours', '#parcours'],
  ['Réalisations', '#realisations'],
  ['Projets', '#projets'],
  ['Contact', '#contact'],
]

export const STATS = [
  [7, '+', "ans d'expérience professionnelle"],
  [10, '', 'sites et applications en ligne'],
  [4, '', 'opérateurs Mobile Money intégrés'],
  [15, '+', 'technologies maîtrisées en production'],
]

export const SERVICES = [
  ['Analyse & conception', 'Recueil et analyse des besoins, modélisation des processus métier et des bases de données relationnelles, rédaction de spécifications.'],
  ['Développement Full Stack', 'Applications web sur mesure avec Laravel côté serveur et Vue.js, React ou Angular côté interface, en architecture MVC.'],
  ['APIs & intégrations', "Conception d'APIs REST et GraphQL documentées (Swagger/OpenAPI), intégration de services tiers et de solutions de paiement."],
  ['Dashboards & back-office', 'Tableaux de bord et back-offices administratifs avec Filament et Livewire, pensés pour les équipes opérationnelles.'],
  ['Qualité & DevOps', 'Tests automatisés (PHPUnit, Laravel Dusk, Vitest, Jest), conteneurs Docker et pipelines CI/CD pour des livraisons sereines.'],
  ['Conseil & accompagnement', 'Audit de plateformes existantes, maintenance corrective et évolutive, accompagnement dans les projets de digitalisation.'],
]

export const BEYOND = [
  ['Gestion de projets et de produits', ['Gestion de projets', 'Méthodes Agiles et Scrum', 'Gestion de produits numériques']],
  ['Stratégie et développement des affaires', ['Analyse des besoins métiers', 'Transformation numérique', 'Planification stratégique']],
  ['Leadership et résolution de problèmes', ['Leadership technique', 'Résolution de problèmes']],
]

export const JOBS = [
  { date: "Avr. 2025 — Aujourd'hui", title: 'Développeur Full Stack & Consultant', company: 'Indépendant', now: true,
    items: ['Conception de solutions web adaptées aux besoins métiers', 'Applications Full Stack et APIs REST', 'Architecture applicative et modélisation de bases de données', 'Conseil technique et accompagnement à la digitalisation'] },
  { date: 'Avr. 2024 — Avr. 2025', title: 'Développeur Full Stack', company: 'Paymetrust',
    items: ["Développement et évolution d'une plateforme de services financiers", 'APIs REST de gestion des utilisateurs et des transactions', 'Intégration de Wave, Orange Money, Moov Money et MTN Mobile Money', 'Sécurisation et optimisation des flux transactionnels'] },
  { date: 'Oct. 2023 — Avr. 2024', title: 'Consultant Développeur Back-end', company: 'Maara Group / Infinity Africa',
    items: ['Applications web sur mesure avec Laravel', 'APIs REST et architecture MVC', 'Dashboards administratifs avec Filament'] },
  { date: 'Août 2023 — Oct. 2023', title: 'Développeur Full Stack freelance', company: 'Learn&Shine & MooBicom',
    items: ['Applications sur mesure Laravel, Vue.js et PostgreSQL', "Back-offices Filament et intégration d'APIs de paiement", 'Conteneurs Docker et workflows CI/CD', 'Audit et maintenance de plateformes existantes'] },
  { date: 'Juil. 2019 — Août 2023', title: 'Développeur Logiciel & Analyste Développeur', company: "Côte d'Ivoire PME",
    items: ['Analyse des besoins et des processus métier', "Conception et développement d'applications de gestion", "Maintenance corrective et évolutive, résolution d'incidents", 'Collaboration étroite avec les utilisateurs et équipes métier'] },
]

export const SITES = [
  ['ediqia', 'Application SaaS · avec Qenium', 'Ediqia', "Application de gestion pour entrepreneurs, TPE et PME : facturation, comptabilité conforme SYSCOHADA, trésorerie, stocks, CRM, tableaux de bord et application mobile. Développée avec l'agence Qenium.", 'https://www.ediqia.com'],
  ['guedson', 'Transit & logistique', 'Guedson & Co Inter Trade', "Site vitrine d'un transitaire import-export : services de transit, logistique et suivi des opérations internationales.", 'https://guedsonandcointertrade.com'],
  ['ckh-energies', 'Énergie & BTP', 'CKH Énergies et Solutions', "Site corporate d'une entreprise de génie électrique et BTP : expertises, méthodologie, engagements et prise de contact.", 'https://ckhenergies.com'],
  ['infinity-finance', 'Finance', 'Infinity Africa Finance', "Banque d'affaires dédiée aux PME africaines : présentation des offres de financement et du programme d'accompagnement.", 'https://infinity-africa.finance'],
  ['infinity-ventures', 'Venture capital', 'Infinity Africa Ventures', 'Venture builder et fonds de capital-risque : portefeuille de ventures, Founders Academy, blog et FAQ.', 'https://infinity-africa.ventures'],
  ['infinity-capital', 'Investissement', 'Infinity Africa Capital', "Plateforme d'investissement à impact : croissance financière et développement durable en Afrique.", 'https://infinity-africa.capital'],
  ['infinity-properties', 'Immobilier', 'Infinity Africa Properties', 'Site immobilier « IMMO 3.0 » avec espace client, services, projets et vitrine des programmes.', 'https://infinity-africa.properties'],
  ['infinity-africa', 'Groupe', 'Infinity Africa', 'Site institutionnel du groupe : vision, filiales, actualités et contact.', 'https://infinity-africa.com'],
  ['qenium', 'Agence digitale', 'Qenium', "Site d'une agence digitale : pôles Technology, Consulting et Institute, études de cas, blog et espace carrières.", 'https://www.qenium.com'],
  ['prseb', 'Éducation · secteur public', 'Projet PRSEB', 'Portail du Programme de Renforcement du Système Éducatif de Base : documentation, passation des marchés, galerie médias et dépôt de plaintes.', 'https://projet-prseb.ci'],
].map(([img, cat, name, desc, url]) => ({ img: `images/${img}.webp`, cat, name, desc, url, host: url.replace(/^https?:\/\//, '') }))

export const PROJECTS = [
  ['fin', 'Plateforme de services financiers', "Évolution d'une plateforme fintech chez Paymetrust : APIs REST de gestion des utilisateurs et des transactions, nouvelles fonctionnalités métier, sécurisation et optimisation des flux transactionnels.", ['Laravel', 'API REST', 'MySQL', 'Sécurité']],
  ['pay', 'Passerelle de paiement multi-opérateurs', "Intégration des quatre grands opérateurs Mobile Money de Côte d'Ivoire dans un même flux de paiement : initiation, callbacks et suivi des statuts de transaction.", ['Wave', 'Orange Money', 'MTN MoMo', 'Moov Money']],
  ['adm', 'Back-offices & dashboards administratifs', "Conception de tableaux de bord et d'interfaces d'administration pour les équipes opérationnelles : gestion des données, filtres, statuts et reporting.", ['Laravel', 'Filament', 'Livewire', 'Tailwind CSS']],
  ['app', 'Applications de gestion métier sur mesure', "Analyse des processus, modélisation de la base de données puis développement d'applications de gestion complètes, conteneurisées et livrées en continu.", ['Vue.js', 'PostgreSQL', 'Docker', 'CI/CD']],
]

export const STACK = [
  ['Backend', ['*PHP', '*Laravel', '*Filament', 'Livewire', 'C# .NET', 'ASP.NET Core', 'Python', 'POO', 'MVC']],
  ['Frontend', ['*Vue.js', '*JavaScript', '*TypeScript', 'React', 'Angular', 'Tailwind CSS', 'HTML5', 'CSS3', 'Bootstrap', 'jQuery']],
  ['Bases de données', ['*PostgreSQL', '*MySQL']],
  ['API & documentation', ['*REST API', 'GraphQL', 'Swagger / OpenAPI', 'Postman']],
  ['Tests', ['*PHPUnit', 'Laravel Dusk', 'Vitest', 'Jest']],
  ['DevOps & versioning', ['*Git', '*Docker', 'GitHub', 'CI/CD']],
]

export const MARQUEE = ['Laravel', 'C# .NET', 'Vue.js', 'ASP.NET Core', 'React', 'TypeScript', 'PostgreSQL', 'Filament', 'Docker', 'REST API', 'GraphQL', 'Livewire', 'Tailwind CSS', 'Mobile Money']

export const CERTS = [
  ['Écrivez du PHP maintenable avec les principes SOLID et les Design Patterns', 'OpenClassrooms'],
  ['Concevez votre site web avec PHP et MySQL', 'OpenClassrooms'],
  ['Démarrez votre projet avec Python', 'OpenClassrooms'],
  ['Écrivez du JavaScript pour le web', 'OpenClassrooms'],
  ['Simplifiez vos développements JavaScript avec jQuery', 'OpenClassrooms'],
  ['Apprenez à utiliser la ligne de commande dans un terminal', 'OpenClassrooms'],
]
