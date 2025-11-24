import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'

// ✅ Типы для вариантов товаров
export interface ProductVariant {
  id: string;
  product_id: string;
  name: string;
  weight?: string;
  price: number;
  is_default: boolean;
  created_at?: string;
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  image_url: string
  weight?: string
  category_id: string
  created_at: string
  // ✅ Добавляем поддержку вариантов
  variants?: ProductVariant[]
  category?: {
    id: string
    name: string
    slug: string
  }
}

// ✅ ИСПРАВЛЕННЫЙ запрос с правильной загрузкой категорий
export const useProducts = (categorySlug?: string) => {
  return useQuery<Product[], Error>({
    queryKey: ['products', categorySlug],
    queryFn: async () => {
      console.log("🔍 Загружаем продукты с категориями...");

      // 🔹 ВАРИАНТ 1: Отдельные запросы для надежности
      const { data: productsData, error: productsError } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (productsError) {
        console.error('❌ Ошибка загрузки товаров:', productsError.message);
        throw new Error(productsError.message);
      }

      const { data: categoriesData, error: categoriesError } = await supabase
        .from('categories')
        .select('*')
        .eq('is_active', true);

      if (categoriesError) {
        console.error('❌ Ошибка загрузки категорий:', categoriesError.message);
        throw new Error(categoriesError.message);
      }

      // 🔹 Загружаем варианты товаров
      const { data: variantsData, error: variantsError } = await supabase
        .from('product_variants')
        .select('*');

      if (variantsError) {
        console.error('❌ Ошибка загрузки вариантов:', variantsError.message);
      }

      console.log("📦 Загружено товаров:", productsData?.length);
      console.log("📦 Загружено категорий:", categoriesData?.length);
      console.log("📦 Загружено вариантов:", variantsData?.length);

      // 🔹 Собираем данные вручную
      const products: Product[] = (productsData || []).map(product => {
        // Находим категорию товара
        const category = categoriesData?.find(cat => cat.id === product.category_id);
        
        // Находим варианты для этого товара
        const productVariants = variantsData?.filter(variant => variant.product_id === product.id);

        return {
          id: product.id,
          name: product.name,
          description: product.description,
          price: product.price,
          image_url: product.image_url,
          weight: product.weight,
          category_id: product.category_id,
          created_at: product.created_at,
          // 🔹 ПРАВИЛЬНО присваиваем категорию
          category: category ? {
            id: category.id,
            name: category.name,
            slug: category.slug
          } : undefined,
          // 🔹 Добавляем варианты если они есть
          variants: productVariants && productVariants.length > 0 ? productVariants.map(variant => ({
            id: variant.id,
            product_id: variant.product_id,
            name: variant.name,
            weight: variant.weight,
            price: variant.price,
            is_default: variant.is_default,
            created_at: variant.created_at
          })) : undefined
        };
      });

      // 🔹 Фильтрация по категории если нужно
      let filteredProducts = products;
      if (categorySlug) {
        filteredProducts = products.filter(product => 
          product.category?.slug === categorySlug
        );
        console.log(`📦 Отфильтровано по категории ${categorySlug}:`, filteredProducts.length);
      }

      console.log("📦 Финальные продукты:", filteredProducts);
      return filteredProducts;
    },
  });
}