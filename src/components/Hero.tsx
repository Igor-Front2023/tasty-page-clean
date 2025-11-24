import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import heroImage from '@/assets/images/furshet.jpg';

// 🔗 Данные для Telegram-бота 
const TELEGRAM_BOT_TOKEN = "8260259455:AAGwMDQCBKHcoJ7o3gQ3kYNJAeYXhoLFCvY"; 
// ✅ ДВА пользователя для уведомлений
const TELEGRAM_CHAT_IDS = [
  "195140056",   // Первый пользователь
  "693024495"    // Второй пользователь (Елена Калинина)
];

// ✅ Функция отправки сообщений всем пользователям
const sendTelegramMessage = async (message: string) => {
  const results = [];
  
  for (const chatId of TELEGRAM_CHAT_IDS) {
    try {
      const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: "Markdown",
        }),
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        console.warn(`❌ Ошибка отправки для ${chatId}:`, result.description);
        continue;
      }
      
      console.log(`✅ Успешно отправлено для ${chatId}`);
      results.push({ chatId, success: true });
      
    } catch (error) {
      console.error(`❌ Ошибка сети для ${chatId}:`, error);
      continue;
    }
  }
  
  if (results.length === 0) {
    throw new Error("Не удалось отправить заявку ни одному получателю");
  }
  
  return results;
};

const Hero = () => {
  const [open, setOpen] = useState(false);
  const [nakrytie, setNakrytie] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    event: "",
    people: "",
    budget: "",
    fio: "",
    phone: "",
    date: "",
  });

  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    menuSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const message = `
📌 *Новая заявка на меню*  
---------------------------------  
🍽️ Мероприятие: ${formData.event}  
👥 Количество человек: ${formData.people}  
💰 Бюджет: ${formData.budget}  
🍴 Выездное накрытие: ${nakrytie ?? "не указано"}  
🙍‍♂️ ФИО: ${formData.fio}  
📞 Телефон: ${formData.phone}  
📅 Дата: ${formData.date}
    `;

    try {
      // ✅ Отправляем сообщение ОБОИМ пользователям
      const sendResults = await sendTelegramMessage(message);
      
      const successCount = sendResults.filter(r => r.success).length;
      
      if (successCount === TELEGRAM_CHAT_IDS.length) {
        alert("✅ Заявка успешно отправлена обоим менеджерам!");
      } else {
        alert(`✅ Заявка отправлена ${successCount} из ${TELEGRAM_CHAT_IDS.length} менеджерам`);
      }
      
      setOpen(false);
      setFormData({ event: "", people: "", budget: "", fio: "", phone: "", date: "" });
      setNakrytie(null);
    } catch (error) {
      alert("❌ Ошибка при отправке, попробуйте снова.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Фон */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Delicious prepared meals"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/25 via-background/25 to-background/25" />
      </div>

      {/* Контент */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-2xl">
          <h1
            className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight"
            style={{ color: '#444c00' }}
          >
            Готовые блюда с{' '}
            <span
              className="text-primary bg-gradient-hero bg-clip-text text-transparent"
              style={{ color: '#444c00' }}
            >
              доставкой
            </span>
          </h1>

          <p className="text-xl text-gray-800 mb-8 leading-relaxed font-medium">
            Сэкономлю ваше время на приготовлении праздничного стола. 
            Свежие ингредиенты, разнообразное меню, доставка.
          </p>

          {/* Кнопки */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              onClick={scrollToMenu}
              className="bg-[#444c00] text-white hover:bg-[#575f10] transition-all duration-300"
            >
              Смотреть меню
            </Button>

            <Button 
              size="lg" 
              onClick={() => setOpen(true)}
              className="bg-[#444c00] text-white hover:bg-[#575f10] transition-all duration-300"
            >
              Заявка на составление меню
            </Button>
          </div>
        </div>
      </div>

      {/* Модальное окно */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle style={{ color: '#444c00' }}>Заявка на составление меню</DialogTitle>
            <DialogDescription>
              Заполните форму, и мы свяжемся с вами.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 1 */}
            <div>
              <label className="block mb-1 font-medium">Опишите мероприятие</label>
              <Textarea name="event" value={formData.event} onChange={handleChange} placeholder="Тема, формат, длительность" required />
            </div>

            {/* 2 */}
            <div>
              <label className="block mb-1 font-medium">Количество человек</label>
              <Input type="number" name="people" value={formData.people} onChange={handleChange} placeholder="Например: 50" required />
            </div>

            {/* 3 */}
            <div>
              <label className="block mb-1 font-medium">Бюджет</label>
              <Input type="text" name="budget" value={formData.budget} onChange={handleChange} placeholder="Например: 50 000 ₽" required />
            </div>

            {/* 4 */}
            <div>
              <label className="block mb-1 font-medium">Нужно ли выездное накрытие?</label>
              <div className="flex gap-4 mt-2">
                <Button
                  type="button"
                  variant={nakrytie === 'Да' ? 'default' : 'outline'}
                  className={nakrytie === 'Да' ? "bg-[#444c00] text-white" : ""}
                  onClick={() => setNakrytie('Да')}
                >
                  Да
                </Button>
                <Button
                  type="button"
                  variant={nakrytie === 'Нет' ? 'default' : 'outline'}
                  className={nakrytie === 'Нет' ? "bg-[#444c00] text-white" : ""}
                  onClick={() => setNakrytie('Нет')}
                >
                  Нет
                </Button>
              </div>
            </div>

            {/* 5 */}
            <div>
              <label className="block mb-1 font-medium">ФИО</label>
              <Input type="text" name="fio" value={formData.fio} onChange={handleChange} placeholder="Введите ФИО" required />
            </div>

            {/* 6 */}
            <div>
              <label className="block mb-1 font-medium">Телефон</label>
              <Input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+7 (___) ___-__-__" required />
            </div>

            {/* 7 */}
            <div>
              <label className="block mb-1 font-medium">Дата мероприятия</label>
              <Input type="date" name="date" value={formData.date} onChange={handleChange} required />
            </div>

            <DialogFooter>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-[#444c00] text-white hover:bg-[#575f10] transition-all duration-300 disabled:opacity-50"
              >
                {isSubmitting ? 'Отправляем...' : 'Отправить заявку'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Hero;

