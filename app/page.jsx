import Aboutus from './components/Aboutus/index';
import Services from './components/Services/index';
import Dedicated from './components/Dedicated/index';
import Testimonials from './components/Testimonials/index';
import Articles from './components/Articles/index';
import FAQ from './components/FAQ/index';
import Joinus from './components/Joinus/index';
import WhatsApp from './components/WhatsApp';
import TrustedBy from './components/TrustedBy';
import ChatBot from './components/ChatBot';
import Hero from './components/Hero';
import CertifiedEngineers from './components/CertifiedEngineers';


export default function Home() {
  return (
    <main>
      <Hero />
      <Aboutus />
      <Services />
      <CertifiedEngineers />
      <Dedicated />
      <Testimonials />
      <TrustedBy />
      <Articles />
      <FAQ />
      <Joinus />
      <WhatsApp />
      {/* <ChatBot /> */}
    </main>
  );
}
