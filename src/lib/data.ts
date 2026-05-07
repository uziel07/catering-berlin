import { images } from './config/images';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  imageKey: string;
  featured: boolean;
  available: boolean;
}

export function getProductImage(imageKey: string): string {
  return (images.menu as Record<string, string>)[imageKey] || '';
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Bowl Ovo Gourmet',
    description: 'Huevo poché sobre cama de quinoa, palta, espinacas frescas y aderezo de tahini con un toque de limón.',
    price: 18.5,
    category: 'Platos fuertes',
    imageKey: 'bowlOvoGourmet',
    featured: true,
    available: true,
  },
  {
    id: 2,
    name: 'Salmón Selva Negra',
    description: 'Salmón glaseado con miel y mostaza antigua, servido con puré de coliflor asado y espárragos salteados.',
    price: 32.0,
    category: 'Platos fuertes',
    imageKey: 'salmonSelvaNegra',
    featured: true,
    available: true,
  },
  {
    id: 3,
    name: 'Wrap Mediterráneo',
    description: 'Tortilla integral rellena de hummus, pollo grillé, pepino, tomate deshidratado y rúcula.',
    price: 16.0,
    category: 'Platos fuertes',
    imageKey: 'wrapMediterraneo',
    featured: false,
    available: true,
  },
  {
    id: 4,
    name: 'Tartar de Atún Oriental',
    description: 'Cubos de atún fresco marinados en salsa de soja, jengibre, sésamo y aguacate, acompañado de chips de wasabi.',
    price: 24.0,
    category: 'Entradas',
    imageKey: 'tartarAtun',
    featured: true,
    available: true,
  },
  {
    id: 5,
    name: 'Carpaccio de Res',
    description: 'Finas láminas de res angus, parmesano, rúcula silvestre y reducción de balsámico añejo.',
    price: 22.0,
    category: 'Entradas',
    imageKey: 'carpaccioRes',
    featured: false,
    available: true,
  },
  {
    id: 6,
    name: 'Bruschetta Caprese',
    description: 'Pan artesanal crujiente con tomate cherry confitado, mozzarella fresca, albahaca y aceite de oliva extra virgen.',
    price: 14.0,
    category: 'Entradas',
    imageKey: 'bruschettaCaprese',
    featured: false,
    available: true,
  },
  {
    id: 7,
    name: 'Cheesecake de Maracuyá',
    description: 'Base de galleta de almendras, crema de queso neufchâtel y coulis de maracuyá natural.',
    price: 13.5,
    category: 'Postres',
    imageKey: 'cheesecakeMaracuya',
    featured: true,
    available: true,
  },
  {
    id: 8,
    name: 'Mousse de Chocolate Dark 70%',
    description: 'Mousse aireada de chocolate belga 70% cacao con frambuesas liofilizadas y virutas de cacao.',
    price: 15.0,
    category: 'Postres',
    imageKey: 'mousseChocolate',
    featured: false,
    available: true,
  },
  {
    id: 9,
    name: 'Limonada de Jengibre y Menta',
    description: 'Limonada natural infusionada con jengibre fresco, menta y un toque de miel de agave.',
    price: 8.0,
    category: 'Bebidas',
    imageKey: 'limonadaJengibre',
    featured: false,
    available: true,
  },
  {
    id: 10,
    name: 'Agua de Coco con Frutos Rojos',
    description: 'Agua de coco natural mezclada con frutos rojos frescos y hielo.',
    price: 9.5,
    category: 'Bebidas',
    imageKey: 'aguaCoco',
    featured: false,
    available: true,
  },
  {
    id: 11,
    name: 'Combo Ejecutivo Gourmet',
    description: 'Plato fuerte a elección + entrada + postre + bebida. Ideal para almuerzo de negocios.',
    price: 42.0,
    category: 'Combos',
    imageKey: 'comboEjecutivo',
    featured: true,
    available: true,
  },
  {
    id: 12,
    name: 'Box Saludable',
    description: 'Wrap integral + bowl de frutas + smoothie verde. Opción fitness completa.',
    price: 28.0,
    category: 'Combos',
    imageKey: 'boxSaludable',
    featured: true,
    available: true,
  },
];
