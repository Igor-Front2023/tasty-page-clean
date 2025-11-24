import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Menu from '@/components/Menu'; // 🔹 ВОЗВРАЩАЕМ КАК БЫЛО
import Footer from '@/components/Footer';
import Cart from '@/components/Cart';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Cart />
      <main>
        <Hero />
        <About />
        <Menu />
      </main>
      <Footer />
    </div>
  );
};

export default Index;