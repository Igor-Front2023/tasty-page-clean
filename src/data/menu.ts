// Sample menu data structure - in real app this would come from the API
export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  weight?: string;
  image: string;
  fullimage?: string;
  category: string;
}

export const menuCategories = [
  { id: 'tartlets', name: 'Тарталетки' },
  { id: 'boxes', name: 'Боксы' },
  { id: 'salads', name: 'Салаты' },
  { id: 'snacks', name: 'Закуски' },
];

// Sample menu data - replace with actual API data
export const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Ассорти тарталетки',
    price: 3100,
    description: 'Разнообразный набор тарталеток с различными начинками: мясные, рыбные, овощные',
    weight: '49 шт',
    image: 'https://menusa.app/_520x520.jpeg',
    category: 'tartlets'
  },
  {
    id: '2',
    name: 'Выбор вкуса тарталетки',
    price: 2700,
    description: 'Тарталетки на ваш выбор - выберите любимые начинки',
    weight: '36 шт',
    image: 'https://menusa.app/_520x520.jpeg',
    category: 'tartlets'
  },
  {
    id: '3',
    name: 'Море тарталетки',
    price: 2600,
    description: 'Тарталетки с морепродуктами - креветки, красная икра, семга',
    weight: '36 шт',
    image: 'https://menusa.app/_520x520.jpeg',
    category: 'tartlets'
  },
  {
    id: '4',
    name: 'Жюльены',
    price: 2500,
    description: 'Горячие жюльены с курицей и грибами в нежном сливочном соусе',
    weight: '25 шт',
    image: 'https://menusa.app/_520x520.jpeg',
    category: 'boxes'
  },
  {
    id: '5',
    name: 'Мужской каприз',
    price: 3000,
    description: 'Сытный набор для настоящих мужчин - мясные закуски и деликатесы',
    weight: '30 шт',
    image: 'https://menusa.app/_520x520.jpeg',
    category: 'boxes'
  },
  {
    id: '6',
    name: 'Овощной микс',
    price: 1800,
    description: 'Свежие овощи с соусами - идеально для легкого перекуса',
    weight: '500г',
    image: 'https://menusa.app/_520x520.jpeg',
    category: 'salads'
  }
];