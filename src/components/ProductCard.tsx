import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { type Product } from '@/hooks/useProducts';

interface ProductCardProps {
  item: Product;
  onClick: () => void;
}

const ProductCard = ({ item, onClick }: ProductCardProps) => {
  return (
    <Card 
      className="group cursor-pointer overflow-hidden hover:shadow-soft transition-all duration-300 hover:-translate-y-1 bg-gradient-card border-0"
      onClick={onClick}
    >
      <div className="aspect-square overflow-hidden">
        <img
          src={item.image_url}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = 'https://via.placeholder.com/300x200';
          }}
        />
      </div>
      
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-foreground text-lg leading-tight">
            {item.name}
          </h3>
          <Badge variant="secondary" className="ml-2 bg-[#444c00] text-white">
            {item.price}₽
          </Badge>
        </div>
        
        {item.weight && (
          <p className="text-sm text-muted-foreground mb-3">
            {item.weight}
          </p>
        )}

        {/* Компактная кнопка */}
        <div className="flex justify-end">
          <Button 
            className="bg-[#444c00] text-white hover:scale-105 transform transition-all duration-200 hover:bg-[#333900] w-10 h-10 p-0 min-w-0"
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
          >
            +
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;




