import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring, useMotionTemplate, AnimatePresence } from 'framer-motion';
import {
  Facebook,
  Instagram,
  Twitter,
  MapPin,
  Phone,
  Clock,
  ChevronRight,
  UtensilsCrossed,
  Star,
  Quote,
  Menu as MenuIcon,
  X,
  Sun,
  Moon
} from 'lucide-react';
import Experience3D from './components/Experience3D';

import heroImg from './assets/hero-storefront.png';
import aboutImg from './assets/about.jpeg';
import menu1 from './assets/menu3.jpeg';
import menu2 from './assets/menu2.jpeg';
import gallery1 from './assets/gallery1.jpeg';
import gallery2 from './assets/gallery2.jpeg';
import gallery3 from './assets/gallery3.jpeg';
import menuPaneer from './assets/menu-paneer.png';

import './App.css';

const TiltCard = ({ children, className }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [isHovering, setIsHovering] = useState(false);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const mouseXStr = useTransform(x, [-0.5, 0.5], ["0%", "100%"]);
  const mouseYStr = useTransform(y, [-0.5, 0.5], ["0%", "100%"]);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${mouseXStr} ${mouseYStr}, rgba(255, 255, 255, 0.15) 0%, transparent 60%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovering(false);
  };

  return (
    <motion.div
      className={className}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div style={{ transform: "translateZ(40px)", transformStyle: "preserve-3d", height: "100%", position: "relative" }}>
        {children}
        <motion.div
          className="tilt-glare"
          style={{ background: glareBackground, opacity: isHovering ? 1 : 0 }}
        />
      </div>
    </motion.div>
  );
};

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    const handleMouseOver = (e) => {
      if (e.target.closest('a') || e.target.closest('button') || e.target.closest('.menu-card-modern') || e.target.closest('.gallery-item-wrapper') || e.target.closest('.testimonial-card') || e.target.closest('.form-field')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="custom-cursor"
      animate={{
        x: mousePosition.x - 12,
        y: mousePosition.y - 12,
        scale: isHovering ? 1.8 : 1,
        borderColor: "var(--primary-gold)",
        backgroundColor: isHovering ? "rgba(180, 83, 9, 0.15)" : "transparent",
      }}
      transition={{ type: "spring", stiffness: 600, damping: 30, mass: 0.4 }}
    />
  );
};

const RevealText = ({ children, className, style }) => (
  <motion.div
    className={className}
    style={style}
    initial={{ opacity: 0, rotateX: -90, y: 50, transformPerspective: 1000 }}
    whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 1, type: "spring", bounce: 0.4 }}
  >
    {children}
  </motion.div>
);

const FiligreeDivider = () => (
  <div className="filigree-divider">
    <div className="filigree-line"></div>
    <div className="filigree-icon">
      <Star size={20} fill="var(--primary-gold)" color="var(--primary-gold)" />
    </div>
    <div className="filigree-line"></div>
  </div>
);

