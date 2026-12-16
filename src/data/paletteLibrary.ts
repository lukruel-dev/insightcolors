export type PaletteCategory =
  | 'Todas'
  | 'Exemplos 60-30-10'
  | 'Azuis & Cianos'
  | 'Verdes'
  | 'Vermelhos & Rosas'
  | 'Roxos & Lavandas'
  | 'Laranjas & Dourados'
  | 'Neutros & Terrosos';

export interface LibraryPalette {
  id: string;
  name: string;
  category: Exclude<PaletteCategory, 'Todas'>;
  colors: string[];
  /** Index of the best anchor color for 60% / 10% Golden Ratio generation */
  anchorIndex: number;
  /** When true, colors[0]=60%, colors[1]=30%, colors[2]=10% are applied verbatim */
  is603010?: boolean;
}

export const LIBRARY_CATEGORIES: PaletteCategory[] = [
  'Todas',
  'Exemplos 60-30-10',
  'Azuis & Cianos',
  'Verdes',
  'Vermelhos & Rosas',
  'Roxos & Lavandas',
  'Laranjas & Dourados',
  'Neutros & Terrosos',
];

export const PALETTE_LIBRARY: LibraryPalette[] = [
  // Exemplos 60-30-10 (do topo do dashboard)
  {
    id: 'ex-reel-aureo',
    name: 'Reel Áureo (137.5°)',
    category: 'Exemplos 60-30-10',
    colors: ['#A2005D', '#E587BD', '#00DDFF'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-cafune',
    name: 'Cafuné',
    category: 'Exemplos 60-30-10',
    colors: ['#FBE38E', '#3A2218', '#255BFF'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-faisca',
    name: 'Faísca',
    category: 'Exemplos 60-30-10',
    colors: ['#121417', '#D9DCE1', '#FF5A1F'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-raiz',
    name: 'Raiz',
    category: 'Exemplos 60-30-10',
    colors: ['#06392C', '#CDB9FF', '#E6FF3A'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-sessao',
    name: 'Sessão',
    category: 'Exemplos 60-30-10',
    colors: ['#18151D', '#D8D5DE', '#FFB21E'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-mare',
    name: 'Maré',
    category: 'Exemplos 60-30-10',
    colors: ['#F2F4F1', '#0B4A45', '#D92D24'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-trama',
    name: 'Trama',
    category: 'Exemplos 60-30-10',
    colors: ['#E6E4E1', '#2E3440', '#2A55EB'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-esquadro',
    name: 'Esquadro',
    category: 'Exemplos 60-30-10',
    colors: ['#172D4D', '#F4F1EA', '#B58A45'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-recife',
    name: 'Recife',
    category: 'Exemplos 60-30-10',
    colors: ['#CFEBE1', '#002941', '#FD6E6E'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-farejo',
    name: 'Farejo',
    category: 'Exemplos 60-30-10',
    colors: ['#F5EBD9', '#3F5228', '#D8492E'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-atlas',
    name: 'Atlas (Banco)',
    category: 'Exemplos 60-30-10',
    colors: ['#F4F6FA', '#082D5B', '#0FA3A3'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-lastro',
    name: 'Lastro (Patrimônio)',
    category: 'Exemplos 60-30-10',
    colors: ['#0D1B2A', '#7D8794', '#CBA35C'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-rumo',
    name: 'Rumo (Corretora)',
    category: 'Exemplos 60-30-10',
    colors: ['#F5F8F5', '#0E4D3A', '#2FBF71'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-volta',
    name: 'Volta (Kart)',
    category: 'Exemplos 60-30-10',
    colors: ['#1E2226', '#E9ECEF', '#14D9C4'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-giro',
    name: 'Giro (Dança)',
    category: 'Exemplos 60-30-10',
    colors: ['#F4F2EE', '#4A2545', '#00875A'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-lente',
    name: 'Lente (Fotografia)',
    category: 'Exemplos 60-30-10',
    colors: ['#EFE9E1', '#1D2B4F', '#CC1E7E'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-nordlys',
    name: 'Nordlys (Cabins)',
    category: 'Exemplos 60-30-10',
    colors: ['#0B1426', '#EEF2F6', '#3DF5A6'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-volt',
    name: 'Volt (Electric Car)',
    category: 'Exemplos 60-30-10',
    colors: ['#17181B', '#ECE8E1', '#FF5A1F'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-haven',
    name: 'Haven (Cliff Spa)',
    category: 'Exemplos 60-30-10',
    colors: ['#2A1E38', '#E6E1F2', '#FF7A59'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-stride',
    name: 'Stride (Running Club)',
    category: 'Exemplos 60-30-10',
    colors: ['#C15534', '#F2EBDC', '#B6FF2E'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-vault',
    name: 'Vault (Fintech Card)',
    category: 'Exemplos 60-30-10',
    colors: ['#060B20', '#DCEBFF', '#FF5C7A'],
    anchorIndex: 0,
    is603010: true,
  },
  {
    id: 'ex-sundae',
    name: 'Sundae (Ice Cream)',
    category: 'Exemplos 60-30-10',
    colors: ['#F35696', '#B81228', '#FFF04D'],
    anchorIndex: 0,
    is603010: true,
  },
  // Azuis & Cianos
  {
    id: 'arctic-ice',
    name: 'Arctic Ice',
    category: 'Azuis & Cianos',
    colors: ['#0B2A3D', '#104E6F', '#1E7EA0', '#4DB6D6', '#A9E4F7', '#E6F8FF'],
    anchorIndex: 1,
  },
  {
    id: 'electric-cyan',
    name: 'Electric Cyan',
    category: 'Azuis & Cianos',
    colors: ['#001F2E', '#003E5C', '#007EA7', '#00C2FF', '#7BEFFF', '#E6FCFF'],
    anchorIndex: 2,
  },
  {
    id: 'glacier-blue',
    name: 'Glacier Blue',
    category: 'Azuis & Cianos',
    colors: ['#0A1F44', '#0D3E7C', '#1579E6', '#5BAFF9', '#B9DEFF', '#EAF6FF'],
    anchorIndex: 1,
  },
  {
    id: 'indigo-night',
    name: 'Indigo Night',
    category: 'Azuis & Cianos',
    colors: ['#0B0F2B', '#1A1F5A', '#3A43D6', '#8B8EFF', '#D6D9FF', '#F2F4FF'],
    anchorIndex: 1,
  },
  {
    id: 'ocean-abyss',
    name: 'Ocean Abyss',
    category: 'Azuis & Cianos',
    colors: ['#001F3F', '#003F6B', '#006DA6', '#00AEEF', '#8EDAFF', '#E6F8FF'],
    anchorIndex: 1,
  },
  {
    id: 'royal-sapphire',
    name: 'Royal Sapphire',
    category: 'Azuis & Cianos',
    colors: ['#091747', '#0D2C8E', '#1746A2', '#3B82F6', '#7DB2FF', '#E6F0FF'],
    anchorIndex: 1,
  },
  {
    id: 'sky-blue',
    name: 'Sky Blue',
    category: 'Azuis & Cianos',
    colors: ['#78C6FF', '#9DD7FF', '#BCE7FF', '#D6F0FF', '#EAF7FF', '#F5FBFF'],
    anchorIndex: 0,
  },
  {
    id: 'teal-ocean',
    name: 'Teal Ocean',
    category: 'Azuis & Cianos',
    colors: ['#062C30', '#0B6B6E', '#0FA3A8', '#2ED4C7', '#82ECE4', '#D9FAF6'],
    anchorIndex: 1,
  },
  {
    id: 'tropical-aqua',
    name: 'Tropical Aqua',
    category: 'Azuis & Cianos',
    colors: ['#004D4D', '#007E7A', '#00B3A6', '#34DCC7', '#A6F4EA', '#E8FFFB'],
    anchorIndex: 1,
  },

  // Verdes
  {
    id: 'cyber-lime',
    name: 'Cyber Lime',
    category: 'Verdes',
    colors: ['#0B1405', '#1F3D0D', '#4A7C0E', '#8FD728', '#C7F45B', '#EAFED6'],
    anchorIndex: 1,
  },
  {
    id: 'emerald',
    name: 'Emerald',
    category: 'Verdes',
    colors: ['#0D6E5D', '#14A085', '#2EC7A4', '#6DE7C1', '#B5F5DB', '#E8FFF5'],
    anchorIndex: 0,
  },
  {
    id: 'midnight-emerald',
    name: 'Midnight Emerald',
    category: 'Verdes',
    colors: ['#071D16', '#0E3B2E', '#174D38', '#2E7D5B', '#5EBE97', '#D6F7E8'],
    anchorIndex: 1,
  },
  {
    id: 'mint-chocolate',
    name: 'Mint Chocolate',
    category: 'Verdes',
    colors: ['#3B1F14', '#6B3A24', '#A67B5B', '#B3E6C7', '#D9F7E8', '#F4FFF8'],
    anchorIndex: 0,
  },
  {
    id: 'olive-luxe',
    name: 'Olive Luxe',
    category: 'Verdes',
    colors: ['#2B3A0A', '#4D6B17', '#7A9F2A', '#B4D658', '#D9EC9A', '#F5FAE6'],
    anchorIndex: 1,
  },
  {
    id: 'pistachio',
    name: 'Pistachio',
    category: 'Verdes',
    colors: ['#1B3B1A', '#2E5D2C', '#5B8F43', '#8FCF6A', '#C7E9A5', '#F3FBE6'],
    anchorIndex: 1,
  },
  {
    id: 'star-fruit',
    name: 'Star Fruit',
    category: 'Verdes',
    colors: ['#3E6B0A', '#7DBA2E', '#CDE72B', '#FFD700', '#FFF6C3'],
    anchorIndex: 0,
  },

  // Vermelhos & Rosas
  {
    id: 'cherry-cola',
    name: 'Cherry Cola',
    category: 'Vermelhos & Rosas',
    colors: ['#2B010B', '#540012', '#8F001A', '#D4193C', '#FF6B7A', '#FFE7EA'],
    anchorIndex: 2,
  },
  {
    id: 'dusty-rose',
    name: 'Dusty Rose',
    category: 'Vermelhos & Rosas',
    colors: ['#381A27', '#6E2D40', '#98546D', '#C27C92', '#E7A9BA', '#F7E4E9'],
    anchorIndex: 1,
  },
  {
    id: 'neon-magenta',
    name: 'Neon Magenta',
    category: 'Vermelhos & Rosas',
    colors: ['#590048', '#A0007B', '#E400A6', '#FF6BD6', '#FFEAF9', '#FFF7FC'],
    anchorIndex: 1,
  },
  {
    id: 'pomegranate',
    name: 'Pomegranate',
    category: 'Vermelhos & Rosas',
    colors: ['#6A001A', '#B3122A', '#E63946', '#F48CA6', '#FFD6DE'],
    anchorIndex: 0,
  },
  {
    id: 'rose-classic',
    name: 'Rose (Clássica)',
    category: 'Vermelhos & Rosas',
    colors: ['#880E4F', '#C2185B', '#E91E63', '#F8A5C2', '#FFE4ED'],
    anchorIndex: 0,
  },
  {
    id: 'rose-pastel',
    name: 'Rose (Suave)',
    category: 'Vermelhos & Rosas',
    colors: ['#FF5CA8', '#FF7DB9', '#FFA6D0', '#FFC7E4', '#FFE3F1', '#FFF5FA'],
    anchorIndex: 0,
  },
  {
    id: 'rosewood',
    name: 'Rosewood',
    category: 'Vermelhos & Rosas',
    colors: ['#4B0D1E', '#7A1F3D', '#C2396B', '#E96B98', '#F7B6C9', '#FFF1F5'],
    anchorIndex: 1,
  },
  {
    id: 'ruby-red',
    name: 'Ruby Red',
    category: 'Vermelhos & Rosas',
    colors: ['#5B0A14', '#8F0417', '#E11D3A', '#FF4757', '#FFA3AE', '#FFE8EB'],
    anchorIndex: 1,
  },
  {
    id: 'sunset-coral',
    name: 'Sunset Coral',
    category: 'Vermelhos & Rosas',
    colors: ['#351016', '#A52E36', '#E25454', '#FF806A', '#FFB29D', '#FFE5DE'],
    anchorIndex: 1,
  },

  // Roxos & Lavandas
  {
    id: 'amethyst',
    name: 'Amethyst',
    category: 'Roxos & Lavandas',
    colors: ['#24103D', '#4B1E7A', '#7038A5', '#A56DE2', '#D6B6F5', '#F3E8FF'],
    anchorIndex: 1,
  },
  {
    id: 'ice-lavender',
    name: 'Ice Lavender',
    category: 'Roxos & Lavandas',
    colors: ['#2A1B4D', '#5B3FCB', '#8A6FFF', '#B9A9FF', '#E1D8FF', '#F7F5FF'],
    anchorIndex: 1,
  },
  {
    id: 'lavender-soft',
    name: 'Lavender (Suave)',
    category: 'Roxos & Lavandas',
    colors: ['#B79AFF', '#C9AEFF', '#D9C5FF', '#E6D9FF', '#F2ECFF', '#FAF7FF'],
    anchorIndex: 0,
  },
  {
    id: 'lavender-vivid',
    name: 'Lavender (Viva)',
    category: 'Roxos & Lavandas',
    colors: ['#5B21B6', '#8A3FFC', '#B784F5', '#D9BBFF', '#F3E8FF'],
    anchorIndex: 0,
  },
  {
    id: 'lavender-deep',
    name: 'Lavender (Profunda)',
    category: 'Roxos & Lavandas',
    colors: ['#4B2E83', '#6C44D9', '#9671F6', '#BCA6FF', '#DDD0FF', '#F5F2FF'],
    anchorIndex: 0,
  },
  {
    id: 'plum-velvet',
    name: 'Plum Velvet',
    category: 'Roxos & Lavandas',
    colors: ['#2B0B3D', '#5A1A6B', '#8B2FAE', '#C68DEB', '#E5C7F6', '#FAF5FF'],
    anchorIndex: 1,
  },

  // Laranjas & Dourados
  {
    id: 'amber-glow',
    name: 'Amber Glow',
    category: 'Laranjas & Dourados',
    colors: ['#3D1F00', '#8B4000', '#F57C00', '#FFB74D', '#FFE0B2', '#FFF8E6'],
    anchorIndex: 1,
  },
  {
    id: 'orange',
    name: 'Orange',
    category: 'Laranjas & Dourados',
    colors: ['#B74100', '#FF6A00', '#FFA500', '#FFC651', '#FFE6CC'],
    anchorIndex: 0,
  },
  {
    id: 'peach-sorbet',
    name: 'Peach Sorbet',
    category: 'Laranjas & Dourados',
    colors: ['#7A2E1E', '#C24D33', '#FF7A59', '#FFA98A', '#FFD6C2', '#FFF4EF'],
    anchorIndex: 1,
  },
  {
    id: 'sunset',
    name: 'Sunset',
    category: 'Laranjas & Dourados',
    colors: ['#FFB347', '#FFC76B', '#FFD895', '#FFE4B3', '#FFF2D9', '#FFF9ED'],
    anchorIndex: 0,
  },

  // Neutros & Terrosos
  {
    id: 'burnt-copper',
    name: 'Burnt Copper',
    category: 'Neutros & Terrosos',
    colors: ['#3B1F0E', '#6A2E14', '#A14E22', '#D2693C', '#E8A067', '#FCE9D8'],
    anchorIndex: 1,
  },
  {
    id: 'champagne-gold',
    name: 'Champagne Gold',
    category: 'Neutros & Terrosos',
    colors: ['#2E1A05', '#5C3311', '#A66B2E', '#D1A450', '#F2D7A4', '#FFF5E1'],
    anchorIndex: 1,
  },
  {
    id: 'desert-sand',
    name: 'Desert Sand',
    category: 'Neutros & Terrosos',
    colors: ['#3E2A1F', '#6B4426', '#A0673A', '#D9A870', '#F4D9B6', '#FFF6E8'],
    anchorIndex: 1,
  },
  {
    id: 'steel-grey',
    name: 'Steel Grey',
    category: 'Neutros & Terrosos',
    colors: ['#0F1115', '#2A2F36', '#4B5563', '#9CA3AF', '#D1D5DB', '#F3F4F6'],
    anchorIndex: 0,
  },
];
