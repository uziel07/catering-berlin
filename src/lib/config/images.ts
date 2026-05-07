export interface ImageConfig {
  hero: {
    background: string;
  };
  gallery: {
    chefKitchen: string;
    gourmetDish: string;
    plating: string;
    restaurant: string;
    healthyFood: string;
    decoration: string;
  };
  about: {
    chef: string;
  };
  menu: Record<string, string>;
}

export const images: ImageConfig = {
  hero: {
    background: '/images/hero-bg.jpg',
  },
  gallery: {
    chefKitchen: '/images/salmom.jpg',
    gourmetDish: '/images/wrap mediterreaneo.jpg',
    plating: '/images/tartara de  atun.jpg',
    restaurant: '/images/carpaccio de res.jpg',
    healthyFood: '/images/brom.webp',
    decoration: '/images/limonada.jpg',
  },
  about: {
    chef: '/images/salmom.jpg',
  },
  menu: {
    bowlOvoGourmet: '/images/brom.webp',
    salmonSelvaNegra: '/images/salmom.jpg',
    wrapMediterraneo: '/images/wrap mediterreaneo.jpg',
    tartarAtun: '/images/tartara de  atun.jpg',
    carpaccioRes: '/images/carpaccio de res.jpg',
    bruschettaCaprese: '/images/wrap mediterreaneo.jpg',
    cheesecakeMaracuya: '/images/limonada.jpg',
    mousseChocolate: '/images/salmom.jpg',
    limonadaJengibre: '/images/limonada.jpg',
    aguaCoco: '/images/limonada_1000.webp',
    comboEjecutivo: '/images/wrap mediterreaneo.jpg',
    boxSaludable: '/images/brom.webp',
  },
};