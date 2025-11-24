import { Phone, MapPin, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer id="contacts" className="bg-gradient-warm py-16 border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div>
            <p className="text-muted-foreground mb-6">
              Фуршетный мастер Елена Калинина. 
              Вкусные закуски на любое мероприятие.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#444c00]" />
                <a 
                  href="tel:89144386970" 
                  className="text-foreground hover:text-primary transition-colors"
                >
                  +7 (914) 438-69-70
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#444c00]" />
                <span className="text-foreground">
                  г. Чита, ул. Бабушкина д. 30
                </span>
              </div>
            </div>
          </div>

          {/* Working Hours */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-6">
              Режим работы
            </h4>
            <div className="space-y-2 text-muted-foreground">
              <div className="flex justify-between">
                <span>24/7</span>
              </div>
            </div>
          </div>

          {/* Delivery Info */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-6">
              Доставка
            </h4>
            <div className="space-y-3 text-muted-foreground">
              <div>
                <span className="font-medium text-foreground">По городу:</span> от 300₽
              </div>
              <div>
                <span className="font-medium text-foreground">Отдаленные районы:</span> по тарифам такси
              </div>
              <div>
                <span className="font-medium text-foreground">Бесплатно:</span> от 8000₽
              </div>
            </div>
            
            <div className="mt-6">
              <Button
                className="bg-[#444c00] text-white hover:bg-[#333900] transition-all duration-200"
                asChild
              >
                <a 
                  href="https://vk.ru/salat_chita?from=groups" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  ВКонтакте
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/50 text-center">
          <p className="text-muted-foreground mb-2">
            Самозанятая, работаю с юридическими лицами. 
            Оформляю договор, предоставляю чек.
          </p>
          <Link
            to="/privacy-policy"
            className="text-sm text-[#444c00] hover:text-[#333900] transition-colors"
          >
            Политика конфиденциальности
          </Link>
          <Link
            to="/offer"
            className="block text-sm text-[#444c00] hover:text-[#333900] transition-colors"
          >
            Договор оферты
          </Link> 
        </div>
      </div>
    </footer>
  );
};

export default Footer;

