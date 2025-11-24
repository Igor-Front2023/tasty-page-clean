import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Product, ProductVariant } from '@/hooks/useProducts';
import { useState } from 'react';
import { useCartStore } from '@/store/cart';
import { useToast } from '@/hooks/use-toast';

// 🔧 Моковые данные для тестирования
const MIMOSA_VARIANTS: ProductVariant[] = [
  {
    id: 'bento-variant',
    product_id: '3d68facf-621f-43f1-aeb3-2a6fa87d4da0',
    name: 'Бенто',
    weight: '1000 гр',
    price: 1600.00,
    is_default: true,
  },
  {
    id: 'portion-variant', 
    product_id: '3d68facf-621f-43f1-aeb3-2a6fa87d4da0',
    name: 'Порционный стаканчик',
    weight: '180 гр',
    price: 300.00,
    is_default: false,
  }
];

const MIMOSA_PRODUCT: Product = {
  id: '3d68facf-621f-43f1-aeb3-2a6fa87d4da0',
  name: 'Мимоза с форелью',
  description: 'Картофель, форель с/с, морковь, яйцо, сыр, икра, майонез',
  price: 1600.00, // базовая цена
  image_url: 'https://odpdhgjvmxqdzjeffffm.supabase.co/storage/v1/object/public/uploads/min022%20s%20forelyu.avi#',
  weight: '1000 гр',
  category_id: 'category-id',
  created_at: '2024-01-01',
  variants: MIMOSA_VARIANTS // добавляем варианты
};

const TestMimosaCard = () => {
  const { addItem } = useCartStore();
  const { toast } = useToast();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(MIMOSA_VARIANTS[0]);

  const handleAddToCart = () => {
    // Создаем CartItem совместимый с текущим store
    const cartItem = {
      id: `${MIMOSA_PRODUCT.id}-${selectedVariant.id}`, // уникальный ID с вариантом
      name: `${MIMOSA_PRODUCT.name} - ${selectedVariant.name}`,
      price: selectedVariant.price,
      image: MIMOSA_PRODUCT.image_url,
      description: MIMOSA_PRODUCT.description,
      weight: selectedVariant.weight,
      quantity: 1
    };

    addItem(cartItem);
    
    toast({
      title: "Добавлено в корзину!",
      description: `${MIMOSA_PRODUCT.name} - ${selectedVariant.name}`,
    });
  };

  const handleVariantChange = (variant: ProductVariant) => {
    setSelectedVariant(variant);
  };

  return (
    <Card className="group overflow-hidden hover:shadow-soft transition-all duration-300 hover:-translate-y-1 bg-gradient-card border-0 max-w-md mx-auto">
      <div className="aspect-square overflow-hidden">
        <img
          src={MIMOSA_PRODUCT.image_url}
          alt={MIMOSA_PRODUCT.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
      </div>
      
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-foreground text-lg leading-tight">
            {MIMOSA_PRODUCT.name}
          </h3>
          <Badge variant="secondary" className="ml-2 bg-[#444c00] text-white">
            {selectedVariant.price}₽
          </Badge>
        </div>
        
        <p className="text-sm text-muted-foreground mb-3">
          {MIMOSA_PRODUCT.description}
        </p>

        {/* Селектор вариантов */}
        <div className="mb-4 space-y-2">
          <p className="text-sm font-medium text-gray-700">Выберите вариант:</p>
          {MIMOSA_VARIANTS.map((variant) => (
            <div
              key={variant.id}
              className={`flex items-center justify-between p-2 border rounded-lg cursor-pointer transition-colors ${
                selectedVariant.id === variant.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleVariantChange(variant)}
            >
              <div className="flex items-center">
                <div
                  className={`w-4 h-4 rounded-full border mr-3 ${
                    selectedVariant.id === variant.id
                      ? 'bg-blue-500 border-blue-500'
                      : 'border-gray-300'
                  }`}
                />
                <div>
                  <span className="font-medium text-sm">{variant.name}</span>
                  {variant.weight && (
                    <span className="text-xs text-gray-600 ml-2">
                      • {variant.weight}
                    </span>
                  )}
                </div>
              </div>
              <span className="font-semibold text-sm">{variant.price}₽</span>
            </div>
          ))}
        </div>

        <Button 
          className="w-full bg-[#444c00] text-white hover:scale-105 transform transition-all duration-200 hover:bg-[#333900]"
          onClick={handleAddToCart}
        >
          Добавить в корзину - {selectedVariant.price}₽
        </Button>
      </CardContent>
    </Card>
  );
};

export default TestMimosaCard;
