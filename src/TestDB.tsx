import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

const TestDB = () => {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        console.log('Пытаемся подключиться к Supabase...');
        
        const { data, error } = await supabase
          .from('products')
          .select('*');
        
        if (error) {
          console.error('Ошибка подключения:', error);
          setError(error.message);
        } else {
          console.log('Успех! Получены товары:', data);
          setProducts(data || []);
        }
      } catch (err) {
        console.error('Неожиданная ошибка:', err);
        setError('Произошла ошибка');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: '20px', background: '#f0f9ff', border: '1px solid #0369a1' }}>
        <h3>🔄 Проверка подключения к базе...</h3>
        <p>Подключаемся к Supabase</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px', background: '#fef2f2', border: '1px solid #dc2626' }}>
        <h3>❌ Ошибка подключения</h3>
        <p>{error}</p>
        <p>Проверьте .env файл и настройки Supabase</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', background: '#f0fdf4', border: '1px solid #16a34a' }}>
      <h3>✅ Подключение успешно!</h3>
      <p>Товаров в базе: {products.length}</p>
      
      {products.length > 0 && (
        <div>
          <h4>Список товаров:</h4>
          {products.map(product => (
            <div key={product.id} style={{ margin: '10px 0', padding: '10px', background: 'white', border: '1px solid #ddd' }}>
              <strong>{product.name}</strong> - {product.price}₽
              <br />
              <small>Категория: {product.category}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TestDB;
