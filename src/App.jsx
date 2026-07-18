import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Battery as BatteryIcon, 
  Laptop, 
  CheckCircle, 
  Phone, 
  MapPin, 
  Mail, 
  Clock, 
  Menu, 
  X, 
  ShoppingBag, 
  Plus, 
  Minus, 
  Trash2, 
  MessageSquare, 
  Star, 
  ArrowRight,
  Filter,
  Search,
  Check,
  Info,
  ChevronRight,
  ChevronLeft,
  Tv
} from 'lucide-react';

// Product Catalog (Amazon E-commerce Style)
const PRODUCT_CATALOG = [
  // Batteries
  {
    id: 'amaron-150-tt',
    name: 'Amaron Current AR150TT Inverter Battery',
    brand: 'amaron',
    type: 'battery',
    capacity: '150 AH',
    warranty: '48 Months Warranty',
    price: 14500,
    mrp: 18500,
    discount: 21,
    rating: 4.8,
    reviewsCount: 242,
    freeDelivery: true,
    image: '/amaron-prod.png',
    description: 'High-durability tall tubular battery, optimized for frequent and long power cuts. Ultra-low maintenance and long service life.',
    inStock: true
  },
  {
    id: 'amaron-200-tt',
    name: 'Amaron Current AR200TT Inverter Battery',
    brand: 'amaron',
    type: 'battery',
    capacity: '200 AH',
    warranty: '54 Months Warranty',
    price: 17200,
    mrp: 21500,
    discount: 20,
    rating: 4.9,
    reviewsCount: 168,
    freeDelivery: true,
    image: '/amaron-prod.png',
    description: 'Extra capacity battery perfect for larger houses or small businesses with heavy load backup requirements.',
    inStock: true
  },
  {
    id: 'exide-150-it',
    name: 'Exide Inva Tubular IT500 Tall Tubular',
    brand: 'exide',
    type: 'battery',
    capacity: '150 AH',
    warranty: '60 Months Warranty',
    price: 15900,
    mrp: 19999,
    discount: 20,
    rating: 4.7,
    reviewsCount: 312,
    freeDelivery: true,
    image: '/exide-prod.png',
    description: 'Premium tall tubular battery from Exide. Thick plates ensure outstanding backup capability and 5 years of hassle-free coverage.',
    inStock: true
  },
  {
    id: 'luminous-150-rc',
    name: 'Luminous Red Charge RC 18000ST',
    brand: 'luminous',
    type: 'battery',
    capacity: '150 AH',
    warranty: '36 Months Warranty',
    price: 13500,
    mrp: 16900,
    discount: 20,
    rating: 4.6,
    reviewsCount: 184,
    freeDelivery: true,
    image: '/luminous-prod.png',
    description: 'Short tubular inverter battery suitable for standard households. Efficient power recovery and robust warranty support.',
    inStock: true
  },
  {
    id: 'luminous-200-rc',
    name: 'Luminous Red Charge RC 25000TT',
    brand: 'luminous',
    type: 'battery',
    capacity: '200 AH',
    warranty: '36 Months Warranty',
    price: 16500,
    mrp: 20800,
    discount: 20,
    rating: 4.7,
    reviewsCount: 129,
    freeDelivery: true,
    image: '/luminous-prod.png',
    description: 'Tall tubular power battery engineered for high-performance backups. Tolerates overcharges and deep discharges exceptionally well.',
    inStock: true
  },
  
  // CCTV Camera Packages
  {
    id: 'cpplus-4-cctv',
    name: 'CP PLUS 4-Camera HD Security System Package',
    brand: 'hikvision', // group with CCTV/Surveillance
    type: 'cctv',
    capacity: '4 Cameras (2MP)',
    warranty: '2 Years Brand Warranty',
    price: 13500,
    mrp: 17500,
    discount: 22,
    rating: 4.8,
    reviewsCount: 194,
    freeDelivery: true,
    image: '/cctv-prod.png',
    description: 'Complete security set: 4 HD dome/bullet cameras, 4-Channel DVR server, 1TB surveillance hard drive, power supply and complete wiring.',
    inStock: true
  },
  {
    id: 'hikvision-8-ip-cctv',
    name: 'Hikvision 8-Camera HD IP Security Package',
    brand: 'hikvision',
    type: 'cctv',
    capacity: '8 Cameras (4MP)',
    warranty: '2 Years Brand Warranty',
    price: 28500,
    mrp: 36000,
    discount: 20,
    rating: 4.9,
    reviewsCount: 86,
    freeDelivery: true,
    image: '/cctv-prod.png',
    description: 'Premium ultra-HD dome/bullet network IP cameras, 8-Channel NVR recorder, 2TB hard disk, POE network switch and professional structured cabling.',
    inStock: true
  },
  {
    id: 'dahua-wifi-dome',
    name: 'Dahua Smart Pan-Tilt WiFi Security Camera',
    brand: 'hikvision',
    type: 'cctv',
    capacity: '1 Smart Camera',
    warranty: '1 Year Warranty',
    price: 2800,
    mrp: 3999,
    discount: 30,
    rating: 4.5,
    reviewsCount: 422,
    freeDelivery: true,
    image: '/cctv-prod.png',
    description: '360-degree viewing home security camera, smart motion tracking, infrared night vision, and direct remote live streaming on smartphones.',
    inStock: true
  },

  // Inverters
  {
    id: 'luminous-zelio-1100',
    name: 'Luminous Zelio+ 1100 Sine Wave Inverter',
    brand: 'luminous',
    type: 'inverter',
    capacity: '900 VA',
    warranty: '24 Months Warranty',
    price: 6500,
    mrp: 8200,
    discount: 20,
    rating: 4.8,
    reviewsCount: 206,
    freeDelivery: true,
    image: '/luminous-inverter.png',
    description: 'Smart home UPS with an intuitive LCD screen indicating power backup times, battery charging state, and fault alarms.',
    inStock: true
  },
  {
    id: 'luminous-eco-650',
    name: 'Luminous Eco Watt+ 650 Rapid Charge',
    brand: 'luminous',
    type: 'inverter',
    capacity: '600 VA',
    warranty: '24 Months Warranty',
    price: 4800,
    mrp: 5999,
    discount: 20,
    rating: 4.6,
    reviewsCount: 94,
    freeDelivery: true,
    image: '/luminous-inverter.png',
    description: 'Square wave inverter equipped with advanced micro-controller logic. Supports rapid battery charging even at low input voltage.',
    inStock: true
  }
];

