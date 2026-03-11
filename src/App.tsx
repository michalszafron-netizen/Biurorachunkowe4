/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Lock, 
  ChevronRight, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  Calculator as CalcIcon,
  Menu,
  X,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O firmie', href: '#about' },
    { name: 'Misja', href: '#mission' },
    { name: 'Usługi', href: '#services' },
    { name: 'Kontakt', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-3' : 'bg-gradient-to-b from-black/50 to-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <span className={`text-2xl font-serif font-bold tracking-tighter transition-colors duration-300 ${scrolled ? 'text-navy' : 'text-white'}`}>
              APEX<span className="text-accent">FINANSE</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-sm font-medium hover:text-accent transition-colors ${scrolled ? 'text-slate-700' : 'text-white'}`}
              >
                {link.name}
              </a>
            ))}
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={`${scrolled ? 'text-navy' : 'text-white'} hover:text-accent transition-colors`}>
              <Linkedin size={20} />
            </a>
            <button className="bg-accent text-white px-6 py-2 rounded-sm text-sm font-semibold hover:bg-blue-700 transition-all shadow-lg">
              Bezpłatna Konsultacja
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className={scrolled ? 'text-navy' : 'text-white'}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white absolute top-full left-0 w-full shadow-xl border-t border-slate-100"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-3 py-4 text-base font-medium text-slate-700 hover:text-accent hover:bg-slate-50"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 flex items-center space-x-4 px-3">
                <a href="https://linkedin.com" className="text-navy">
                  <Linkedin size={24} />
                </a>
                <button className="w-full bg-accent text-white px-6 py-3 rounded-sm font-semibold">
                  Bezpłatna Konsultacja
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen lg:h-screen flex items-center overflow-hidden py-20 lg:py-0">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/apex-hero/2000/1200" 
          alt="Modern Office Building" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-navy/80 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full lg:mb-32">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <span className="inline-block text-accent font-bold tracking-widest uppercase text-xs mb-4 bg-accent/10 px-3 py-1 rounded-sm">
            Eksperci w Finansach Spółek
          </span>
          <h1 className="text-3xl md:text-5xl text-white font-bold leading-tight mb-6">
            Fundament finansowy <br />
            <span className="italic font-serif font-normal text-blue-200">Twojej spółki</span>
          </h1>
          <p className="text-lg text-blue-100/80 mb-10 max-w-lg leading-relaxed">
            Zapewniamy kompleksową obsługę księgową, kadrową i doradczą dla wymagających przedsiębiorstw. Skup się na rozwoju, my zajmiemy się resztą.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#services"
              className="bg-accent text-white px-8 py-4 rounded-sm font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 group"
            >
              Poznaj nasze usługi
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#calculator"
              className="border border-white/30 text-white px-8 py-4 rounded-sm font-bold text-lg hover:bg-white/10 transition-all backdrop-blur-sm text-center"
            >
              Oblicz koszt obsługi
            </a>
          </div>
        </motion.div>
      </div>

      {/* Stats overlay */}
      <div className="absolute bottom-0 left-0 w-full bg-white/5 backdrop-blur-md border-t border-white/10 py-8 hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-4 gap-8">
            {[
              { label: 'Obsłużonych spółek', value: '250+' },
              { label: 'Gwarancja OC', value: '1 mln PLN' },
              { label: 'Doświadczenie', value: '15 lat' },
              { label: 'Zadowolenie klientów', value: '99%' },
            ].map((stat, i) => (
              <div key={i} className="text-center border-r border-white/10 last:border-0">
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-xs uppercase tracking-widest text-blue-200/60 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const WhyUs = () => {
  const features = [
    {
      icon: <Shield className="text-accent" size={40} />,
      title: "Gwarancja OC na 1 000 000 PLN",
      description: "Pełne bezpieczeństwo finansowe Twojej firmy. Nasza polisa ubezpieczeniowa chroni Twoje interesy na najwyższym poziomie."
    },
    {
      icon: <Lock className="text-accent" size={40} />,
      title: "Bezpieczeństwo danych RODO",
      description: "Stosujemy najwyższe standardy ochrony informacji. Twoje dane finansowe są u nas bezpieczne i poufne."
    },
    {
      icon: <CheckCircle2 className="text-accent" size={40} />,
      title: "Ekspercka Wiedza",
      description: "Nasz zespół to certyfikowani księgowi i doradcy z wieloletnim doświadczeniem w obsłudze spółek kapitałowych."
    }
  ];

  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-navy mb-4">Dlaczego Apex Finanse?</h2>
          <div className="w-20 h-1 bg-accent mx-auto"></div>
          <p className="mt-6 text-slate-600 max-w-2xl mx-auto text-lg">
            Łączymy tradycyjną rzetelność z nowoczesnymi technologiami, dostarczając usługi skrojone pod potrzeby średnich i dużych firm.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-10 shadow-sm border border-slate-100 rounded-sm"
            >
              <div className="mb-6">{f.icon}</div>
              <h3 className="text-xl font-bold text-navy mb-4">{f.title}</h3>
              <p className="text-slate-600 leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Księgowość",
      items: ["Prowadzenie ksiąg rachunkowych", "Rozliczenia VAT i CIT", "Sprawozdawczość finansowa", "Reprezentacja przed US"],
      image: "https://picsum.photos/seed/apex-finance-1/800/1200"
    },
    {
      title: "Kadry i Płace",
      items: ["Obsługa umów o pracę i cywilnoprawnych", "Rozliczenia ZUS", "Prowadzenie akt osobowych", "Doradztwo w zakresie prawa pracy"],
      image: "https://picsum.photos/seed/apex-finance-2/800/1200"
    },
    {
      title: "Doradztwo",
      items: ["Optymalizacja podatkowa", "Analizy finansowe", "Wsparcie przy zakładaniu spółek", "Audyty wewnętrzne"],
      image: "https://picsum.photos/seed/apex-finance-3/800/1200"
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold text-navy mb-4">Nasze Usługi</h2>
            <p className="text-slate-600 text-lg">Kompleksowe wsparcie dla Twojego biznesu na każdym etapie rozwoju.</p>
          </div>
          <a href="#contact" className="mt-6 md:mt-0 text-accent font-bold flex items-center gap-2 hover:underline">
            Zobacz pełną ofertę <ChevronRight size={20} />
          </a>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} className="group relative overflow-hidden rounded-sm shadow-lg h-[500px]">
              <img 
                src={s.image} 
                alt={s.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <h3 className="text-2xl font-bold text-white mb-6">{s.title}</h3>
                <ul className="space-y-3 mb-8">
                  {s.items.map((item, idx) => (
                    <li key={idx} className="text-blue-100 flex items-start gap-2 text-sm">
                      <CheckCircle2 size={16} className="text-accent mt-0.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-3 border border-white/30 text-white font-semibold hover:bg-white hover:text-navy transition-all">
                  Dowiedz się więcej
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Calculator = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    legalForm: '',
    industry: '',
    docCount: 20
  });
  const [result, setResult] = useState<number | null>(null);

  const legalForms = ['Spółka z o.o.', 'Spółka Akcyjna', 'Spółka Jawna', 'Inna'];
  const industries = ['Handel', 'Usługi', 'Produkcja', 'IT / Nowe technologie', 'Inna'];

  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);

  const calculate = () => {
    let base = 500;
    if (formData.legalForm === 'Spółka Akcyjna') base += 500;
    if (formData.industry === 'Produkcja') base += 200;
    const docCost = formData.docCount * 5;
    setResult(base + docCost);
    setStep(4);
  };

  return (
    <section id="calculator" className="py-24 bg-navy text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/10 skew-x-12 translate-x-1/2"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/20 mb-6">
            <CalcIcon size={32} className="text-accent" />
          </div>
          <h2 className="text-4xl font-bold mb-4">Kalkulator Obsługi</h2>
          <p className="text-blue-200">Otrzymaj wstępną estymację kosztów w 3 prostych krokach.</p>
        </div>

        <div className="bg-white text-slate-900 p-8 md:p-12 rounded-sm shadow-2xl">
          {/* Progress Bar */}
          <div className="flex justify-between mb-12 relative">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 z-0"></div>
            {[1, 2, 3].map((s) => (
              <div 
                key={s} 
                className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${step >= s ? 'bg-accent text-white' : 'bg-slate-200 text-slate-400'}`}
              >
                {s}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="text-xl font-bold mb-6">Krok 1: Wybierz formę prawną</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {legalForms.map((form) => (
                    <button
                      key={form}
                      onClick={() => { setFormData({ ...formData, legalForm: form }); handleNext(); }}
                      className={`p-4 border text-left rounded-sm transition-all ${formData.legalForm === form ? 'border-accent bg-blue-50 text-accent' : 'border-slate-200 hover:border-accent'}`}
                    >
                      {form}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="text-xl font-bold mb-6">Krok 2: Branża działalności</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {industries.map((ind) => (
                    <button
                      key={ind}
                      onClick={() => { setFormData({ ...formData, industry: ind }); handleNext(); }}
                      className={`p-4 border text-left rounded-sm transition-all ${formData.industry === ind ? 'border-accent bg-blue-50 text-accent' : 'border-slate-200 hover:border-accent'}`}
                    >
                      {ind}
                    </button>
                  ))}
                </div>
                <button onClick={handlePrev} className="mt-8 text-slate-500 hover:text-navy font-medium">Wróć</button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div 
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="text-xl font-bold mb-6">Krok 3: Średnia ilość dokumentów miesięcznie</h3>
                <div className="space-y-8">
                  <input 
                    type="range" 
                    min="1" 
                    max="500" 
                    value={formData.docCount}
                    onChange={(e) => setFormData({ ...formData, docCount: parseInt(e.target.value) })}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-accent"
                  />
                  <div className="text-center">
                    <span className="text-5xl font-bold text-navy">{formData.docCount}</span>
                    <span className="text-slate-500 ml-2">sztuk</span>
                  </div>
                  <div className="flex justify-between items-center pt-4">
                    <button onClick={handlePrev} className="text-slate-500 hover:text-navy font-medium">Wróć</button>
                    <button 
                      onClick={calculate}
                      className="bg-accent text-white px-10 py-4 rounded-sm font-bold hover:bg-blue-700 transition-all"
                    >
                      Oblicz estymację
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div 
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <h3 className="text-2xl font-bold mb-2">Twoja estymacja</h3>
                <p className="text-slate-500 mb-8">Szacunkowy koszt miesięcznej obsługi netto:</p>
                <div className="text-6xl font-bold text-accent mb-10">
                  od {result} <span className="text-2xl">PLN</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="bg-navy text-white px-8 py-4 rounded-sm font-bold hover:bg-slate-800 transition-all">
                    Zamów darmową wycenę
                  </button>
                  <button 
                    onClick={() => setStep(1)}
                    className="border border-slate-200 text-slate-600 px-8 py-4 rounded-sm font-bold hover:bg-slate-50 transition-all"
                  >
                    Oblicz ponownie
                  </button>
                </div>
                <p className="mt-8 text-xs text-slate-400 italic">
                  * Podana kwota ma charakter informacyjny i nie stanowi oferty w rozumieniu Kodeksu Cywilnego.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold text-navy mb-6">Skontaktuj się z nami</h2>
            <p className="text-slate-600 text-lg mb-12">
              Nasi eksperci są do Twojej dyspozycji. Odpowiemy na Twoje zapytanie w ciągu 24 godzin.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                  <Phone className="text-accent" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-navy">Zadzwoń do nas</h4>
                  <p className="text-slate-600">+48 22 123 45 67</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                  <Mail className="text-accent" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-navy">Napisz e-mail</h4>
                  <p className="text-slate-600">biuro@apexfinanse.pl</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                  <MapPin className="text-accent" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-navy">Odwiedź biuro</h4>
                  <p className="text-slate-600">ul. Business Park 12, 00-001 Warszawa</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-8 bg-slate-50 rounded-sm">
              <h4 className="font-bold text-navy mb-4">Dane rejestrowe spółki:</h4>
              <div className="text-sm text-slate-500 space-y-1">
                <p>Apex Finanse Sp. z o.o.</p>
                <p>NIP: 1234567890 | REGON: 123456789</p>
                <p>KRS: 0000123456</p>
                <p>Kapitał zakładowy: 50 000 PLN</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 md:p-12 shadow-2xl border border-slate-100 rounded-sm">
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Imię i Nazwisko</label>
                  <input type="text" className="w-full px-4 py-3 border border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all" placeholder="Jan Kowalski" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Nazwa Firmy</label>
                  <input type="text" className="w-full px-4 py-3 border border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all" placeholder="Twoja Firma Sp. z o.o." />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Adres E-mail</label>
                <input type="email" className="w-full px-4 py-3 border border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all" placeholder="kontakt@firma.pl" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Temat</label>
                <select className="w-full px-4 py-3 border border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all bg-white">
                  <option>Zapytanie o ofertę księgową</option>
                  <option>Kadry i Płace</option>
                  <option>Doradztwo biznesowe</option>
                  <option>Inne</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Wiadomość</label>
                <textarea rows={4} className="w-full px-4 py-3 border border-slate-200 focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all" placeholder="W czym możemy pomóc?"></textarea>
              </div>
              <button className="w-full bg-navy text-white py-4 rounded-sm font-bold hover:bg-slate-800 transition-all shadow-lg">
                Wyślij wiadomość
              </button>
              <p className="text-xs text-slate-400 text-center">
                Klikając wyślij, akceptujesz naszą politykę prywatności i zasady przetwarzania danych RODO.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-navy text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <span className="text-2xl font-serif font-bold tracking-tighter">
              APEX<span className="text-accent">FINANSE</span>
            </span>
            <p className="mt-6 text-blue-200/60 leading-relaxed">
              Profesjonalne biuro rachunkowe dedykowane dla spółek z o.o. i średnich przedsiębiorstw. Twoje bezpieczeństwo finansowe to nasz priorytet.
            </p>
            <div className="mt-8 flex space-x-4">
              <a href="https://linkedin.com" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">Nawigacja</h4>
            <ul className="space-y-4 text-blue-200/60">
              <li><a href="#about" className="hover:text-white transition-colors">O firmie</a></li>
              <li><a href="#mission" className="hover:text-white transition-colors">Nasza Misja</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Usługi</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Kontakt</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Usługi</h4>
            <ul className="space-y-4 text-blue-200/60">
              <li><a href="#" className="hover:text-white transition-colors">Księgowość Spółek</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Kadry i Płace</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Doradztwo Podatkowe</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Audyt Finansowy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Aktualności z LinkedIn</h4>
            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-sm border border-white/10">
                <p className="text-xs text-blue-200/40 mb-2">12 Mar 2024</p>
                <p className="text-sm text-blue-100">Zmiany w CIT 2024 - co musi wiedzieć zarząd spółki z o.o.?</p>
              </div>
              <div className="p-4 bg-white/5 rounded-sm border border-white/10">
                <p className="text-xs text-blue-200/40 mb-2">05 Mar 2024</p>
                <p className="text-sm text-blue-100">Jak optymalizować koszty pracownicze w średniej firmie?</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-blue-200/40">
          <p>© 2024 Apex Finanse Sp. z o.o. Wszelkie prawa zastrzeżone.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Polityka Prywatności</a>
            <a href="#" className="hover:text-white">RODO</a>
            <a href="#" className="hover:text-white">Mapa Strony</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <WhyUs />
      
      {/* Mission Section */}
      <section id="mission" className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-50 -z-10 rounded-full"></div>
              <img 
                src="https://picsum.photos/seed/apex-meeting/1000/800" 
                alt="Business Meeting" 
                className="rounded-sm shadow-2xl relative z-10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-accent p-8 text-white rounded-sm shadow-xl z-20 hidden md:block">
                <p className="text-2xl font-serif italic">"Twoje liczby, <br />nasza pasja."</p>
              </div>
            </div>
            <div>
              <span className="text-accent font-bold uppercase tracking-widest text-sm">Nasza Misja</span>
              <h2 className="text-4xl font-bold text-navy mt-4 mb-8">Wspieramy fundamenty polskiego biznesu</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                W Apex Finanse wierzymy, że rzetelna księgowość to nie tylko obowiązek, ale przede wszystkim potężne narzędzie zarządcze. Naszą misją jest dostarczanie precyzyjnych danych finansowych, które pozwalają liderom biznesu podejmować odważne i trafne decyzje.
              </p>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Stawiamy na transparentność, nowoczesne narzędzia raportowe i osobiste podejście do każdego klienta. Nie jesteśmy tylko Twoim biurem rachunkowym – jesteśmy Twoim partnerem w sukcesie.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="font-bold text-navy">Transparentność</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="font-bold text-navy">Innowacyjność</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="font-bold text-navy">Rzetelność</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="font-bold text-navy">Partnerstwo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Services />
      <Calculator />
      <Contact />
      <Footer />
    </div>
  );
}
