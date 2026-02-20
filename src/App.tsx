import { useState, useEffect, useRef } from 'react';
import { 
  Menu, 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  Truck, 
  Droplet, 
  HardHat, 
  CheckCircle, 
  ArrowRight, 
  Building2, 
  Ruler,
  ChevronRight,
  MessageCircle,
  ChevronLeft
} from 'lucide-react';

// --- Components ---

// Scroll Animation Wrapper
const FadeInSection = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting));
    }, { threshold: 0.1 }); // Trigger when 10% visible
    
    const currentElement = domRef.current;
    if (currentElement) observer.observe(currentElement);
    
    return () => {
      if (currentElement) observer.unobserve(currentElement);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 ease-out transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// Hero Carousel Component
const HeroCarousel = ({ scrollToSection }: { scrollToSection: (id: string) => void }) => {
  const slides = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
      title: "Building Kenya's Future Infrastructure",
      subtitle: "Premier Civil Engineering specializing in road construction and structural integrity.",
      highlight: "Infrastructure"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
      title: "Sustainable Water Solutions",
      subtitle: "Engineering reliable water pans, dams, and piping networks for communities.",
      highlight: "Water Works"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80",
      title: "Quality Residential Construction",
      subtitle: "Delivering bungalows and superstructures with unmatched precision.",
      highlight: "Construction"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change every 5 seconds
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div 
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background Image with Zoom Effect */}
          <div 
            className={`absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] ease-linear ${
              index === currentSlide ? 'scale-110' : 'scale-100'
            }`}
            style={{ backgroundImage: `url('${slide.image}')` }}
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-900/40" />
          
          {/* Content */}
          <div className="relative h-full flex items-center justify-center text-center px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto transform transition-all duration-1000 translate-y-0">
               <h1 className={`text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6 transition-all duration-700 delay-300 transform ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                {slide.title.split(slide.highlight)[0]}
                <span className="text-orange-500">{slide.highlight}</span>
                {slide.title.split(slide.highlight)[1]}
              </h1>
              <p className={`mt-4 text-xl text-gray-200 max-w-2xl mx-auto mb-10 font-light transition-all duration-700 delay-500 transform ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                {slide.subtitle}
              </p>
              <div className={`flex flex-col sm:flex-row justify-center gap-4 transition-all duration-700 delay-700 transform ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg shadow-lg transition-all transform hover:-translate-y-1 hover:shadow-orange-500/30"
                >
                  Request a Quote
                </button>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-blue-900 transition-all"
                >
                  Our Expertise
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Controls */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-all hover:scale-110 hidden md:block"
      >
        <ChevronLeft size={32} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-all hover:scale-110 hidden md:block"
      >
        <ChevronRight size={32} />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-orange-500 w-8' : 'bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="font-sans text-gray-800 antialiased bg-gray-50 overflow-x-hidden">
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => scrollToSection('home')}>
              <div className={`font-bold text-2xl tracking-tighter flex items-center gap-3 ${scrolled ? 'text-blue-900' : 'text-white'}`}>
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-700 rounded-lg flex items-center justify-center text-white shadow-md">
                  <span className="text-2xl font-black italic">S</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-extrabold tracking-wide leading-none">STREAMFLOW</span>
                  <span className={`text-xs font-bold tracking-[0.3em] ${scrolled ? 'text-orange-600' : 'text-orange-300'}`}>LIMITED</span>
                </div>
              </div>
            </div>
            
            <div className="hidden md:flex space-x-8">
              {['Home', 'About', 'Services', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-colors hover:text-orange-500 ${scrolled ? 'text-gray-700' : 'text-gray-200'}`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`p-2 rounded-md ${scrolled ? 'text-gray-800' : 'text-white'}`}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white shadow-xl absolute w-full top-full left-0 border-t">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {['Home', 'About', 'Services', 'Projects', 'Contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-orange-600 hover:bg-gray-50 w-full text-left"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Dynamic Hero Section */}
      <section id="home">
        <HeroCarousel scrollToSection={scrollToSection} />
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <FadeInSection>
              <div className="mb-12 lg:mb-0">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm font-semibold mb-4">
                  About Streamflow Limited
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Engineering Excellence & <br/>
                  <span className="text-blue-900">Contractual Integrity</span>
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Located in Murang'a town, Streamflow Limited is a leading Kenyan civil engineering firm. We set ourselves apart through a rigorous dedication to quality assurance and client satisfaction.
                </p>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Under the leadership of our Managing Director, <strong>Eng. Ephantus Mwaura</strong>, we navigate complex projects—from road works to residential superstructures—ensuring that timelines are met and standards are exceeded.
                </p>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="border-l-4 border-orange-500 pl-4 hover:bg-orange-50 transition-colors p-2 rounded-r-lg">
                    <span className="block text-3xl font-bold text-gray-900">100%</span>
                    <span className="text-sm text-gray-500">Regulatory Compliance</span>
                  </div>
                  <div className="border-l-4 border-orange-500 pl-4 hover:bg-orange-50 transition-colors p-2 rounded-r-lg">
                    <span className="block text-3xl font-bold text-gray-900">HQ</span>
                    <span className="text-sm text-gray-500">Murang'a, Kenya</span>
                  </div>
                </div>
              </div>
            </FadeInSection>
            
            <FadeInSection delay={300}>
              <div className="relative group">
                <div className="absolute inset-0 bg-orange-200 transform translate-x-4 translate-y-4 rounded-lg transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2"></div>
                <img 
                  src="https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?ixlib=rb-1.2.1&auto=format&fit=crop&w=900&q=80" 
                  alt="Engineering Team" 
                  className="relative rounded-lg shadow-xl w-full h-full object-cover z-10"
                />
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Our Core Services</h2>
              <p className="mt-4 text-xl text-gray-600">Comprehensive civil engineering solutions tailored to the Kenyan landscape.</p>
            </div>
          </FadeInSection>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <FadeInSection delay={100}>
              <div className="bg-white rounded-xl shadow-sm hover:shadow-2xl transition-all duration-300 p-8 border-t-4 border-blue-900 group transform hover:-translate-y-2">
                <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-900 transition-colors duration-300">
                  <Truck className="text-blue-900 group-hover:text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Road Construction</h3>
                <p className="text-gray-600 mb-4">
                  From grading to full tarmacking. We handle earthworks, drainage systems, and pavement construction to connect communities.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-sm text-gray-500"><ChevronRight size={16} className="text-orange-500 mr-2"/> Feeder Roads</li>
                  <li className="flex items-center text-sm text-gray-500"><ChevronRight size={16} className="text-orange-500 mr-2"/> Drainage Works</li>
                </ul>
              </div>
            </FadeInSection>

            {/* Service 2 */}
            <FadeInSection delay={300}>
              <div className="bg-white rounded-xl shadow-sm hover:shadow-2xl transition-all duration-300 p-8 border-t-4 border-orange-500 group transform hover:-translate-y-2">
                <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-orange-500 transition-colors duration-300">
                  <Droplet className="text-orange-600 group-hover:text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Water Works</h3>
                <p className="text-gray-600 mb-4">
                  Engineering sustainable water solutions. We specialize in pipelines, storage tanks, and irrigation infrastructure.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-sm text-gray-500"><ChevronRight size={16} className="text-orange-500 mr-2"/> Water Pans & Dams</li>
                  <li className="flex items-center text-sm text-gray-500"><ChevronRight size={16} className="text-orange-500 mr-2"/> Piping Networks</li>
                </ul>
              </div>
            </FadeInSection>

            {/* Service 3 */}
            <FadeInSection delay={500}>
              <div className="bg-white rounded-xl shadow-sm hover:shadow-2xl transition-all duration-300 p-8 border-t-4 border-blue-900 group transform hover:-translate-y-2">
                <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-900 transition-colors duration-300">
                  <Building2 className="text-blue-900 group-hover:text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Building Construction</h3>
                <p className="text-gray-600 mb-4">
                  Delivering high-quality residential and commercial structures. From foundation to finish, we ensure structural integrity.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-sm text-gray-500"><ChevronRight size={16} className="text-orange-500 mr-2"/> Perimeter Walls</li>
                  <li className="flex items-center text-sm text-gray-500"><ChevronRight size={16} className="text-orange-500 mr-2"/> Bungalows & Maisonettes</li>
                </ul>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-blue-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 gap-16 items-center">
            <FadeInSection>
              <div>
                <h2 className="text-3xl font-bold mb-6">Why Streamflow Limited?</h2>
                <p className="text-blue-200 mb-8 text-lg">
                  We understand that construction is about more than just concrete and steel; it's about trust, timelines, and technical accuracy.
                </p>
                
                <div className="space-y-8">
                  <div className="flex group">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-800 text-white border border-blue-700 group-hover:bg-orange-500 transition-colors duration-300">
                        <Ruler size={24} />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-xl font-medium">Precision & Accuracy</h3>
                      <p className="mt-2 text-blue-200">
                        We strictly adhere to architectural drawings and BoQs. Our team ensures that every grid alignment and structural element is executed to spec.
                      </p>
                    </div>
                  </div>

                  <div className="flex group">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-800 text-white border border-blue-700 group-hover:bg-orange-500 transition-colors duration-300">
                        <HardHat size={24} />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-xl font-medium">Quality Control</h3>
                      <p className="mt-2 text-blue-200">
                        We prioritize the integrity of materials. From cement storage to aggregate selection, we prevent wastage and ensure structural strength.
                      </p>
                    </div>
                  </div>

                  <div className="flex group">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-800 text-white border border-blue-700 group-hover:bg-orange-500 transition-colors duration-300">
                        <CheckCircle size={24} />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-xl font-medium">Transparent Governance</h3>
                      <p className="mt-2 text-blue-200">
                        Our administrative processes are rigorous. We maintain clear records of instructions, approvals, and payment certificates.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeInSection>
            
            <FadeInSection delay={300}>
              <div className="mt-10 lg:mt-0 relative group">
                <div className="absolute inset-0 bg-orange-500 rounded-lg transform rotate-3 scale-95 group-hover:rotate-6 transition-transform duration-500"></div>
                <img 
                  src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                  alt="Construction Site Planning" 
                  className="relative rounded-lg shadow-2xl border-4 border-blue-800 z-10 transform group-hover:-translate-y-2 transition-transform duration-500"
                />
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Featured Projects</h2>
              <p className="mt-4 text-xl text-gray-600">A glimpse into our portfolio of delivered infrastructure.</p>
            </div>
          </FadeInSection>

          <div className="grid md:grid-cols-2 gap-8">
            <FadeInSection delay={100}>
              <div className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer h-72">
                <img 
                  src="https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                  alt="Residential Project" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-white text-2xl font-bold mb-2">Kisaju Residential Development</h3>
                  <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">Bungalow Superstructure & Perimeter Wall</p>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={300}>
              <div className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer h-72">
                <img 
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                  alt="Building Construction" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-white text-2xl font-bold mb-2">Murang'a Infrastructure Upgrade</h3>
                  <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">Commercial Building Construction</p>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <FadeInSection>
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Get In Touch</h2>
                <p className="text-lg text-gray-600 mb-8">
                  Ready to start your next project? Contact Streamflow Limited for professional civil engineering services.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start p-4 rounded-lg hover:bg-white transition-colors duration-300">
                    <MapPin className="text-orange-600 mt-1" size={24} />
                    <div className="ml-4">
                      <h4 className="text-lg font-semibold text-gray-900">Head Office</h4>
                      <p className="text-gray-600">Murang'a Town, Kenya</p>
                    </div>
                  </div>

                  <div className="flex items-start p-4 rounded-lg hover:bg-white transition-colors duration-300">
                    <Mail className="text-orange-600 mt-1" size={24} />
                    <div className="ml-4">
                      <h4 className="text-lg font-semibold text-gray-900">Email Us</h4>
                      <a href="mailto:info@streamflow.co.ke" className="text-blue-700 hover:underline">
                        info@streamflow.co.ke
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start p-4 rounded-lg hover:bg-white transition-colors duration-300">
                    <Phone className="text-orange-600 mt-1" size={24} />
                    <div className="ml-4">
                      <h4 className="text-lg font-semibold text-gray-900">Call Us</h4>
                      <p className="text-gray-600 font-bold text-lg">+254 729 161437</p>
                      <p className="text-sm text-gray-500">(Office Hours: Mon-Sat)</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={300}>
              <div className="bg-white rounded-xl shadow-lg p-8 transform hover:-translate-y-1 transition-transform duration-300">
                <form className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">First Name</label>
                      <input type="text" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 bg-gray-50 p-3 transition-shadow duration-300 focus:shadow-md" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Last Name</label>
                      <input type="text" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 bg-gray-50 p-3 transition-shadow duration-300 focus:shadow-md" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Email Address</label>
                    <input type="email" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 bg-gray-50 p-3 transition-shadow duration-300 focus:shadow-md" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Project Type</label>
                    <select className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 bg-gray-50 p-3 transition-shadow duration-300 focus:shadow-md">
                      <option>Road Construction</option>
                      <option>Water Works</option>
                      <option>Building Construction</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Message</label>
                    <textarea rows={4} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 bg-gray-50 p-3 transition-shadow duration-300 focus:shadow-md"></textarea>
                  </div>
                  <button type="button" className="w-full bg-blue-900 text-white font-bold py-3 px-4 rounded-md hover:bg-blue-800 transition-all duration-300 flex items-center justify-center transform active:scale-95">
                    Send Message <ArrowRight size={18} className="ml-2" />
                  </button>
                </form>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-1">
              <div className="text-white font-bold text-2xl tracking-tighter mb-4 flex items-center gap-3">
                 <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-700 rounded-lg flex items-center justify-center text-white shadow-md">
                  <span className="text-2xl font-black italic">S</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-extrabold tracking-wide leading-none">STREAMFLOW</span>
                  <span className="text-xs font-bold tracking-[0.3em] text-orange-500">LIMITED</span>
                </div>
              </div>
              <p className="text-sm">
                Building Kenya's infrastructure with precision, integrity, and quality since inception.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-orange-500 transition-colors">Road Works</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Water Engineering</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Residential Construction</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Project Management</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-orange-500 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Projects</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
                <li>Health & Safety Policy</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} Streamflow Limited. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/254729161437" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all transform hover:scale-110 flex items-center justify-center group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} className="fill-current" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap ml-0 group-hover:ml-2 text-sm font-bold">
          Chat with us
        </span>
      </a>
    </div>
  );
};

export default App;