function App() {
  const [theme, setTheme] = useState('dark');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: '2 Guests'
  });
  const [isBooking, setIsBooking] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroY = useTransform(scrollY, [0, 500], [0, 100]);
  const heroScale = useTransform(scrollY, [0, 500], [1, 1.05]);

  const menuRef = useRef(null);
  const { scrollYProgress: menuProgress } = useScroll({
    target: menuRef,
    offset: ["start start", "end end"]
  });
  // Mapping horizontal slide translation of menu cards
  const menuX = useTransform(menuProgress, [0, 1], ["0%", "-55%"]);

  // Sync theme with body class list
  useEffect(() => {
    const body = document.body;
    if (theme === 'light') {
      body.classList.add('light-theme');
    } else {
      body.classList.remove('light-theme');
    }
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    const handleResize = () => setIsMobile(window.innerWidth <= 768);

    handleResize(); // Initial check

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBookingData(prev => ({ ...prev, [name]: value }));
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setIsBooking(true);
    // Simulate API call
    setTimeout(() => {
      setIsBooking(false);
      setBookingSuccess(true);
    }, 1800);
  };

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  return (
    <Experience3D theme={theme}>
      <div className="app-container">
        <CustomCursor />
        
        {/* Navbar */}
        <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
          <div className="navbar-inner">
            <div className="logo-wrapper">
              <div className="logo">अयोध्या</div>
              <div className="logo-accent-dot"></div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              {/* Theme Toggle for Mobile next to menu button */}
              <button
                className="theme-toggle-btn-fixed"
                onClick={toggleTheme}
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              <div className="mobile-menu-btn" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
              </div>
            </div>

            <ul className={`nav-links ${isMobileMenuOpen ? 'mobile-active' : ''}`}>
              <li><a href="#home" onClick={() => setIsMobileMenuOpen(false)}>Home</a></li>
              <li><a href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</a></li>
              <li><a href="#menu" onClick={() => setIsMobileMenuOpen(false)}>Menu</a></li>
              <li><a href="#experience" onClick={() => setIsMobileMenuOpen(false)}>Experience</a></li>
              <li><a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)}>Reviews</a></li>
              <li><a href="#reservation" onClick={() => setIsMobileMenuOpen(false)}>Contact</a></li>
              
              {/* Theme Toggle for Desktop at end of menu list */}
              <li className="desktop-theme-toggle">
                <button
                  className="theme-toggle-btn"
                  onClick={toggleTheme}
                  aria-label="Toggle Theme"
                >
                  {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
                </button>
              </li>
            </ul>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="home" className="hero-section">
          <motion.div
            className="hero-background"
            style={{ y: heroY, scale: heroScale, backgroundImage: `url(${heroImg})` }}
          />
          <motion.div
            className="hero-content"
            style={{ opacity: heroOpacity }}
          >
            {/* Kept empty as per user's previous request */}
          </motion.div>
        </section>

        <FiligreeDivider />

        {/* About Section */}
        <section id="about" className="about-section">
          <motion.div
            className="about-text"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <span className="section-tag">Since 1924</span>
            <RevealText className="section-title-wrapper">
              <h2 className="section-title">A Heritage of Flavors</h2>
            </RevealText>
            <p>
              Ayodhyaa is a fine-dining Indian restaurant inspired by the cultural richness
              and spiritual heritage of Ayodhya. Our culinary journey is a tribute to the
              royal traditions of India, where every dish is a masterpiece.
            </p>
            <p>
              From the slow-simmered Awadhi delicacies to the subtle flavors of temple
              traditions, we bring you a dining experience that whispers tales of grandeur
              and devotion.
            </p>
            <a href="#experience" className="btn-outline">
              Our Story <ChevronRight size={16} />
            </a>
          </motion.div>
          
          <motion.div
            className="about-img-container"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <img src={aboutImg} alt="Ayodhyaa Heritage" className="about-image" />
          </motion.div>
        </section>

        <FiligreeDivider />

        {/* Menu Section - Sticky Horizontal Scroll */}
        <section id="menu" ref={menuRef} className="menu-scroll-section">
          <div className="menu-sticky-wrapper">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="menu-header-sticky"
            >
              <span className="section-tag">Exquisite Flavors</span>
              <RevealText className="section-title-wrapper">
                <h2 className="section-title">Royal Delicacies</h2>
              </RevealText>
            </motion.div>

            <div className="menu-container-wrapper">
              <motion.div
                className={`menu-scroll-container ${isMobile ? 'mobile-menu-scroll' : ''}`}
                style={{ x: isMobile ? 0 : menuX }}
              >
                {[
                  { img: menu1, title: 'Subz-e-Awadh Biryani', desc: 'Slow-cooked fragrant basmati rice with seasonal vegetables, hand-ground spices and saffron.' },
                  { img: menu2, title: 'Dal Ayodhyaa', desc: 'Creamy black lentils slow-simmered for 24 hours with local herbs and finished with a charcoal smoke.' },
                  { img: menuPaneer, title: 'Shahi Paneer', desc: 'Artisanal cottage cheese cooked in a rich, velvety tomato and cashew gravy, finished with silver vark.' },
                  { img: menu1, title: 'Zafrani Gucchi Biryani', desc: 'Wild Himalayan morel mushrooms infused with premium long-grain rice and Kashmiri saffron.' },
                  { img: menu2, title: 'Makhani Malai Kofta', desc: 'Delicate paneer and apricot dumplings served in a silken, smooth cardamom-scented tomato sauce.' },
                  { img: menuPaneer, title: 'Tandoori Soya Chaap', desc: 'Premium soya skewers marinated in hung yogurt and yellow chili spices, roasted in our clay tandoor.' }
                ].map((item, index) => (
                  <TiltCard key={index} className="menu-card-modern">
                    <div className="menu-card-img-wrapper">
                      <img src={item.img} alt={item.title} className="menu-card-img" />
                    </div>
                    <div className="menu-card-content">
                      <h3 className="menu-card-title">{item.title}</h3>
                      <p className="menu-card-desc">{item.desc}</p>
                    </div>
                  </TiltCard>
                ))}
              </motion.div>
              
              <div className="scroll-hint">
                <span className="scroll-hint-text">Scroll down to explore royal flavors</span>
                <div className="scroll-hint-icon">
                  <ChevronRight size={16} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <FiligreeDivider />

        {/* Gallery Section */}
        <section id="experience" className="gallery-section">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            style={{ textAlign: 'center', marginBottom: '60px' }}
          >
            <span className="section-tag">Visual Journey</span>
            <RevealText className="section-title-wrapper">
              <h2 className="section-title">The Ayodhyaa Experience</h2>
            </RevealText>
          </motion.div>
          
          <div className="gallery-grid">
            {[gallery1, gallery2, gallery3].map((img, i) => (
              <TiltCard key={i} className="gallery-item-wrapper">
                <div className="gallery-item">
                  <img src={img} alt={`Gallery ${i + 1}`} />
                  <div className="gallery-overlay">
                    <UtensilsCrossed size={28} />
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        <FiligreeDivider />

        {/* Testimonials Section */}
        <section id="testimonials" className="testimonials-section">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            style={{ textAlign: 'center', marginBottom: '60px' }}
          >
            <span className="section-tag">Guest Stories</span>
            <RevealText className="section-title-wrapper">
              <h2 className="section-title">Whose Hearts We Won</h2>
            </RevealText>
          </motion.div>

          <div className="testimonials-grid">
            {[
              { name: "Vikram Malhotra", role: "Food Critic", text: "The Subz-e-Awadh Biryani took me back to the royal kitchens of Lucknow. Truly an authentic vegetarian masterpiece.", rating: 5 },
              { name: "Ananya Sharma", role: "Loyal Patron", text: "Every visit to Ayodhyaa feels like a celebration. The hospitality is as grand as the food.", rating: 5 },
              { name: "David Chen", role: "International Traveler", text: "Hands down the best Indian fine dining I've experienced. The flavors are subtle yet powerful.", rating: 5 }
            ].map((item, index) => (
              <div key={index} className="testimonial-card-wrapper">
                <TiltCard className="testimonial-card">
                  <Quote size={32} className="quote-icon" />
                  <p className="testimonial-text">{item.text}</p>
                  <div className="rating">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} size={14} fill="var(--primary-gold)" color="var(--primary-gold)" />
                    ))}
                  </div>
                  <div className="testimonial-author">
                    <h4>{item.name}</h4>
                    <span>{item.role}</span>
                  </div>
                </TiltCard>
              </div>
            ))}
          </div>
        </section>

        <FiligreeDivider />

        {/* Reservation Section */}
        <section id="reservation" className="reservation-section">
          <div className="reservation-container">
            <AnimatePresence mode="wait">
              {!bookingSuccess ? (
                <motion.div
                  key="booking-form"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="form-header">
                    <span className="section-tag">Reservations</span>
                    <RevealText className="section-title-wrapper">
                      <h2 className="section-title">Book Your Royal Table</h2>
                    </RevealText>
                    <p>Experience hospitality like royalty. Please fill out the form below.</p>
                  </div>

                  <form className="reservation-form" onSubmit={handleBookingSubmit}>
                    <div className="form-group">
                      <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        className="form-field"
                        value={bookingData.name}
                        onChange={handleBookingChange}
                        required
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        className="form-field"
                        value={bookingData.email}
                        onChange={handleBookingChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <input
                        type="date"
                        name="date"
                        className="form-field"
                        value={bookingData.date}
                        onChange={handleBookingChange}
                        required
                      />
                      <input
                        type="time"
                        name="time"
                        className="form-field"
                        value={bookingData.time}
                        onChange={handleBookingChange}
                        required
                      />
                      <select
                        name="guests"
                        className="form-field"
                        value={bookingData.guests}
                        onChange={handleBookingChange}
                      >
                        <option>1 Guest</option>
                        <option>2 Guests</option>
                        <option>4 Guests</option>
                        <option>6+ Guests</option>
                      </select>
                    </div>
                    
                    <motion.button
                      type="submit"
                      className="btn-primary"
                      style={{ height: '60px', marginTop: '10px', justifyContent: 'center' }}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      disabled={isBooking}
                    >
                      {isBooking ? (
                        <motion.div
                          className="loading-spinner"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                      ) : 'Confirm Royal Reservation'}
                    </motion.button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="booking-success"
                  className="booking-success-container"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, type: "spring" }}
                >
                  <div className="confirmation-card">
                    <div className="conf-icon">
                      <Star size={40} fill="var(--primary-gold)" color="var(--primary-gold)" />
                    </div>
                    <h2>Reservation Confirmed</h2>
                    <p>Namaste, <strong>{bookingData.name}</strong>!</p>
                    <p style={{ opacity: 0.7, margin: '15px 0' }}>
                      Your royal table awaits you on <strong>{bookingData.date}</strong> at <strong>{bookingData.time}</strong>.
                    </p>
                    <div className="booking-details">
                      <div className="detail-item">
                        <MapPin size={16} />
                        <span>Ayodhyaa fine-dining</span>
                      </div>
                      <div className="detail-item">
                        <UtensilsCrossed size={16} />
                        <span>{bookingData.guests}</span>
                      </div>
                    </div>
                    <motion.button
                      className="btn-outline"
                      style={{ marginTop: '20px', width: '100%', justifyContent: 'center' }}
                      onClick={() => setBookingSuccess(false)}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      Book Another Table
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        <FiligreeDivider />

        {/* Footer */}
        <footer className="footer">
          <div className="footer-brand">
            <h2>Ayodhyaa</h2>
            <div className="veg-badge">Pure Veg</div>
            <p>
              Ayodhyaa represents the pinnacle of Indian fine dining,
              marrying centuries-old recipes with modern luxury and
              impeccable hospitality.
            </p>
            <div className="social-icons">
              <a href="#" className="social-icon"><Facebook size={18} /></a>
              <a href="#" className="social-icon"><Instagram size={18} /></a>
              <a href="#" className="social-icon"><Twitter size={18} /></a>
            </div>
          </div>
          
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#experience">Gallery</a></li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h4>Timings</h4>
            <ul>
              <li>Lunch: 12:00 PM - 3:30 PM</li>
              <li>Dinner: 7:00 PM - 11:30 PM</li>
              <li>Open All Days</li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h4>Contact</h4>
            <ul>
              <li><MapPin size={14} style={{ marginRight: '8px', display: 'inline', verticalAlign: 'middle' }} /> 123 Royal Lane, Ayodhya</li>
              <li><Phone size={14} style={{ marginRight: '8px', display: 'inline', verticalAlign: 'middle' }} /> +91 1800-AYODHYA</li>
              <li><Clock size={14} style={{ marginRight: '8px', display: 'inline', verticalAlign: 'middle' }} /> Reserve Ahead</li>
            </ul>
          </div>
        </footer>
      </div>
    </Experience3D>
  );
}

export default App;
