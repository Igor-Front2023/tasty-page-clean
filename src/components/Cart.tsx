import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/cart';
import { useToast } from '@/hooks/use-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { Link } from 'react-router-dom';

// 🔗 Данные для Telegram-бота
const TELEGRAM_BOT_TOKEN = "8260259455:AAGwMDQCBKHcoJ7o3gQ3kYNJAeYXhoLFCvY";
// ✅ ОБА пользователя теперь активны
const TELEGRAM_CHAT_IDS = [
  "195140056",   // Первый пользователь
  "693024495"    // Второй пользователь (Елена Калинина)
];

// ✅ Схема валидации
const orderFormSchema = z.object({
  fullName: z.string().min(2, 'Имя должно содержать минимум 2 символа'),
  phone: z.string().min(10, 'Укажите корректный номер телефона'),
  deliveryType: z.enum(['delivery', 'pickup'], { required_error: "Выберите способ получения" }),
  street: z.string().optional(),
  date: z.string().min(1, "Укажите дату"),
  time: z.string().optional(),
  agree: z.boolean().refine((val) => val === true, {
    message: 'Необходимо согласие',
  }),
});

type OrderFormData = z.infer<typeof orderFormSchema>;

// ✅ УЛУЧШЕННАЯ функция отправки с детальной отладкой
const sendTelegramMessage = async (message: string) => {
  const results = [];
  
  console.log('🔍 Начинаем отправку в Telegram...');
  console.log('📝 Сообщение:', message);
  console.log('👥 Получатели:', TELEGRAM_CHAT_IDS);
  
  for (const chatId of TELEGRAM_CHAT_IDS) {
    try {
      console.log(`📤 Отправляем сообщение для ${chatId}...`);
      
      const requestBody = {
        chat_id: chatId,
        text: message,
        parse_mode: "Markdown",
      };
      
      console.log('📦 Тело запроса:', requestBody);
      
      const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });
      
      console.log(`📡 Ответ для ${chatId}:`, response.status, response.statusText);
      
      const result = await response.json();
      console.log(`📨 Результат для ${chatId}:`, result);
      
      if (!response.ok) {
        console.warn(`❌ Ошибка отправки для ${chatId}:`, result.description);
        // Продолжаем отправку другим пользователям
        continue;
      }
      
      console.log(`✅ Успешно отправлено для ${chatId}`);
      results.push({ chatId, success: true });
      
    } catch (error) {
      console.error(`❌ Ошибка сети для ${chatId}:`, error);
      // Продолжаем отправку другим пользователям
      continue;
    }
  }
  
  // Если ни одно сообщение не отправилось, бросаем ошибку
  if (results.length === 0) {
    throw new Error("Не удалось отправить заказ ни одному получателю");
  }
  
  console.log(`🎯 Итоги отправки: ${results.length} из ${TELEGRAM_CHAT_IDS.length} успешно`);
  return results;
};

