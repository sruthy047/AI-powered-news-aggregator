import heroDeepSpace from '../assets/images/hero_deep_space_1797762589924.jpg';
import articleSpaceTelescope from '../assets/images/article_space_telescope_1797762589983.jpg';
import articleAiResearch from '../assets/images/article_ai_research_1797762589735.jpg';
import articleCleanEnergy from '../assets/images/article_clean_energy_1797762590029.jpg';
import featuredTechInnovation from '../assets/images/featured_tech_innovation_1797762592864.jpg';
import featuredHealthScience from '../assets/images/featured_health_science_1797762592190.jpg';

export type CategoryId =
  | 'all'
  | 'space'
  | 'ai'
  | 'technology'
  | 'environment'
  | 'health';

export interface CategoryDefinition {
  id: CategoryId;
  label: string;
  navLabel: string;
  summary: string;
  externalUrl: string;
  externalSource: string;
}

export interface ArticleItem {
  id: string;
  primaryCategory: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  relatedCategories: Exclude<CategoryId, 'all'>[];
  title: string;
  description: string;
  date: string;
  sourceName: string;
  externalUrl: string;
  image: string;
  imageAlt: string;
  figureNumber: string;
}

export interface FeaturedSpotlight {
  id: string;
  categoryId: Exclude<CategoryId, 'all'>;
  kicker: string;
  title: string;
  summary: string;
  detailPoints: string[];
  buttonLabel: string;
  image: string;
  imageAlt: string;
  caption: string;
}

export interface ReferenceInstitution {
  name: string;
  focus: string;
  url: string;
}

export const HERO_MEDIA = {
  image: heroDeepSpace,
  alt: 'Next-generation orbital space telescope with hexagonal mirrors observing distant galaxies above the curved horizon of Earth',
};

export const CATEGORIES: CategoryDefinition[] = [
  {
    id: 'all',
    label: 'All Stories',
    navLabel: 'Home',
    summary: 'Selected reporting across astronomy, artificial intelligence, engineering, climate, and human health.',
    externalUrl: 'https://www.sciencedaily.com/',
    externalSource: 'ScienceDaily',
  },
  {
    id: 'space',
    label: 'Space & Astronomy',
    navLabel: 'Space',
    summary: 'Deep-sky observation, planetary missions, and next-generation orbital observatories.',
    externalUrl: 'https://science.nasa.gov/',
    externalSource: 'NASA Science',
  },
  {
    id: 'ai',
    label: 'Artificial Intelligence',
    navLabel: 'AI & Innovation',
    summary: 'Computational models reshaping experimental design, data synthesis, and discovery.',
    externalUrl: 'https://www.sciencedaily.com/news/computers_math/artificial_intelligence/',
    externalSource: 'ScienceDaily AI',
  },
  {
    id: 'technology',
    label: 'Technology',
    navLabel: 'Technology',
    summary: 'Photonic instrumentation, clean energy hardware, and precision engineering advances.',
    externalUrl: 'https://www.sciencedaily.com/news/matter_energy/engineering/',
    externalSource: 'ScienceDaily Engineering',
  },
  {
    id: 'environment',
    label: 'Environment',
    navLabel: 'Environment',
    summary: 'Renewable energy grids, ecological resilience, and sustainable global systems.',
    externalUrl: 'https://www.nationalgeographic.com/environment',
    externalSource: 'National Geographic',
  },
  {
    id: 'health',
    label: 'Health & Science',
    navLabel: 'Health',
    summary: 'Biomedical research, diagnostic imaging, and evidence-led advances in medicine.',
    externalUrl: 'https://www.sciencedaily.com/news/health_medicine/',
    externalSource: 'ScienceDaily Health',
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: 'space-telescope-early-universe',
    primaryCategory: 'space',
    categoryLabel: 'Space & Astronomy',
    relatedCategories: ['space', 'technology'],
    title: "NASA's Next Generation Space Telescope Opens New Windows to the Universe",
    description:
      'Discover how advanced space telescope technology is helping scientists observe distant galaxies and explore the mysteries of the early universe.',
    date: 'December 18, 2026',
    sourceName: 'NASA',
    externalUrl: 'https://science.nasa.gov/mission/webb/',
    image: articleSpaceTelescope,
    imageAlt: 'Infrared deep space field revealing spiral galaxies, luminous blue nebulae, and distant star clusters',
    figureNumber: 'Fig. 01',
  },
  {
    id: 'ai-transforming-research',
    primaryCategory: 'ai',
    categoryLabel: 'Artificial Intelligence',
    relatedCategories: ['ai', 'technology', 'health'],
    title: 'How Artificial Intelligence Is Transforming Scientific Research',
    description:
      "From analysing complex datasets to accelerating scientific discoveries, AI is changing how researchers approach some of the world's biggest challenges.",
    date: 'December 16, 2026',
    sourceName: 'ScienceDaily',
    externalUrl: 'https://www.sciencedaily.com/news/computers_math/artificial_intelligence/',
    image: articleAiResearch,
    imageAlt: 'Researchers inside a modern scientific institute reviewing molecular structures on a dark navy architectural display',
    figureNumber: 'Fig. 02',
  },
  {
    id: 'clean-energy-innovations',
    primaryCategory: 'environment',
    categoryLabel: 'Environment',
    relatedCategories: ['environment', 'technology'],
    title: 'New Innovations Are Shaping the Future of Clean Energy',
    description:
      'Explore emerging renewable energy technologies and innovative approaches that could help create a more sustainable future.',
    date: 'December 14, 2026',
    sourceName: 'National Geographic',
    externalUrl: 'https://www.nationalgeographic.com/environment/topic/renewable-energy',
    image: articleCleanEnergy,
    imageAlt: 'Aerial view of white offshore wind turbines aligned beside floating dark blue solar arrays along a calm morning coastline',
    figureNumber: 'Fig. 03',
  },
];

