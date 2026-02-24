import React, { useState, useEffect } from 'react';
import { 
  Camera, 
  ChevronRight, 
  Menu, 
  X, 
  Instagram, 
  Facebook, 
  Mail, 
  Phone, 
  MapPin, 
  Star,
  Play
} from 'lucide-react';

// --- CONFIG & DATA ---
const BRAND_COLORS = {
  gold: '#D4AF37',
  goldHover: '#B58B22',
  dark: '#0A0A0A',
  darker: '#050505',
  light: '#FDFBF7',
};

const PORTFOLIO_ITEMS = [
  { id: 1, category: 'Wedding', img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800', title: 'The Royal Nuptials' },
  { id: 2, category: 'Corporate', img: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=800', title: 'Tech Summit Accra' },
  { id: 3, category: 'Birthday', img: 'https://images.unsplash.com/photo-1530103862676-de3c9de59f9e?auto=format&fit=crop&q=80&w=800', title: '50th Golden Jubilee' },
  { id: 4, category: 'Wedding', img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800', title: 'Vows by the Coast' },
  { id: 5, category: 'Corporate', img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800', title: 'Annual Gala' },
  { id: 6, category: 'Wedding', img: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&q=80&w=800', title: 'Kente & Culture' },
  { id: 7, category: 'Birthday', img: 'https://images.unsplash.com/photo-1533147670608-2a2f9775d3a4?auto=format&fit=crop&q=80&w=800', title: 'Sweet Sixteen' },
  { id: 8, category: 'Wedding', img: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=800', title: 'Aburi Gardens Wedding' },
  { id: 9, category: 'Corporate', img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32d7?auto=format&fit=crop&q=80&w=800', title: 'Executive Portraits' },
  { id: 10, category: 'Birthday', img: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=800', title: 'Surprise Dinner' },
  { id: 11, category: 'Wedding', img: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=800', title: 'The First Dance' },
  { id: 12, category: 'Corporate', img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800', title: 'Startup Launch' },
  { id: 13, category: 'Wedding', img: 'https://images.unsplash.com/photo-1544078755-9a842f1f0088?auto=format&fit=crop&q=80&w=800', title: 'Golden Hour Romance' },
  { id: 14, category: 'Birthday', img: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=800', title: '30th Bash' },
  { id: 15, category: 'Corporate', img: 'https://images.unsplash.com/photo-1558403194-611308249627?auto=format&fit=crop&q=80&w=800', title: 'Brand Storytelling' },
  { id: 16, category: 'Wedding', img: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=800', title: 'Timeless Elegance' },
];

const TESTIMONIALS = [
  {
    name: "Ama & Kwame",
    location: "Accra",
    text: "Midas Touch made our wedding unforgettable. Every photo felt magical. They truly captured the essence of our love and the joy of our families.",
  },
  {
    name: "Kofi Mensah, CEO",
    location: "TechNova Ghana",
    text: "Professional, discreet, and incredibly talented. They delivered our corporate event photos in record time, perfectly aligning with our brand's prestige.",
  },
  {
    name: "Akosua",
    location: "East Legon",
    text: "My 40th birthday was captured so beautifully. Looking at the album brings tears to my eyes. The gold-standard service is not just a name; it's a promise.",
  }
];

// --- MAIN COMPONENT ---
export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [formStatus, setFormStatus] = useState(null);

  // Handle Scroll for Navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredPortfolio = activeFilter === 'All' 
    ? PORTFOLIO_ITEMS 
    : PORTFOLIO_ITEMS.filter(item => item.category === activeFilter);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => {
      setFormStatus('success');
      e.target.reset();
      setTimeout(() => setFormStatus(null), 5000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#FDFBF7] font-sans selection:bg-[#D4AF37] selection:text-white">
      {/* --- INJECTED STYLES FOR FONTS & SMOOTH SCROLL --- */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Montserrat:wght@300;400;500;600&display=swap');
        
        html { scroll-behavior: smooth; }
        .font-serif { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'Montserrat', sans-serif; }
        
        .masonry-grid {
          column-count: 1;
          column-gap: 1.5rem;
        }
        @media (min-width: 640px) { .masonry-grid { column-count: 2; } }
        @media (min-width: 1024px) { .masonry-grid { column-count: 3; } }
        
        .masonry-item {
          break-inside: avoid;
          margin-bottom: 1.5rem;
        }

        .fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />

      {/* --- NAVBAR --- */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-[#050505]/95 backdrop-blur-md py-4 shadow-[0_4px_30px_rgba(0,0,0,0.5)]' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#" className="flex items-center gap-2 group">
            <Camera className="w-8 h-8 text-[#D4AF37] group-hover:rotate-12 transition-transform duration-500" />
            <span className="font-serif text-2xl font-bold tracking-wider text-white">
              MIDAS <span className="text-[#D4AF37]">TOUCH</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase">
            <a href="#about" className="hover:text-[#D4AF37] transition-colors">About</a>
            <a href="#packages" className="hover:text-[#D4AF37] transition-colors">Packages</a>
            <a href="#portfolio" className="hover:text-[#D4AF37] transition-colors">Portfolio</a>
            <a href="#testimonials" className="hover:text-[#D4AF37] transition-colors">Reviews</a>
            <a href="#contact" className="border border-[#D4AF37] text-[#D4AF37] px-6 py-2 rounded hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all duration-300">
              Book Now
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>

        {/* Mobile Nav */}
        <div className={`md:hidden absolute top-full left-0 w-full bg-[#050505] transition-all duration-300 overflow-hidden ${mobileMenuOpen ? 'max-h-96 border-b border-[#D4AF37]/30' : 'max-h-0'}`}>
          <div className="flex flex-col px-6 py-4 gap-4 text-center uppercase tracking-widest text-sm">
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#D4AF37]">About</a>
            <a href="#packages" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#D4AF37]">Packages</a>
            <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="py-2 hover:text-[#D4AF37]">Portfolio</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="py-2 text-[#D4AF37] font-bold">Book Now</a>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=2070" 
            alt="Luxury Wedding Photographer in Ghana" 
            className="w-full h-full object-cover scale-105 animate-[pulse_20s_ease-in-out_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-[#0A0A0A]"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto fade-in-up">
          <p className="text-[#D4AF37] uppercase tracking-[0.3em] text-sm md:text-base mb-6 font-medium">
            Accra Event Photographer
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
            Every Moment Deserves the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB]">Midas Touch</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 font-light max-w-2xl mx-auto">
            Premium Wedding, Birthday & Corporate Event Photography in Ghana and West Africa.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a href="#portfolio" className="bg-[#D4AF37] text-[#0A0A0A] px-8 py-4 uppercase tracking-widest text-sm font-semibold hover:bg-white transition-colors duration-300 w-full sm:w-auto">
              View Portfolio
            </a>
            <a href="#contact" className="border border-white/50 text-white px-8 py-4 uppercase tracking-widest text-sm font-medium hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors duration-300 w-full sm:w-auto">
              Book a Session
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-70">
          <span className="text-xs uppercase tracking-widest text-gray-400">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#D4AF37] to-transparent"></div>
        </div>
      </header>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-24 md:py-32 bg-[#FDFBF7] text-[#0A0A0A] relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -inset-4 border border-[#D4AF37]/40 translate-x-4 translate-y-4"></div>
              <img 
                src="https://images.unsplash.com/photo-1554046920-90dcac824ab8?auto=format&fit=crop&q=80&w=1000" 
                alt="Midas Touch Lead Photographer" 
                className="relative z-10 w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
                loading="lazy"
              />
              <div className="absolute bottom-6 -right-6 z-20 bg-[#0A0A0A] text-white p-6 hidden md:block">
                <p className="font-serif text-3xl text-[#D4AF37]">10+</p>
                <p className="text-sm tracking-widest uppercase">Years of Excellence</p>
              </div>
            </div>
            
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Crafting Timeless <span className="italic text-[#D4AF37]">Masterpieces</span></h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                At Midas Touch, we believe that luxury is not just seen; it is felt. Based in the heart of Accra, Ghana, we transform fleeting moments into timeless masterpieces. 
              </p>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                From grand coastal weddings to corporate excellence and unforgettable golden jubilees, our lens captures the elegance, profound emotion, and vibrant energy of your most treasured days. We don't just take photographs; we curate legacies.
              </p>
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Signature_placeholder.svg/1200px-Signature_placeholder.svg.png" alt="Signature" className="w-48 opacity-40 mb-8 filter invert" style={{filter: 'invert(0)'}} />
              <div className="flex items-center gap-4">
                <a href="#contact" className="flex items-center gap-2 text-[#0A0A0A] font-bold uppercase tracking-widest border-b-2 border-[#D4AF37] pb-1 hover:text-[#D4AF37] transition-colors">
                  Discover Our Vision <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SERVICES / PACKAGES SECTION --- */}
      <section id="packages" className="py-24 md:py-32 bg-[#050505] relative border-t border-white/5">
        {/* Subtle background element */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#D4AF37]/5 to-transparent pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">The <span className="text-[#D4AF37]">Gold Standard</span> Packages</h2>
            <p className="text-gray-400">Curated experiences designed for the discerning client. We offer bespoke services to ensure your event receives the prestige it demands.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
            {/* Package 1 */}
            <div className="bg-[#0A0A0A] border border-white/10 p-10 md:p-12 hover:border-[#D4AF37]/50 transition-colors duration-500 group relative flex flex-col">
              <div className="mb-8">
                <h3 className="font-serif text-3xl mb-2 group-hover:text-[#D4AF37] transition-colors">Celebration Prestige</h3>
                <p className="text-sm text-gray-500 uppercase tracking-widest">Weddings & Birthdays</p>
              </div>
              <div className="text-4xl font-light mb-8 font-serif">
                <span className="text-xl text-[#D4AF37] mr-1 align-top">GH₵</span>
                Starting at 15,000
              </div>
              <ul className="space-y-4 mb-12 flex-grow text-gray-300">
                <li className="flex items-start gap-3"><Star className="w-5 h-5 text-[#D4AF37] shrink-0" /> <span>Full day (8-10 hours) coverage</span></li>
                <li className="flex items-start gap-3"><Star className="w-5 h-5 text-[#D4AF37] shrink-0" /> <span>350+ professionally edited high-res images</span></li>
                <li className="flex items-start gap-3"><Star className="w-5 h-5 text-[#D4AF37] shrink-0" /> <span>Cinematic highlight reel (4K)</span></li>
                <li className="flex items-start gap-3"><Star className="w-5 h-5 text-[#D4AF37] shrink-0" /> <span>Online private gallery & Premium Photobook</span></li>
                <li className="flex items-start gap-3"><Star className="w-5 h-5 text-[#D4AF37] shrink-0" /> <span>72-hour sneak peek delivery</span></li>
              </ul>
              <a href="#contact" className="block text-center border border-[#D4AF37] text-[#D4AF37] py-4 uppercase tracking-widest text-sm font-bold hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-colors duration-300">
                Book Celebration
              </a>
            </div>

            {/* Package 2 - Most Popular */}
            <div className="bg-gradient-to-b from-[#111] to-[#0A0A0A] border border-[#D4AF37] p-10 md:p-12 relative shadow-[0_0_40px_rgba(212,175,55,0.1)] flex flex-col transform md:-translate-y-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#D4AF37] text-[#0A0A0A] px-4 py-1 text-xs uppercase tracking-widest font-bold">
                Most Popular
              </div>
              <div className="mb-8">
                <h3 className="font-serif text-3xl mb-2 text-[#D4AF37]">Corporate Excellence</h3>
                <p className="text-sm text-gray-500 uppercase tracking-widest">Galas & Brand Events</p>
              </div>
              <div className="text-4xl font-light mb-8 font-serif">
                <span className="text-xl text-[#D4AF37] mr-1 align-top">GH₵</span>
                Custom Quote
              </div>
              <ul className="space-y-4 mb-12 flex-grow text-gray-300">
                <li className="flex items-start gap-3"><Star className="w-5 h-5 text-[#D4AF37] shrink-0" /> <span>Comprehensive multi-day coverage options</span></li>
                <li className="flex items-start gap-3"><Star className="w-5 h-5 text-[#D4AF37] shrink-0" /> <span>Executive portraits & headshots station</span></li>
                <li className="flex items-start gap-3"><Star className="w-5 h-5 text-[#D4AF37] shrink-0" /> <span>Brand-focused storytelling & PR shots</span></li>
                <li className="flex items-start gap-3"><Star className="w-5 h-5 text-[#D4AF37] shrink-0" /> <span>Same-day turnaround for press releases</span></li>
                <li className="flex items-start gap-3"><Star className="w-5 h-5 text-[#D4AF37] shrink-0" /> <span>Full commercial usage rights</span></li>
              </ul>
              <a href="#contact" className="block text-center bg-[#D4AF37] text-[#0A0A0A] py-4 uppercase tracking-widest text-sm font-bold hover:bg-white transition-colors duration-300">
                Request Corporate Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* --- PORTFOLIO SECTION --- */}
      <section id="portfolio" className="py-24 md:py-32 bg-[#FDFBF7] text-[#0A0A0A]">
        <div className="max-w-[90rem] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">The <span className="text-[#D4AF37]">Gallery</span></h2>
              <p className="text-gray-600 text-lg">A curated selection of our finest moments across weddings, high-profile corporate events, and luxury celebrations in West Africa.</p>
            </div>
            
            {/* Filters */}
            <div className="flex flex-wrap gap-4">
              {['All', 'Wedding', 'Corporate', 'Birthday'].map(filter => (
                <button 
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-6 py-2 uppercase tracking-widest text-xs font-bold transition-all duration-300 ${
                    activeFilter === filter 
                      ? 'bg-[#0A0A0A] text-[#D4AF37]' 
                      : 'border border-gray-300 text-gray-500 hover:border-[#0A0A0A] hover:text-[#0A0A0A]'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Masonry Grid */}
          <div className="masonry-grid">
            {filteredPortfolio.map((item) => (
              <div key={item.id} className="masonry-item relative group overflow-hidden cursor-pointer">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className="text-[#D4AF37] text-xs font-bold tracking-widest uppercase mb-2">{item.category}</span>
                  <h3 className="text-white font-serif text-2xl">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[#0A0A0A] font-bold uppercase tracking-widest hover:text-[#D4AF37] transition-colors">
              <Instagram className="w-5 h-5" /> Follow for more magic
            </a>
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS --- */}
      <section id="testimonials" className="py-24 md:py-32 bg-[#0A0A0A] border-t border-white/10 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-16 text-center">Client <span className="text-[#D4AF37]">Love</span></h2>
          
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {TESTIMONIALS.map((testimonial, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 p-10 relative">
                <div className="text-[#D4AF37] text-6xl font-serif absolute top-4 left-6 opacity-40">"</div>
                <div className="flex gap-1 mb-6 text-[#D4AF37]">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-gray-300 italic mb-8 relative z-10 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div>
                  <h4 className="font-serif text-xl text-white">{testimonial.name}</h4>
                  <p className="text-[#D4AF37] text-sm tracking-widest uppercase">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-24 md:py-32 bg-gradient-to-br from-[#050505] to-[#111]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            
            {/* Contact Info */}
            <div>
              <p className="text-[#D4AF37] uppercase tracking-[0.2em] text-sm mb-4 font-bold">Inquire</p>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
                Let’s Create Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB]">Golden</span> Together
              </h2>
              <p className="text-gray-400 text-lg mb-12 max-w-md">
                We take on a limited number of commissions each year to ensure the highest level of detail and service. Reach out to secure your date.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-white/5 p-4 rounded-full border border-white/10 text-[#D4AF37]">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-serif text-xl mb-1">Email Us</h4>
                    <p className="text-gray-400">info@midastouchgh.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-white/5 p-4 rounded-full border border-white/10 text-[#D4AF37]">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-serif text-xl mb-1">Call Us</h4>
                    <p className="text-gray-400">+233 24 123 4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-white/5 p-4 rounded-full border border-white/10 text-[#D4AF37]">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-serif text-xl mb-1">Studio Location</h4>
                    <p className="text-gray-400">East Legon, Accra, Ghana<br/>(By Appointment Only)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-[#0A0A0A] p-8 md:p-12 border border-[#D4AF37]/30 shadow-2xl relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 blur-3xl pointer-events-none"></div>
              
              <form onSubmit={handleFormSubmit} className="space-y-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Full Name</label>
                    <input required type="text" className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-[#D4AF37] transition-colors placeholder:text-gray-700" placeholder="Kwame Osei" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                    <input required type="email" className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-[#D4AF37] transition-colors placeholder:text-gray-700" placeholder="kwame@example.com" />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Phone Number</label>
                    <input required type="tel" className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-[#D4AF37] transition-colors placeholder:text-gray-700" placeholder="+233 ..." />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Event Date</label>
                    <input type="date" className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-[#D4AF37] transition-colors [color-scheme:dark]" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Event Type</label>
                  <select required className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-[#D4AF37] transition-colors appearance-none">
                    <option value="" className="bg-[#0A0A0A]">Select an event type...</option>
                    <option value="wedding" className="bg-[#0A0A0A]">Wedding</option>
                    <option value="corporate" className="bg-[#0A0A0A]">Corporate Event</option>
                    <option value="birthday" className="bg-[#0A0A0A]">Birthday / Jubilee</option>
                    <option value="other" className="bg-[#0A0A0A]">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Tell us about your vision</label>
                  <textarea required rows="4" className="w-full bg-transparent border-b border-white/20 pb-2 text-white focus:outline-none focus:border-[#D4AF37] transition-colors resize-none placeholder:text-gray-700" placeholder="Share details about venues, aesthetics, and expectations..."></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={formStatus === 'sending'}
                  className="w-full bg-[#D4AF37] text-[#0A0A0A] py-4 uppercase tracking-widest text-sm font-bold hover:bg-white transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
                >
                  {formStatus === 'sending' ? 'Sending Inquiry...' : formStatus === 'success' ? 'Request Sent Successfully!' : 'Submit Inquiry'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-[#050505] pt-20 pb-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10 border-b border-white/10 pb-12 mb-8">
            <a href="#" className="flex items-center gap-2">
              <Camera className="w-6 h-6 text-[#D4AF37]" />
              <span className="font-serif text-2xl font-bold tracking-wider text-white">
                MIDAS <span className="text-[#D4AF37]">TOUCH</span>
              </span>
            </a>
            
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-[#D4AF37] transition-colors p-2 bg-white/5 rounded-full"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-[#D4AF37] transition-colors p-2 bg-white/5 rounded-full"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-gray-400 hover:text-[#D4AF37] transition-colors p-2 bg-white/5 rounded-full"><Play className="w-5 h-5" /></a> {/* TikTok/Video placeholder */}
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 uppercase tracking-widest">
            <p>© 2026 Midas Touch Photography. All Rights Reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}