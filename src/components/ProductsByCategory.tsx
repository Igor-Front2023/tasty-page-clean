import { useProducts } from '@/hooks/useProducts'
import ProductCard from './ProductCard'
import { Skeleton } from '@/components/ui/skeleton'

interface ProductsByCategoryProps {
  categorySlug?: string
  onProductClick: (product: Product) => void
}

export const ProductsByCategory = ({ 
  categorySlug, 
  onProductClick 
}: ProductsByCategoryProps) => {
  const { products, loading, error } = useProducts(categorySlug)

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <Skeleton key={i} className="h-80 rounded-lg" />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center text-red-500 py-8">
        Ошибка загрузки товаров: {error}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-8">
        Товары не найдены
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          item={product}
          onClick={() => onProductClick(product)}
        />
      ))}
    </div>
  )
}
