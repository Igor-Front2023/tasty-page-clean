import { useState, useMemo } from "react";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";
import { Button } from "@/components/ui/button";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";

interface Category {
  id: string;
  name: string;
  slug: string;
}

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    data: categories = [],
    isLoading: isCategoriesLoading,
    error: categoriesError,
  } = useCategories();

  const {
    data: products = [],
    isLoading: isProductsLoading,
    error: productsError,
  } = useProducts();

  // 🔹 ДИАГНОСТИКА: проверяем реальную структуру данных
  console.log("=== ДИАГНОСТИКА ДАННЫХ ===");
  console.log("Категории:", categories);
  if (products.length > 0) {
    console.log("Первый товар:", products[0]);
    console.log("Категория товара:", products[0]?.category);
    console.log("Тип категории:", typeof products[0]?.category);
  }

  // 🔹 ПРОСТАЯ и надежная фильтрация
  const filteredProducts = useMemo(() => {
    if (!selectedCategory) return products;
    
    return products.filter((product) => {
      // Вариант 1: категория как объект
      if (product.category && typeof product.category === 'object' && !Array.isArray(product.category)) {
        return product.category.slug === selectedCategory;
      }
      
      // Вариант 2: категория как массив
      if (Array.isArray(product.category) && product.category.length > 0) {
        return product.category[0].slug === selectedCategory;
      }
      
      // Вариант 3: прямая привязка по slug
      if (product.category_slug === selectedCategory) {
        return true;
      }
      
      return false;
    });
  }, [products, selectedCategory]);

  // 🔹 Показываем ВСЕ категории из базы (временно для теста)
  const categoriesWithProducts = categories;

  const handleProductClick = (item: any) => {
    setSelectedProduct(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <section id="menu" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-6">Меню</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Добавьте в корзину понравившиеся позиции
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Button
            variant={selectedCategory === "" ? "default" : "outline"}
            onClick={() => setSelectedCategory("")}
            className={
              selectedCategory === ""
                ? "bg-[#444c00] text-white hover:bg-[#333900] transition-all duration-200"
                : ""
            }
          >
            Все
          </Button>
          {categoriesWithProducts.map((category: Category) => (
            <Button
              key={category.id}
              variant={
                selectedCategory === category.slug ? "default" : "outline"
              }
              onClick={() => {
                console.log(`🎯 Выбрана категория: ${category.slug}`);
                setSelectedCategory(category.slug);
              }}
              className={
                selectedCategory === category.slug
                  ? "bg-[#444c00] text-white hover:bg-[#333900] transition-all duration-200"
                  : ""
              }
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Product Grid */}
        {(isProductsLoading || isCategoriesLoading) && (
          <p className="text-center text-muted-foreground">Загрузка...</p>
        )}
        {(productsError || categoriesError) && (
          <p className="text-center text-red-500">
            Ошибка загрузки:{" "}
            {productsError?.message || categoriesError?.message}
          </p>
        )}
        
        {!isProductsLoading && !productsError && filteredProducts.length === 0 && selectedCategory && (
          <p className="text-center text-muted-foreground">
            В категории "{categories.find(c => c.slug === selectedCategory)?.name}" товаров не найдено
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              onClick={() => handleProductClick(item)}
            />
          ))}
        </div>

        <ProductModal
          item={selectedProduct}
          open={isModalOpen}
          onClose={handleCloseModal}
        />
      </div>
    </section>
  );
};

export default Menu;
