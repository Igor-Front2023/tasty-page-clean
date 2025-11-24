import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { orderData, customerInfo } = await req.json();
    console.log('Received order:', { orderData, customerInfo });

    const TELEGRAM_BOT_TOKEN = Deno.env.get('TELEGRAM_BOT_TOKEN');
    const TELEGRAM_CHAT_ID = Deno.env.get('TELEGRAM_CHAT_ID') || '-1002441447831'; // Default chat ID

    if (!TELEGRAM_BOT_TOKEN) {
      throw new Error('TELEGRAM_BOT_TOKEN is not set');
    }

    // Format order details
    const orderDetails = orderData.items.map((item: any) => 
      `• ${item.name} (${item.quantity} шт.) - ${item.price * item.quantity}₽`
    ).join('\n');

    const message = `🍽️ *НОВЫЙ ЗАКАЗ*

👤 *Клиент:* ${customerInfo.fullName}
📞 *Телефон:* ${customerInfo.phone}

📝 *Описание мероприятия:*
${customerInfo.eventDescription}

🛒 *Заказ:*
${orderDetails}

💰 *Итого:* ${orderData.totalPrice}₽
${orderData.totalPrice < 8000 ? '\n🚚 *Доставка:* 300₽' : '\n🆓 *Доставка:* Бесплатно'}

📅 *Время заказа:* ${new Date().toLocaleString('ru-RU')}`;

    // Send message to Telegram
    const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    
    const response = await fetch(telegramUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'Markdown',
      }),
    });

    const result = await response.json();
    console.log('Telegram response:', result);

    if (!response.ok) {
      throw new Error(`Telegram API error: ${result.description}`);
    }

    return new Response(JSON.stringify({ success: true, messageId: result.result.message_id }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error sending telegram message:', error);
    return new Response(JSON.stringify({ 
      error: error.message,
      success: false 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});