import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCartStore } from '@/store/cart';
import { type Product, ProductVariant } from '@/hooks/useProducts';
import { useToast } from '@/hooks/use-toast';

interface ProductModalProps {
  item: Product | null;
  open: boolean;
  onClose: () => void;
}

const ProductModal = ({ item, open, onClose }: ProductModalProps) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const { addItem } = useCartStore();
  const { toast } = useToast();

  // Сбрасываем состояние при закрытии
  useEffect(() => {
    if (!open) {
      setQuantity(1);
      setSelectedVariant(null);
    }
  }, [open]);

  // Сбрасываем и инициализируем состояние при изменении товара
  useEffect(() => {
    if (item && open) {
      setQuantity(1);
      // Всегда сбрасываем выбранный вариант при смене товара
      if (item.variants && item.variants.length > 0) {
        setSelectedVariant(item.variants[0]);
      } else {
        setSelectedVariant(null);
      }
    }
  }, [item, open]); // Добавляем item и open в зависимости

  if (!item || !open) return null;

  const displayPrice = selectedVariant?.price || item.price;
  const displayWeight = selectedVariant?.weight || item.weight;
  const totalPrice = displayPrice * quantity;

  // Функция для форматирования описания с сохранением структуры
  const formatDescription = (description: string) => {
    if (!description) return null;

    // Разделяем текст по переносу строк
    const lines = description.split('\n').filter(line => line.trim() !== '');
    
    return lines.map((line, index) => {
      const trimmedLine = line.trim();
      
      // Если строка начинается с дефиса или содержит маркеры списка
      if (trimmedLine.startsWith('-') || trimmedLine.startsWith('•')) {
        return (
          <div key={index} className="flex items-start gap-0.5">
            <span className="text-muted-foreground mt-0.5 flex-shrink-0 text-xs">•</span>
            <span className="text-xs text-muted-foreground flex-1 leading-tight">
              {trimmedLine.replace(/^[-•]\s*/, '')}
            </span>
          </div>
        );
      }
      
      // Обычный абзац
      return (
        <p key={index} className="text-xs text-muted-foreground leading-tight">
          {trimmedLine}
        </p>
      );
    });
  };

  const handleAddToCart = () => {
    if (item.variants && item.variants.length > 0 && selectedVariant) {
      for (let i = 0; i < quantity; i++) {
        addItem({
          id: `${item.id}-${selectedVariant.id}`,
          name: `${item.name} - ${selectedVariant.name}`,
          price: selectedVariant.price,
          image: item.image_url,
          description: item.description,
          weight: selectedVariant.weight,
        });
      }

      toast({
        title: "Добавлено в корзину",
        description: `${item.name} - ${selectedVariant.name} (${quantity} шт.)`,
      });
    } else {
      for (let i = 0; i < quantity; i++) {
        addItem({
          id: item.id,
          name: item.name,
          price: item.price,
          image: item.image_url,
          description: item.description,
          weight: item.weight,
        });
      }

      toast({
        title: "Добавлено в корзину",
        description: `${item.name} (${quantity} шт.) добавлен в корзину`,
      });
    }

    setQuantity(1);
    onClose();
  };

  const handleVariantChange = (variant: ProductVariant) => {
    setSelectedVariant(variant);
  };

  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () => setQuantity((prev) => Math.max(1, prev - 1));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-hidden shadow-xl">
        {/* Header с кнопкой закрытия */}
        <div className="relative p-6 pb-0">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          {/* Название товара */}
          <h2 className="text-2xl font-bold text-foreground pr-10">
            {item.name}
          </h2>
        </div>

        <div className="p-6">
          {/* Изображение товара */}
          <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-gray-100">
            <img
              src={item.image_url}
              alt={item.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = 'https://via.placeholder.com/300x200';
              }}
            />
          </div>

          {/* Варианты товара */}
          {item.variants && item.variants.length > 0 && (
            <div className="mb-4">
              <div className="space-y-2">
                {item.variants.map((variant) => (
                  <label
                    key={variant.id}
                    className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer transition-all ${
                      selectedVariant?.id === variant.id
                        ? 'border-[#444c00] bg-[#444c00]/5'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name={`productVariation-${item.id}`} // Уникальное имя для каждого товара
                        value={variant.id}
                        checked={selectedVariant?.id === variant.id}
                        onChange={() => handleVariantChange(variant)}
                        className="hidden"
                      />
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          selectedVariant?.id === variant.id
                            ? 'border-[#444c00] bg-[#444c00]'
                            : 'border-gray-300'
                        }`}
                      >
                        {selectedVariant?.id === variant.id && (
                          <div className="w-2 h-2 rounded-full bg-white"></div>
                        )}
                      </div>
                      <span className="font-medium">{variant.name}</span>
                    </div>
                    <span className="font-semibold text-foreground">
                      {variant.price} ₽
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Структурированное описание товара - УМЕНЬШЕННЫЕ ИНТЕРВАЛЫ */}
          {item.description && (
            <div className="mb-3 space-y-0.5">
              {formatDescription(item.description)}
            </div>
          )}

          {/* Блок с количеством и итоговой ценой */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-foreground">Количество:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={decrementQuantity}
                  disabled={quantity <= 1}
                  className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  -
                </button>
                <span className="w-8 text-center font-semibold">{quantity}</span>
                <button
                  onClick={incrementQuantity}
                  className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  +
                </button>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-2xl font-bold text-foreground">
                {totalPrice} ₽
              </div>
            </div>
          </div>

          {/* Кнопка добавления */}
          <Button
            onClick={handleAddToCart}
            className="w-full bg-[#444c00] hover:bg-[#333900] text-white py-4 font-semibold rounded-xl transition-colors"
          >
            добавить за {totalPrice} ₽
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;





