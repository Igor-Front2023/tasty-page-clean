import { Clock, Shield, Truck, Star } from 'lucide-react';
import photoImage from '@/assets/images/lena_furshed.jpg';

const About = () => {
  const benefits = [
    {
      icon: Clock,
      title: 'Экономия времени'
    },
    {
      icon: Shield,
      title: 'Качество и свежесть' 
    },
    {
      icon: Truck,
      title: 'Доставка к назначенному времени'
    },
    {
      icon: Star,
      title: 'Профессиональный подход'
    }
  ];

  return (
    <section className="py-20 bg-gradient-warm">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-6 text-center">
            <div>Ваш фуршетный мастер</div>
            <div>Елена Калинина</div>
          </h2>
          
          {/* Circular photo container - добавлено в соответствии с вашим запросом */}
          <div className="flex justify-center mb-8">
            <div className="w-48 h-48 rounded-full overflow-hidden shadow-hero border-4 border-primary/20 hover:scale-105 transition-transform duration-300">
              <img
                src={photoImage}
                alt="Елена Калинина - фуршетный мастер"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-center">
            Делая заказ у меня, вы освобождаете свои руки от готовки дома и закупки продуктов. Взамен получаете:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-card rounded-xl p-6 shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-1"
            >
              <div className="bg-[#444c00] p-3 rounded-lg w-12 h-12 flex justify-center items-center mb-4 mx-auto">
                <benefit.icon className="w-6 h-6 text-white" />

              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3 text-center">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