export const FEATURED_SPOTLIGHTS: FeaturedSpotlight[] = [
  {
    id: 'spotlight-technology',
    categoryId: 'technology',
    kicker: 'Editorial Focus · Technology & Engineering',
    title: 'Precision instruments driving the next decade of discovery',
    summary:
      'Behind every major scientific milestone sits a quiet breakthrough in optics, silicon photonics, and resilient materials. Our technology desk examines how laboratory engineering expands what researchers can measure and build.',
    detailPoints: [
      'Infrared optics and cryogenic mirrors enabling deeper astronomical imaging',
      'High-efficiency computing architectures supporting complex physical simulations',
      'Durable marine and grid-scale materials built for renewable power infrastructure',
    ],
    buttonLabel: 'Explore Technology',
    image: featuredTechInnovation,
    imageAlt: 'Precision quantum photonic silicon microchip wafer beside a crystal optical prism on dark brushed navy aluminum',
    caption: 'Fig. 04 — Photonic wafer architecture and optical beam-splitter assembly.',
  },
  {
    id: 'spotlight-health',
    categoryId: 'health',
    kicker: 'Special Report · Health & Science',
    title: 'Where computational research meets modern biomedicine',
    summary:
      'Advances in automated microscopy, molecular modelling, and diagnostic sensors are shortening the path from fundamental laboratory insight to practical clinical care worldwide.',
    detailPoints: [
      'Data-assisted protein analysis accelerating early-stage therapeutic screening',
      'High-resolution cellular imaging improving precision in pathology research',
      'Cross-disciplinary collaboration linking environmental science with public health',
    ],
    buttonLabel: 'Explore Health & Science',
    image: featuredHealthScience,
    imageAlt: 'Contemporary biomedical laboratory bench featuring a brushed steel microscope, clear glassware, and a researcher working in natural daylight',
    caption: 'Fig. 05 — Optical microscopy and analytical preparation inside a clinical research lab.',
  },
];

export const REFERENCE_INSTITUTIONS: ReferenceInstitution[] = [
  {
    name: 'NASA Science',
    focus: 'Astrophysics & Missions',
    url: 'https://science.nasa.gov/',
  },
  {
    name: 'European Space Agency',
    focus: 'Space Exploration & Earth',
    url: 'https://www.esa.int/',
  },
  {
    name: 'ScienceDaily',
    focus: 'Peer-Reviewed Research',
    url: 'https://www.sciencedaily.com/',
  },
  {
    name: 'National Geographic',
    focus: 'Environment & Discovery',
    url: 'https://www.nationalgeographic.com/science',
  },
];

export function getArticlesByCategory(category: CategoryId): ArticleItem[] {
  if (category === 'all') {
    return ARTICLES;
  }
  return ARTICLES.filter((article) => article.relatedCategories.includes(category));
}