// Carousel Slides
const CAROUSEL_SLIDES = [
  {
    title: "High-Definition CCTV Surveillance Systems",
    subtitle: "Complete Security Systems",
    description: "Secure your home and commercial spaces with high-definition dome/bullet IP cameras, NVR/DVR configurations, and remote smartphone live monitoring.",
    image: "/cctv-prod.png",
    actionText: "Request CCTV Quote",
    targetTab: "contact",
    formType: "cctv_install"
  },
  {
    title: "Authorized Dealer of Premium Inverter Batteries",
    subtitle: "Power Backups & Inverters",
    description: "Get same-day home delivery and installation of authentic Amaron, Exide, and Luminous tall tubular batteries with maximum warranty support.",
    image: "/battery-prod.png",
    actionText: "Shop Batteries Now",
    targetTab: "shop",
    formType: null
  },
  {
    title: "Expert Laptop Diagnostics & Motherboard Repairs",
    subtitle: "Hardware & Tech Support",
    description: "Vetted tech crew for computer repair, RAM/SSD speed enhancements, keyboard replacements, and expert chip-level troubleshooting.",
    image: "/logo.png",
    actionText: "Book Diagnostic Services",
    targetTab: "home",
    formType: "laptop_hardware"
  }
];

function App() {
  const [currentTab, setCurrentTab] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [shopFilter, setShopFilter] = useState('all');
  const [shopSearch, setShopSearch] = useState('');
  const [cartAnimation, setCartAnimation] = useState(false);

  // Hero Carousel State
  const [activeSlide, setActiveSlide] = useState(0);

  // Lead Gen Forms State
  const [quoteForm, setQuoteForm] = useState({
    name: '',
    phone: '',
    serviceType: 'cctv_install',
    details: '',
  });

  const [checkoutForm, setCheckoutForm] = useState({
    name: '',
    phone: '',
    delivery: 'delivery_install',
    address: '',
  });

  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  // Sync tab updates to page top
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentTab]);

  // Hero Carousel Auto-Play Timer (automatic sliding that resets on manual interaction)
  useEffect(() => {
    if (currentTab !== 'home') return;
    const timer = setTimeout(() => {
      setActiveSlide(prev => (prev + 1) % CAROUSEL_SLIDES.length);
    }, 5500);
    return () => clearTimeout(timer);
  }, [activeSlide, currentTab]);

  // Cart operations
  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    
    // Trigger header bag bounce animation
    setCartAnimation(true);
    setTimeout(() => setCartAnimation(false), 500);
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQty) => {
    if (newQty < 1) return;
    setCart(prevCart => prevCart.map(item => 
      item.id === productId ? { ...item, quantity: newQty } : item
    ));
  };

  const getCartCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  // Submission to WhatsApp
  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    
    const serviceNames = {
      cctv_install: 'CCTV Camera Installation Package',
      cctv_repair: 'CCTV Troubleshooting & Repair',
      battery_new: 'Inverter & Battery Consultation',
      battery_service: 'Battery Maintenance / Service',
      laptop_hardware: 'Laptop repair / Motherboard Diagnostic',
      other: 'Other Custom Solution'
    };

    const text = `*Quote Request - Lalitha Enterprises*\n` +
                 `--------------------------------------\n` +
                 `*Customer Name:* ${quoteForm.name}\n` +
                 `*Phone Number:* ${quoteForm.phone}\n` +
                 `*Requested Service:* ${serviceNames[quoteForm.serviceType]}\n` +
                 `*Requirements:* ${quoteForm.details}\n` +
                 `--------------------------------------\n` +
                 `Please contact me with pricing and options.`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/919849130968?text=${encodedText}`, '_blank');
    
    // Clear form
    setQuoteForm({ name: '', phone: '', serviceType: 'cctv_install', details: '' });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    
    const text = `*Message from Website - Lalitha Enterprises*\n` +
                 `--------------------------------------\n` +
                 `*Name:* ${contactForm.name}\n` +
                 `*Phone:* ${contactForm.phone}\n` +
                 `*Subject:* ${contactForm.subject}\n` +
                 `*Message:* ${contactForm.message}`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/919849130968?text=${encodedText}`, '_blank');
    
    // Clear form
    setContactForm({ name: '', phone: '', subject: 'General Inquiry', message: '' });
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) return;

    const deliveryOptions = {
      delivery_install: 'Home Delivery & Professional Installation',
      pickup: 'Store Pickup / Self Installation'
    };

    let itemsText = '';
    cart.forEach((item, index) => {
      itemsText += `${index + 1}. ${item.name} (${item.brand.toUpperCase()})\n` +
                  `   Qty: ${item.quantity} x ₹${item.price.toLocaleString('en-IN')}\n` +
                  `   Subtotal: ₹${(item.price * item.quantity).toLocaleString('en-IN')}\n\n`;
    });

    const text = `*New Order - Lalitha Enterprises*\n` +
                 `--------------------------------------\n` +
                 `*Customer Details:*\n` +
                 `- Name: ${checkoutForm.name}\n` +
                 `- Phone: ${checkoutForm.phone}\n` +
                 `- Option: ${deliveryOptions[checkoutForm.delivery]}\n` +
                 (checkoutForm.delivery === 'delivery_install' ? `- Address: ${checkoutForm.address}\n` : '') +
                 `--------------------------------------\n` +
                 `*Items Ordered:*\n${itemsText}` +
                 `--------------------------------------\n` +
                 `*Total Invoice Amount:* ₹${getCartTotal().toLocaleString('en-IN')}\n` +
                 `--------------------------------------\n` +
                 `Please confirm my booking and verify stock.`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/919849130968?text=${encodedText}`, '_blank');
    
    // Clear cart and form
    setCart([]);
    setCheckoutForm({ name: '', phone: '', delivery: 'delivery_install', address: '' });
    setCurrentTab('home');
    alert('Thank you! Your order was compiled and forwarded to our WhatsApp. We will contact you to confirm shipping.');
  };

  const handleCarouselAction = (slide) => {
    if (slide.targetTab === 'shop') {
      setCurrentTab('shop');
    } else if (slide.targetTab === 'contact') {
      setCurrentTab('contact');
    } else if (slide.targetTab === 'home' && slide.formType) {
      setQuoteForm(prev => ({
        ...prev,
        serviceType: slide.formType
      }));
      // Scroll to quote form
      const quoteEl = document.getElementById('quick-quote');
      if (quoteEl) quoteEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Filter Shop products
  const filteredProducts = PRODUCT_CATALOG.filter(product => {
    // Brands mapping: CCTV products map under 'hikvision' or we filter by category
    const matchesBrand = shopFilter === 'all' || 
                         (shopFilter === 'amaron' && product.brand === 'amaron') ||
                         (shopFilter === 'exide' && product.brand === 'exide') ||
                         (shopFilter === 'luminous' && product.brand === 'luminous') ||
                         (shopFilter === 'cctv' && product.type === 'cctv');
    const matchesSearch = product.name.toLowerCase().includes(shopSearch.toLowerCase()) ||
                          product.description.toLowerCase().includes(shopSearch.toLowerCase());
    return matchesBrand && matchesSearch;
  });

  // Render Stars Helper
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} size={13} className="star-filled" fill="currentColor" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(
          <div key={i} className="half-star-wrapper" style={{ display: 'inline-flex', position: 'relative' }}>
            <Star size={13} className="star-empty" />
            <div className="half-star-overlay" style={{ position: 'absolute', top: 0, left: 0, width: '50%', overflow: 'hidden', color: '#ffb300' }}>
              <Star size={13} className="star-filled" fill="currentColor" />
            </div>
          </div>
        );
      } else {
        stars.push(<Star key={i} size={13} className="star-empty" />);
      }
    }
    return stars;
  };

  return (
    <div className="app-layout">
      {/* Header */}
      <header className="site-header">
        <div className="container header-content-wrapper">
          <div className="brand-logo-wrapper" onClick={() => setCurrentTab('home')}>
            <img src="/logo.png" alt="Lalitha Enterprises Logo" className="brand-logo" />
            <div className="brand-text">
              <span className="brand-title">LALITHA ENTERPRISES</span>
              <span className="brand-tagline">Security & Inverter Batteries</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="desktop-navbar">
            <button 
              className={`nav-btn ${currentTab === 'home' ? 'active' : ''}`}
              onClick={() => setCurrentTab('home')}
            >
              Home
            </button>
            <button 
              className={`nav-btn ${currentTab === 'shop' ? 'active' : ''}`}
              onClick={() => setCurrentTab('shop')}
            >
              Shop Catalog
            </button>
            <button 
              className={`nav-btn ${currentTab === 'about' ? 'active' : ''}`}
              onClick={() => setCurrentTab('about')}
            >
              About Us
            </button>
            <button 
              className={`nav-btn ${currentTab === 'contact' ? 'active' : ''}`}
              onClick={() => setCurrentTab('contact')}
            >
              Contact
            </button>
          </nav>

          <div className="header-actions">
            <button 
              className={`cart-trigger-btn ${cartAnimation ? 'bounce' : ''} ${currentTab === 'cart' ? 'active' : ''}`}
              onClick={() => setCurrentTab('cart')}
              aria-label="View Shopping Cart"
            >
              <ShoppingBag size={20} />
              {getCartCount() > 0 && (
                <span className="cart-badge-count">{getCartCount()}</span>
              )}
            </button>
            <a href="tel:9849130968" className="header-phone-cta">
              <Phone size={14} />
              <span>9849130968</span>
            </a>
            <button 
              className="mobile-toggle-btn"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Toggle menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div 
        className={`drawer-backdrop ${isMobileMenuOpen ? 'visible' : ''}`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Drawer */}
      <div className={`drawer-panel ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <div className="brand-logo-wrapper">
            <img src="/logo.png" alt="Lalitha Enterprises Logo" className="brand-logo" />
            <div className="brand-text">
              <span className="brand-title" style={{ fontSize: '1.05rem' }}>LALITHA ENTERPRISES</span>
              <span className="brand-tagline">Security & Power</span>
            </div>
          </div>
          <button 
            className="drawer-close-btn"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X size={24} />
          </button>
        </div>

        <nav className="drawer-navigation">
          <button 
            className={`drawer-nav-item ${currentTab === 'home' ? 'active' : ''}`}
            onClick={() => { setCurrentTab('home'); setIsMobileMenuOpen(false); }}
          >
            Home
          </button>
          <button 
            className={`drawer-nav-item ${currentTab === 'shop' ? 'active' : ''}`}
            onClick={() => { setCurrentTab('shop'); setIsMobileMenuOpen(false); }}
          >
            Shop Catalog
          </button>
          <button 
            className={`drawer-nav-item ${currentTab === 'about' ? 'active' : ''}`}
            onClick={() => { setCurrentTab('about'); setIsMobileMenuOpen(false); }}
          >
            About Us
          </button>
          <button 
            className={`drawer-nav-item ${currentTab === 'contact' ? 'active' : ''}`}
            onClick={() => { setCurrentTab('contact'); setIsMobileMenuOpen(false); }}
          >
            Contact & Location
          </button>
          <button 
            className={`drawer-nav-item drawer-cart-link ${currentTab === 'cart' ? 'active' : ''}`}
            onClick={() => { setCurrentTab('cart'); setIsMobileMenuOpen(false); }}
          >
            <ShoppingBag size={20} />
            <span>Shopping Cart ({getCartCount()})</span>
          </button>
        </nav>

        <div className="drawer-footer-info">
          <div className="drawer-info-line">
            <Phone size={16} />
            <a href="tel:9849130968">9849130968</a>
          </div>
          <div className="drawer-info-line">
            <MapPin size={16} />
            <span>Visakhapatnam, AP</span>
          </div>
        </div>
      </div>

      {/* Main View Manager */}
      <main className="main-content">
        
        {/* VIEW: HOME */}
        {currentTab === 'home' && (
          <div className="tab-view-home">
            
            {/* Interactive Hero Carousel Section */}
            <section className="home-hero-slider">
              <div className="slider-container">
                {CAROUSEL_SLIDES.map((slide, idx) => (
                  <div 
                    key={idx} 
                    className={`slider-slide ${idx === activeSlide ? 'active' : ''}`}
                  >
                    <div className="container slide-layout-grid">
                      <div className="slide-content-block">
                        <span className="slide-meta-badge">{slide.subtitle}</span>
                        <h2>{slide.title}</h2>
                        <p>{slide.description}</p>
                        
                        <div className="slide-action-buttons">
                          <button 
                            onClick={() => handleCarouselAction(slide)} 
                            className="primary-action-btn"
                          >
                            {slide.actionText} <ArrowRight size={18} />
                          </button>
                          <a href="tel:9849130968" className="secondary-action-btn">
                            <Phone size={16} /> Call 9849130968
                          </a>
                        </div>
                      </div>
                      
                      <div className="slide-image-wrapper">
                        <div className="slide-image-frame">
                          <img src={slide.image} alt={slide.title} className="slide-img" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Slider Controls */}
                <button 
                  className="slider-arrow arrow-left" 
                  onClick={() => setActiveSlide(prev => (prev - 1 + CAROUSEL_SLIDES.length) % CAROUSEL_SLIDES.length)}
                  aria-label="Previous Slide"
                >
                  <ChevronLeft size={24} />
                </button>
                <button 
                  className="slider-arrow arrow-right" 
                  onClick={() => setActiveSlide(prev => (prev + 1) % CAROUSEL_SLIDES.length)}
                  aria-label="Next Slide"
                >
                  <ChevronRight size={24} />
                </button>

                {/* Slider Dots */}
                <div className="slider-dots-indicator">
                  {CAROUSEL_SLIDES.map((_, idx) => (
                    <button 
                      key={idx}
                      className={`slider-dot ${idx === activeSlide ? 'active' : ''}`}
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* Core Services Preview */}
            <section className="home-services-section">
              <div className="container">
                <div className="center-heading-wrapper">
                  <span className="category-meta-tag">Expert Capabilities</span>
                  <h2>Professional Services We Offer</h2>
                  <p className="sub-heading-text">
                    From home installations to technical troubleshooting, we provide top-tier support.
                  </p>
                </div>

                <div className="services-three-column-grid">
                  <div className="vertical-service-card">
                    <div className="card-icon-container"><Tv size={28} /></div>
                    <h3>CCTV Camera Installations</h3>
                    <p>Keep your commercial or residential property protected. We configure high-definition IP cameras, DVR/NVR servers, structured ethernet wiring, and local smartphone viewing clients.</p>
                    <button onClick={() => {
                      setQuoteForm(prev => ({ ...prev, serviceType: 'cctv_install' }));
                      const quoteEl = document.getElementById('quick-quote');
                      if (quoteEl) quoteEl.scrollIntoView({ behavior: 'smooth' });
                    }} className="inline-text-btn">
                      Request CCTV Quote <ChevronRight size={16} />
                    </button>
                  </div>

                  <div className="vertical-service-card">
                    <div className="card-icon-container"><BatteryIcon size={28} /></div>
                    <h3>Authorized Inverter Batteries</h3>
                    <p>Dealer of high-performance inverter batteries from Amaron, Exide, and Luminous. We supply tubular batteries, home UPS units, replacements, and routine testing services.</p>
                    <button onClick={() => setCurrentTab('shop')} className="inline-text-btn">
                      Browse Shop Catalog <ChevronRight size={16} />
                    </button>
                  </div>

                  <div className="vertical-service-card">
                    <div className="card-icon-container"><Laptop size={28} /></div>
                    <h3>Laptop Repair & Hardware Diagnostics</h3>
                    <p>Professional desktop/laptop system restoration. We perform motherboard repairs, chip-level troubleshooting, SSD/RAM speed upgrades, keyboard replacements, and OS installation.</p>
                    <button onClick={() => {
                      setQuoteForm(prev => ({ ...prev, serviceType: 'laptop_hardware' }));
                      const quoteEl = document.getElementById('quick-quote');
                      if (quoteEl) quoteEl.scrollIntoView({ behavior: 'smooth' });
                    }} className="inline-text-btn">
                      Book Hardware Repair <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Popular Batteries Grid (Amazon-Style Display) */}
            <section className="home-featured-products bg-light-gray">
              <div className="container">
                <div className="flex-heading-wrapper">
                  <div>
                    <span className="category-meta-tag">Fast Delivery & Installation</span>
                    <h2>Featured Backup Batteries & CCTV Systems</h2>
                  </div>
                  <button onClick={() => setCurrentTab('shop')} className="view-all-shop-link">
                    View Entire Shop Catalog <ArrowRight size={16} />
                  </button>
                </div>

                <div className="product-four-column-grid">
                  {PRODUCT_CATALOG.filter(p => p.id === 'amaron-150-tt' || p.id === 'exide-150-it' || p.id === 'cpplus-4-cctv' || p.id === 'luminous-zelio-1100').map(prod => (
                    <div key={prod.id} className="grid-product-card amazon-card">
                      <div className="product-card-image-box">
                        <img src={prod.image} alt={prod.name} className="product-card-image-img" />
                      </div>
                      
                      <div className="product-card-badge-line">
                        <span className={`brand-meta-badge ${prod.brand}`}>{prod.brand}</span>
                        <span className="spec-badge-ah">{prod.capacity}</span>
                      </div>
                      
                      <h3 className="product-card-title">{prod.name}</h3>
                      
                      {/* Amazon Stars & Count */}
                      <div className="amazon-stars-line">
                        <div className="stars-wrapper">{renderStars(prod.rating)}</div>
                        <span className="rating-value">{prod.rating}</span>
                        <span className="reviews-count-text">({prod.reviewsCount} ratings)</span>
                      </div>

                      <p className="product-card-warranty-text">{prod.warranty}</p>
                      
                      <div className="product-card-footer-price">
                        <div className="amazon-price-layout">
                          <div className="price-top-row">
                            <span className="discount-percentage-badge">-{prod.discount}%</span>
                            <span className="price-tag-value">₹{prod.price.toLocaleString('en-IN')}</span>
                          </div>
                          <div className="price-mrp-row">
                            M.R.P.: <span className="mrp-strikethrough">₹{prod.mrp.toLocaleString('en-IN')}</span>
                          </div>
                        </div>

                        {prod.freeDelivery && (
                          <div className="amazon-delivery-tag">
                            <Check size={12} /> Free Shipping & Setup
                          </div>
                        )}
                        
                        <button 
                          onClick={() => addToCart(prod)}
                          className="add-cart-circle-btn text-center justify-center font-bold"
                          style={{ width: '100%', marginTop: '0.75rem' }}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Core Lead Generation Form */}
            <section id="quick-quote" className="home-quote-form-section">
              <div className="container form-layout-grid-split">
                <div className="form-info-column">
                  <span className="category-meta-tag">Instant Quote</span>
                  <h2>Request a Free Consultation & Custom Pricing</h2>
                  <p>
                    Planning a multi-camera security layout or selecting a backup power system? Fill out our quote request form. Your details will be formatted and shared with us instantly via WhatsApp, and our technical supervisor will respond to coordinate.
                  </p>
                  
                  <div className="support-features-vertical">
                    <div className="support-feature-box">
                      <div className="support-icon-box"><Shield size={20} /></div>
                      <div>
                        <h4>Vetted Technicians</h4>
                        <p>All CCTV camera wire laying, installation, and routing is done by skilled technical crew.</p>
                      </div>
                    </div>
                    
                    <div className="support-feature-box">
                      <div className="support-icon-box"><Clock size={20} /></div>
                      <div>
                        <h4>Fast Response Turnaround</h4>
                        <p>We typically follow up within 30-60 minutes on all WhatsApp submissions.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-content-card">
                  <h3 className="form-header-title">Get In Touch</h3>
                  <p className="form-header-desc">Submit your details to request custom configurations.</p>
                  
                  <form onSubmit={handleQuoteSubmit} className="quote-form-element">
                    <div className="form-row-grid">
                      <div className="form-input-group">
                        <label htmlFor="quote-name">Your Full Name</label>
                        <input 
                          type="text" 
                          id="quote-name" 
                          placeholder="e.g. Ramesh Kumar"
                          required
                          value={quoteForm.name}
                          onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                        />
                      </div>
                      
                      <div className="form-input-group">
                        <label htmlFor="quote-phone">Mobile Number</label>
                        <input 
                          type="tel" 
                          id="quote-phone" 
                          placeholder="e.g. 9849130968"
                          required
                          value={quoteForm.phone}
                          onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="form-input-group">
                      <label htmlFor="quote-service">Service Category</label>
                      <select 
                        id="quote-service"
                        value={quoteForm.serviceType}
                        onChange={(e) => setQuoteForm({ ...quoteForm, serviceType: e.target.value })}
                      >
                        <option value="cctv_install">CCTV Camera Installation Package</option>
                        <option value="cctv_repair">CCTV Troubleshooting & Repair</option>
                        <option value="battery_new">Inverter & Battery Consultation</option>
                        <option value="battery_service">Battery Maintenance / Service</option>
                        <option value="laptop_hardware">Laptop / Hardware diagnostics</option>
                        <option value="other">Other Technical Query</option>
                      </select>
                    </div>

                    <div className="form-input-group">
                      <label htmlFor="quote-details">Specific Requirements / Address Details</label>
                      <textarea 
                        id="quote-details" 
                        rows="4"
                        placeholder="Tell us what you need. (e.g. Need 4 cameras installed in my retail shop, or Battery backup is discharging quickly inside 30 mins...)"
                        required
                        value={quoteForm.details}
                        onChange={(e) => setQuoteForm({ ...quoteForm, details: e.target.value })}
                      ></textarea>
                    </div>

                    <button type="submit" className="form-submit-action-btn">
                      <MessageSquare size={18} /> Request Quote via WhatsApp
                    </button>
                  </form>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* VIEW: SHOP */}
        {currentTab === 'shop' && (
          <div className="tab-view-shop container section">
            <div className="center-heading-wrapper" style={{ marginBottom: '2.5rem' }}>
              <span className="category-meta-tag">Catalog Store</span>
              <h2>Authorized Battery & Inverter Sales</h2>
              <p className="sub-heading-text">
                Browse high-durability backup power hardware. Add items to your cart and place orders instantly on WhatsApp.
              </p>
            </div>

            {/* Shop Filters and Search Bar */}
            <div className="shop-controls-bar">
              <div className="search-bar-wrapper">
                <Search size={18} className="search-icon-decor" />
                <input 
                  type="text" 
                  placeholder="Search products, brands, key specs..." 
                  value={shopSearch}
                  onChange={(e) => setShopSearch(e.target.value)}
                />
              </div>

              <div className="brand-filters-wrapper">
                <span className="filter-label-icon"><Filter size={16} /> Filters:</span>
                <button 
                  className={`filter-tag-btn ${shopFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setShopFilter('all')}
                >
                  All Products
                </button>
                <button 
                  className={`filter-tag-btn ${shopFilter === 'cctv' ? 'active' : ''}`}
                  onClick={() => setShopFilter('cctv')}
                >
                  CCTV Cameras
                </button>
                <button 
                  className={`filter-tag-btn ${shopFilter === 'amaron' ? 'active' : ''}`}
                  onClick={() => setShopFilter('amaron')}
                >
                  Amaron
                </button>
                <button 
                  className={`filter-tag-btn ${shopFilter === 'exide' ? 'active' : ''}`}
                  onClick={() => setShopFilter('exide')}
                >
                  Exide
                </button>
                <button 
                  className={`filter-tag-btn ${shopFilter === 'luminous' ? 'active' : ''}`}
                  onClick={() => setShopFilter('luminous')}
                >
                  Luminous
                </button>
              </div>
            </div>

            {/* Product Grid (Amazon-Style cards) */}
            {filteredProducts.length > 0 ? (
              <div className="product-four-column-grid" style={{ minHeight: '300px' }}>
                {filteredProducts.map(prod => (
                  <div key={prod.id} className="grid-product-card amazon-card">
                    <div className="product-card-image-box">
                      <img src={prod.image} alt={prod.name} className="product-card-image-img" />
                    </div>

                    <div className="product-card-badge-line">
                      <span className={`brand-meta-badge ${prod.brand}`}>{prod.brand}</span>
                      <span className="spec-badge-ah">{prod.capacity}</span>
                    </div>

                    <h3 className="product-card-title">{prod.name}</h3>

                    {/* Amazon stars */}
                    <div className="amazon-stars-line">
                      <div className="stars-wrapper">{renderStars(prod.rating)}</div>
                      <span className="rating-value">{prod.rating}</span>
                      <span className="reviews-count-text">({prod.reviewsCount} ratings)</span>
                    </div>

                    <p className="product-card-warranty-text">{prod.warranty}</p>
                    <p className="product-card-desc-snippet">{prod.description}</p>
                    
                    <div className="product-card-footer-price" style={{ marginTop: 'auto', paddingTop: '1.25rem' }}>
                      <div className="amazon-price-layout" style={{ width: '100%' }}>
                        <div className="price-top-row">
                          <span className="discount-percentage-badge">-{prod.discount}%</span>
                          <span className="price-tag-value">₹{prod.price.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="price-mrp-row">
                          M.R.P.: <span className="mrp-strikethrough">₹{prod.mrp.toLocaleString('en-IN')}</span>
                        </div>
                      </div>

                      {prod.freeDelivery && (
                        <div className="amazon-delivery-tag" style={{ marginTop: '0.4rem', marginBottom: '0.5rem' }}>
                          <Check size={12} /> Free Shipping & Setup
                        </div>
                      )}

                      <button 
                        onClick={() => addToCart(prod)}
                        className="add-cart-circle-btn text-center justify-center font-bold"
                        style={{ width: '100%', marginTop: '0.5rem' }}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-results-box">
                <Info size={36} />
                <h3>No Products Found</h3>
                <p>We couldn't find any products matching your search term. Try resetting your filters.</p>
                <button onClick={() => { setShopFilter('all'); setShopSearch(''); }} className="secondary-action-btn" style={{ marginTop: '1rem' }}>
                  Reset Filters
                </button>
              </div>
            )}

            {/* Custom Quote Lead Form for Shop */}
            <div className="shop-quote-banner-card">
              <div className="banner-text-side">
                <h3>Need a Custom Backup Package or Security Setup?</h3>
                <p>Let us help you calculate capacity and layout designs. Get custom quote package invoices delivered directly on WhatsApp.</p>
              </div>
              <button 
                onClick={() => {
                  setQuoteForm(prev => ({ ...prev, serviceType: 'battery_new' }));
                  setCurrentTab('home');
                  setTimeout(() => {
                    const quoteEl = document.getElementById('quick-quote');
                    if (quoteEl) quoteEl.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }} 
                className="banner-action-cta"
              >
                Get Custom Quote Packages <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* VIEW: ABOUT US */}
        {currentTab === 'about' && (
          <div className="tab-view-about container section" style={{ maxWidth: '900px' }}>
            <div className="center-heading-wrapper" style={{ marginBottom: '3rem' }}>
              <span className="category-meta-tag">Trust & History</span>
              <h2>About Lalitha Enterprises</h2>
              <p className="sub-heading-text">Reliable electrical, security, and hardware diagnostics support in Visakhapatnam.</p>
            </div>

            <div className="about-detailed-story">
              <p>
                Lalitha Enterprises began with a simple mission: to provide the local community with authentic product sales and reliable technical servicing. In today's digital and electrical ecosystem, power failures can halt work, and security threats can disrupt peace of mind. We stand as a dependable partner to resolve both.
              </p>
              <p>
                Over the years, we have specialized in two core disciplines. First is **Security Surveillance Systems**, delivering precision installation of CCTV setups. Second is **Power Backups**, offering certified retail sales and support of industrial-grade batteries from brands like **Amaron**, **Exide**, and **Luminous**. 
              </p>
              
              <div className="about-values-grid">
                <div className="value-bullet-box">
                  <CheckCircle size={22} className="color-gold" />
                  <div>
                    <h4>100% Genuine Inventory</h4>
                    <p>We source all tubular batteries and components directly from corporate distributors, backed by brand warranties.</p>
                  </div>
                </div>

                <div className="value-bullet-box">
                  <CheckCircle size={22} className="color-gold" />
                  <div>
                    <h4>Skilled Technical Service</h4>
                    <p>Our staff has extensive training in security system diagnostics, camera configuration, and motherboard repairs.</p>
                  </div>
                </div>

                <div className="value-bullet-box">
                  <CheckCircle size={22} className="color-gold" />
                  <div>
                    <h4>Customer First Delivery</h4>
                    <p>We coordinate swift delivery, setup, and routine checkups at highly reasonable service costs.</p>
                  </div>
                </div>
              </div>

              <div className="about-service-scope-box">
                <h3>Our Tech & Diagnostic Services Include:</h3>
                <div className="scope-items-two-col">
                  <ul>
                    <li>Structured camera layout cabling & conduit mapping</li>
                    <li>DVR, NVR hard disk configuration & recovery support</li>
                    <li>Authorized battery replacement & warranty claiming</li>
                    <li>Laptop motherboard repair & chip-level diagnostics</li>
                  </ul>
                  <ul>
                    <li>Inverter load planning & UPS capacity audits</li>
                    <li>Routine battery checking & acid water topping</li>
                    <li>Remote surveillance setup for smartphone streaming</li>
                    <li>OS installations, software updates & SSD upgrades</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: CONTACT */}
        {currentTab === 'contact' && (
          <div className="tab-view-contact container section">
            <div className="center-heading-wrapper" style={{ marginBottom: '3.5rem' }}>
              <span className="category-meta-tag">Reach Us</span>
              <h2>Contact Details & Business Location</h2>
              <p className="sub-heading-text">Visit our sales counter or submit queries directly to our service line.</p>
            </div>

            <div className="contact-two-column-split">
              <div className="contact-details-panel">
                <div className="direct-contact-cards-list">
                  <div className="info-badge-card">
                    <div className="badge-icon-square"><Phone size={20} /></div>
                    <div>
                      <span className="info-card-label">Call Business Line</span>
                      <span className="info-card-val"><a href="tel:9849130968">9849130968</a></span>
                      <span className="info-card-sub">Mon - Sat: 9:00 AM to 8:00 PM</span>
                    </div>
                  </div>

                  <div className="info-badge-card">
                    <div className="badge-icon-square"><MapPin size={20} /></div>
                    <div>
                      <span className="info-card-label">Store Location</span>
                      <span className="info-card-val">Visakhapatnam, Andhra Pradesh</span>
                      <span className="info-card-sub">India (Coordinates inside location map)</span>
                    </div>
                  </div>

                  <div className="info-badge-card">
                    <div className="badge-icon-square"><Mail size={20} /></div>
                    <div>
                      <span className="info-card-label">Email Address</span>
                      <span className="info-card-val"><a href="mailto:info@lalithaenterprises.com">info@lalithaenterprises.com</a></span>
                      <span className="info-card-sub">For business quotes and collaborations</span>
                    </div>
                  </div>
                </div>

                {/* Direct Message Form (WhatsApp Submission) */}
                <div className="contact-form-container-card">
                  <h3>Send a Direct Message</h3>
                  <p>Have a custom query? Fill in this form to chat with our staff.</p>
                  
                  <form onSubmit={handleContactSubmit} className="contact-direct-form">
                    <div className="form-input-group">
                      <label htmlFor="contact-name">Your Name</label>
                      <input 
                        type="text" 
                        id="contact-name" 
                        placeholder="e.g. Srinivasa Rao"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      />
                    </div>

                    <div className="form-input-group">
                      <label htmlFor="contact-phone">Phone Number</label>
                      <input 
                        type="tel" 
                        id="contact-phone" 
                        placeholder="e.g. 9849130968"
                        required
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      />
                    </div>

                    <div className="form-input-group">
                      <label htmlFor="contact-subject">Inquiry Subject</label>
                      <select 
                        id="contact-subject"
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      >
                        <option value="General Inquiry">General Technical Inquiry</option>
                        <option value="Inverter Package Quote">Inverter Package Quote</option>
                        <option value="CCTV Installation Cost">CCTV Installation Cost</option>
                        <option value="Laptop Diagnostic Quote">Laptop Diagnostic Quote</option>
                      </select>
                    </div>

                    <div className="form-input-group">
                      <label htmlFor="contact-msg">Message Details</label>
                      <textarea 
                        id="contact-msg" 
                        rows="3" 
                        placeholder="Type your questions or required battery models..."
                        required
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      ></textarea>
                    </div>

                    <button type="submit" className="form-submit-action-btn">
                      Send to WhatsApp Support
                    </button>
                  </form>
                </div>
              </div>

              {/* Interactive Iframe Map */}
              <div className="contact-map-card-wrapper">
                <div className="map-iframe-holder">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3438.2834740093517!2d83.23548527517379!3d17.771621983182598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTfCsDQ2JzE3LjgiTiA4M8KwMTQnMTcuMCJF!5e1!3m2!1sen!2sin!4v1784352810149!5m2!1sen!2sin" 
                    style={{ border: 0 }} 
                    allowFullScreen="" 
                    loading="lazy" 
                    referrerPolicy="strict-origin-when-cross-origin"
                    title="Lalitha Enterprises Google Map Directions"
                  ></iframe>
                </div>
                <div className="map-address-banner">
                  <h4>Google Maps Location</h4>
                  <p>Our service desk coordinates. Use the map zoom controls to locate our main office street address in Vizag.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: SHOPPING CART */}
        {currentTab === 'cart' && (
          <div className="tab-view-cart container section">
            <div className="center-heading-wrapper" style={{ marginBottom: '3rem' }}>
              <span className="category-meta-tag">Your Selections</span>
              <h2>Shopping Cart & Checkout</h2>
              <p className="sub-heading-text">Review your selected items and configure delivery options.</p>
            </div>

            {cart.length > 0 ? (
              <div className="cart-checkout-layout-grid">
                {/* Cart list panel */}
                <div className="cart-items-table-list">
                  <div className="cart-table-header">
                    <span>Product details</span>
                    <span className="align-center">Quantity</span>
                    <span className="align-right">Unit Price</span>
                    <span className="align-right">Subtotal</span>
                  </div>

                  <div className="cart-items-rows-container">
                    {cart.map(item => (
                      <div key={item.id} className="cart-item-row">
                        <div className="cart-item-meta-col">
                          <span className={`brand-meta-badge ${item.brand}`} style={{ alignSelf: 'flex-start' }}>{item.brand}</span>
                          
                          {/* Cart Product Row Image + Details */}
                          <div className="cart-product-detail-flex">
                            <img src={item.image} alt={item.name} className="cart-item-thumbnail" />
                            <div>
                              <h4 className="cart-item-name">{item.name}</h4>
                              <span className="cart-item-warranty">{item.warranty} | {item.capacity}</span>
                            </div>
                          </div>
                          
                          <button onClick={() => removeFromCart(item.id)} className="remove-item-inline-btn">
                            <Trash2 size={14} /> Remove Item
                          </button>
                        </div>
                        
                        <div className="cart-item-qty-col align-center">
                          <div className="quantity-adjuster-widget">
                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                              <Minus size={14} />
                            </button>
                            <span>{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                              <Plus size={14} />
                            </button>
                          </div>
                        </div>

                        <div className="cart-item-price-col align-right">
                          ₹{item.price.toLocaleString('en-IN')}
                        </div>

                        <div className="cart-item-subtotal-col align-right font-semibold">
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="cart-summary-subtotal-footer">
                    <span className="summary-label">Estimated Invoice Total:</span>
                    <span className="summary-val">₹{getCartTotal().toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Checkout Lead Form */}
                <div className="cart-checkout-form-card">
                  <h3>Submit Order</h3>
                  <p className="form-info-subtitle">We will review stock levels and arrange shipping / dispatch.</p>
                  
                  <form onSubmit={handleCheckoutSubmit} className="checkout-whatsapp-form">
                    <div className="form-input-group">
                      <label htmlFor="chk-name">Your Full Name</label>
                      <input 
                        type="text" 
                        id="chk-name" 
                        placeholder="e.g. Ramesh Kumar"
                        required
                        value={checkoutForm.name}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, name: e.target.value })}
                      />
                    </div>

                    <div className="form-input-group">
                      <label htmlFor="chk-phone">Contact Mobile Number</label>
                      <input 
                        type="tel" 
                        id="chk-phone" 
                        placeholder="e.g. 9849130968"
                        required
                        value={checkoutForm.phone}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })}
                      />
                    </div>

                    <div className="form-input-group">
                      <label htmlFor="chk-delivery">Delivery & Setup Option</label>
                      <select 
                        id="chk-delivery"
                        value={checkoutForm.delivery}
                        onChange={(e) => setCheckoutForm({ ...checkoutForm, delivery: e.target.value })}
                      >
                        <option value="delivery_install">Home Delivery & Installation (Vizag)</option>
                        <option value="pickup">Store Counter Self-Pickup</option>
                      </select>
                    </div>

                    {checkoutForm.delivery === 'delivery_install' && (
                      <div className="form-input-group">
                        <label htmlFor="chk-address">Full Delivery Address</label>
                        <textarea 
                          id="chk-address" 
                          rows="3" 
                          placeholder="Provide landmark, flat number, street and city details..."
                          required
                          value={checkoutForm.address}
                          onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                        ></textarea>
                      </div>
                    )}

                    <div className="checkout-total-billing-card">
                      <div className="billing-row">
                        <span>Invoice Total</span>
                        <span className="font-semibold">₹{getCartTotal().toLocaleString('en-IN')}</span>
                      </div>
                      <div className="billing-row-note">
                        <Info size={12} />
                        <span>Payment will be collected at installation or pickup.</span>
                      </div>
                    </div>

                    <button type="submit" className="form-submit-action-btn text-center" style={{ width: '100%', justifyContent: 'center' }}>
                      <MessageSquare size={18} /> Confirm Order via WhatsApp
                    </button>
                  </form>
                </div>
              </div>
            ) : (
              <div className="empty-cart-view-box">
                <ShoppingBag size={52} />
                <h3>Your Shopping Cart is Empty</h3>
                <p>Explore our shop catalog to choose and add Tubular Batteries, Automotive batteries, or HD CCTV systems.</p>
                <button onClick={() => setCurrentTab('shop')} className="primary-action-btn" style={{ marginTop: '1.5rem' }}>
                  Browse Shop Catalog Now <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-grid-layout">
          <div className="footer-company-desc">
            <div className="brand-logo-wrapper" style={{ cursor: 'default' }}>
              <img src="/logo.png" alt="Lalitha Enterprises Logo" className="brand-logo" />
              <div className="brand-text">
                <span className="brand-title">LALITHA ENTERPRISES</span>
                <span className="brand-tagline">Security & Inverter Batteries</span>
              </div>
            </div>
            <p className="footer-text-para">
              Trusted dealer and installation engineer for high-definition CCTV security camera layouts, inverter backups, and laptop repair diagnostic services in Visakhapatnam.
            </p>
          </div>

          <div className="footer-links-list">
            <h4>Quick Pages</h4>
            <ul>
              <li><button onClick={() => setCurrentTab('home')}>Home View</button></li>
              <li><button onClick={() => setCurrentTab('shop')}>Shop Catalog</button></li>
              <li><button onClick={() => setCurrentTab('about')}>About Us Profile</button></li>
              <li><button onClick={() => setCurrentTab('contact')}>Contact & Map</button></li>
            </ul>
          </div>

          <div className="footer-contacts-info">
            <h4>Store Information</h4>
            <div className="footer-info-bullet">
              <Phone size={14} />
              <span>+91 9849130968</span>
            </div>
            <div className="footer-info-bullet">
              <Mail size={14} />
              <span>info@lalithaenterprises.com</span>
            </div>
            <div className="footer-info-bullet">
              <MapPin size={14} />
              <span>Visakhapatnam, Andhra Pradesh, India</span>
            </div>
          </div>
        </div>

        <div className="footer-copyright-banner">
          <div className="container flex-copyright-bar">
            <p>&copy; {new Date().getFullYear()} Lalitha Enterprises. All Rights Reserved.</p>
            <p className="developed-text">Authorized Partner: <span>Amaron | Exide | Luminous</span></p>
          </div>
        </div>
      </footer>

      {/* Floating Call & WhatsApp Buttons */}
      <div className="floating-widgets-wrap">
        <a 
          href="https://wa.me/919849130968?text=Hello%20Lalitha%20Enterprises%2C%20I%20have%20an%20inquiry%20regarding%20CCTV%20installations%20and%20batteries." 
          target="_blank" 
          rel="noopener noreferrer" 
          className="float-button float-whatsapp"
          aria-label="Chat on WhatsApp"
        >
          <MessageSquare size={24} />
        </a>
        
        <a 
          href="tel:9849130968" 
          className="float-button float-call"
          aria-label="Call Direct"
        >
          <Phone size={24} />
        </a>
      </div>
    </div>
  );
}

export default App;
