import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Technologies from './components/Technologies';
import Specifications from './components/Specifications';
import Ecosystem from './components/Ecosystem';
import Pricing from './components/Pricing';
import OrderForm from './components/OrderForm';
import SubscriptionForm from './components/SubscriptionForm';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <Technologies />
        <Specifications />
        <Ecosystem />
        <Pricing />
        <OrderForm />
        <SubscriptionForm />
      </main>
      <Footer />
    </>
  );
}

export default App;