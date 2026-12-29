export interface ScientificReference {
  id: string;
  apaCitation: string;
  topicTag: string;
  doiUrl: string;
  europePmcUrl: string;
}

export const VERIFIED_REFERENCES: ScientificReference[] = [
  {
    id: 'epmc-soil-compost',
    topicTag: 'Suelos volcánicos y compostaje',
    apaCitation:
      'Ramos-Romero, S., Gavilanes-Terán, I., Idrovo-Novillo, J., et al. (2026). Production of Composts from Cheese Whey and Agro-Livestock and Their Valorization in Volcanic-Ash-Affected Soil Cultivated with Lactuca sativa L. Plants, 15(10), 1507.',
    doiUrl: 'https://doi.org/10.3390/plants15101507',
    europePmcUrl: 'https://europepmc.org/article/PMC/PMC13210563'
  },
  {
    id: 'epmc-ipm-bemisia',
    topicTag: 'Entomología y control biológico',
    apaCitation:
      'Jha, V., Kakkar, G., Dahal, S., Osborne, L. S., & McKenzie, C. L. (2026). Neonic stewardship for MED Bemisia tabaci management: evaluating insecticide alternatives and biological control compatibility in greenhouse ornamentals. Frontiers in Insect Science.',
    doiUrl: 'https://doi.org/10.3389/finsc.2026.1925775',
    europePmcUrl: 'https://europepmc.org/article/PMC/PMC13824000'
  },
  {
    id: 'epmc-drip-irrigation',
    topicTag: 'Riego por goteo y eficiencia hídrica',
    apaCitation:
      'Wang, J. (2026). Effects of On-Farm Pond Storage on Irrigation Timing, Kernel Number and Water Use of Drip-Irrigated Spring Wheat Under Canal Rotation. Plants, 15(22), 3547.',
    doiUrl: 'https://doi.org/10.3390/plants15223547',
    europePmcUrl: 'https://europepmc.org/article/PMC/PMC13807579'
  },
  {
    id: 'epmc-coffee-agroforestry',
    topicTag: 'Caficultura y agroforestería',
    apaCitation:
      'Faronny, D. I., Rahma, M. J., Pradhana, A., et al. (2026). Phenotypic Variability of Liberoid Coffee Across Landscapes: Foundational Insights for Coffee-based Agroforestry. Tropical Life Sciences Research, 37(3).',
    doiUrl: 'https://doi.org/10.21315/tlsr2026.37.3.3',
    europePmcUrl: 'https://europepmc.org/article/PMC/PMC13743191'
  }
];

export function pickReferencesForCourse(courseName: string, area: string): ScientificReference[] {
  const low = `${courseName} ${area}`.toLowerCase();
  if (low.includes('entomolog') || low.includes('sanidad') || low.includes('plaga')) {
    return [VERIFIED_REFERENCES[1], VERIFIED_REFERENCES[0]];
  }
  if (low.includes('riego') || low.includes('agua') || low.includes('hidr') || low.includes('prácticas')) {
    return [VERIFIED_REFERENCES[2], VERIFIED_REFERENCES[0]];
  }
  if (low.includes('café') || low.includes('cafe') || low.includes('agroforest')) {
    return [VERIFIED_REFERENCES[3], VERIFIED_REFERENCES[0]];
  }
  return [VERIFIED_REFERENCES[0], VERIFIED_REFERENCES[2]];
}