const Cart = () => {
  const { 
    items, 
    isOpen, 
    setCartOpen, 
    updateQuantity, 
    removeItem, 
    clearCart, 
    getTotalItems, 
    getTotalPrice 
  } = useCartStore();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  const form = useForm<OrderFormData>({
    resolver: zodResolver(orderFormSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      deliveryType: 'delivery',
      street: '',
      date: '',
      time: '',
      agree: false,
    },
  });

  const handleSubmitOrder = async (data: OrderFormData) => {
    if (items.length === 0) return;
    
    setIsSubmitting(true);
    
    try {
      const itemsList = items
        .map((item) => `🍽 ${item.name} x${item.quantity} — ${item.price * item.quantity}₽`)
        .join('\n');

      let addressInfo = "";
      if (data.deliveryType === "delivery") {
        addressInfo = `
🚚 *Доставка*  
📍 Адрес: ${data.street || "-"}
        `;
      } else {
        addressInfo = `
🏃 *Самовывоз*  
📍 Адрес: Бабушкина, д 30, кв 19
        `;
      }

      // ✅ УПРОЩЕННОЕ сообщение без Markdown
      const message = `
🛒 НОВЫЙ ЗАКАЗ
-----------------
👤 ФИО: ${data.fullName}
📞 Телефон: ${data.phone}
📅 Дата: ${data.date}
⏰ Время: ${data.time || "Не указано"}

${itemsList}

📦 Всего позиций: ${totalItems}
💰 Сумма заказа: ${totalPrice}₽

${addressInfo}
      `.trim();

      console.log('📋 Формируем заказ...');
      console.log('📦 Товары:', items);
      console.log('👤 Данные клиента:', data);

      // ✅ Отправляем сообщение ОБОИМ пользователям
      const sendResults = await sendTelegramMessage(message);
      
      const successCount = sendResults.filter(r => r.success).length;
      
      toast({
        title: successCount === TELEGRAM_CHAT_IDS.length ? "Заказ отправлен!" : "Заказ частично отправлен",
        description: successCount === TELEGRAM_CHAT_IDS.length 
          ? "Мы свяжемся с вами в ближайшее время" 
          : `Заказ отправлен ${successCount} из ${TELEGRAM_CHAT_IDS.length} получателям`,
      });

      clearCart();
      setCartOpen(false);
      form.reset();
    } catch (error) {
      console.error('Order submission error:', error);
      toast({
        title: "Ошибка отправки",
        description: "Попробуйте еще раз или свяжитесь с нами напрямую",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={setCartOpen}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent pr-2">
        <SheetHeader className="pb-4">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" />
            Корзина ({totalItems})
          </SheetTitle>
        </SheetHeader>

        {/* --- УВЕЛИЧЕННОЕ ПРОСТРАНСТВО ДЛЯ ТОВАРОВ --- */}
        <div className="flex-1 overflow-y-auto space-y-4 min-h-[60vh]">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <ShoppingBag className="w-20 h-20 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Корзина пуста
              </h3>
              <p className="text-muted-foreground text-base">
                Добавьте блюда из меню
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="bg-gradient-card rounded-lg p-4 shadow-card border border-gray-200/50">
                <div className="flex gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-3">
                    <div>
                      <h4 className="font-semibold text-foreground text-base leading-tight mb-1">
                        {item.name}
                      </h4>
                      {item.weight && (
                        <p className="text-sm text-muted-foreground">
                          {item.weight}
                        </p>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-10 w-10"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="w-8 text-center text-base font-semibold">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-10 w-10"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="bg-[#444c00] text-white text-base px-3 py-1">
                          {item.price * item.quantity}₽
                        </Badge>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-10 w-10 text-red-500 hover:text-red-700 hover:bg-red-50"
                          onClick={() => removeItem(item.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* --- Форма заказа --- */}
        {items.length > 0 && (
          <div className="space-y-4 pt-6 border-t border-border">
            <div className="bg-gradient-warm p-4 rounded-lg">
              <div className="flex justify-between items-center text-lg font-semibold">
                <span className="text-foreground">Итого:</span>
                <span className="text-[#444c00]">{totalPrice}₽</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Бесплатная доставка по городу, при заказе от 8000₽
              </p>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmitOrder)} className="space-y-4">
                {/* ФИО */}
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>ФИО</FormLabel>
                      <FormControl>
                        <Input placeholder="Ваше полное имя" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                {/* Телефон */}
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Телефон</FormLabel>
                      <FormControl>
                        <Input placeholder="+7 (999) 999-99-99" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Способ получения */}
                <FormField
                  control={form.control}
                  name="deliveryType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Способ получения</FormLabel>
                      <div className="flex gap-4 mt-2">
                        <Button
                          type="button"
                          variant={field.value === 'delivery' ? 'default' : 'outline'}
                          className={field.value === 'delivery' ? "bg-[#444c00] text-white" : ""}
                          onClick={() => field.onChange('delivery')}
                        >
                          Доставка
                        </Button>
                        <Button
                          type="button"
                          variant={field.value === 'pickup' ? 'default' : 'outline'}
                          className={field.value === 'pickup' ? "bg-[#444c00] text-white" : ""}
                          onClick={() => field.onChange('pickup')}
                        >
                          Самовывоз
                        </Button>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Адрес доставки */}
                {form.watch("deliveryType") === "delivery" && (
                  <div className="space-y-2">
                    <FormField
                      control={form.control}
                      name="street"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Адрес доставки</FormLabel>
                          <FormControl>
                            <Input placeholder="Введите адрес доставки" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                {/* Самовывоз */}
                {form.watch("deliveryType") === "pickup" && (
                  <p className="text-sm text-muted-foreground">
                    📍 Адрес самовывоза: <b>Бабушкина, д 30</b>
                  </p>
                )}

                {/* Дата */}
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Дата</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Время */}
                {form.watch("date") && (
                  <FormField
                    control={form.control}
                    name="time"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Время</FormLabel>
                        <FormControl>
                          <Input type="time" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                {/* Согласие */}
                <FormField
                  control={form.control}
                  name="agree"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={field.value}
                            onChange={field.onChange}
                            className="w-4 h-4"
                          />
                          <span className="text-sm">
                            С{" "}
                            <Link to="/privacy-policy" className="underline text-[#444c00]" target="_blank">
                              Политикой конфиденциальности
                            </Link>{" "}
                            и{" "}
                            <Link to="/offer" className="underline text-[#444c00]" target="_blank">
                              публичной офертой
                            </Link>{" "}
                            ознакомлен(а)
                          </span>
                        </label>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button
                  type="submit"
                  disabled={isSubmitting || !form.watch("agree")}
                  className="w-full bg-[#444c00] text-white hover:bg-[#333900] hover:scale-105 transform transition-all duration-200 py-4 text-base font-semibold"
                  size="lg"
                >
                  {isSubmitting ? 'Отправляем заказ...' : 'Оформить заказ'}
                </Button>
              </form>
            </Form>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default Cart;