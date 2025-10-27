import React, { useState, useEffect } from 'react';
// Import the compiled stylesheet instead of injecting a JS template string
import './style.css';
import {
  HeartPulse,
  MonitorSmartphone,
  HelpingHand,
  BookOpen,
  ArrowLeft, // For the 'back' arrow on the auth page
  CheckCircle, // For the success message
} from 'lucide-react';

// --- Custom Logo Icon (New design) ---
function LogoIcon(props) {
 // App.jsx (inside the LogoIcon function)

return (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 215 149" 
    preserveAspectRatio="xMidYMid meet"
  >
    <g 
      transform="translate(0.000000,149.000000) scale(0.100000,-0.100000)"
      fill="white" // <-- ENSURE THIS IS "currentColor"
      stroke="none"
    >
      {/* Your path data goes here */}
      <path d="M0 745 l0 -745 1075 0 1075 0 0 745 0 745 -1075 0 -1075 0 0 -745z m935 500 c0 -55 -2 -60 -22 -63 l-23 -3 0 -270 c0 -232 -2 -269 -15 -269 -13 0 -15 37 -15 269 l0 270 -22 3 c-20 3 -23 10 -26 52 -5 73 -1 77 65 74 l58 -3 0 -60z m250 25 c0 -34 -1 -35 -42 -38 -43 -3 -43 -3 -43 31 0 43 6 49 50 45 33 -3 35 -5 35 -38z m-125 -119 c0 -25 -5 -41 -15 -45 -9 -3 -15 -18 -15 -35 0 -23 -8 -34 -36 -50 -19 -12 -39 -21 -45 -21 -20 0 -8 30 21 50 28 20 42 60 20 60 -5 0 -10 13 -10 30 0 31 20 49 58 50 19 0 22 -5 22 -39z m-306 -17 c22 -8 23 -94 1 -94 -11 0 -15 -13 -15 -54 0 -47 4 -59 30 -84 30 -30 30 -32 30 -137 0 -96 -2 -106 -17 -103 -16 3 -18 17 -21 104 -3 97 -4 102 -32 129 -26 25 -30 36 -30 82 0 38 -4 55 -15 59 -19 8 -21 90 -2 97 18 8 53 8 71 1z m516 -119 l5 -80 75 -5 75 -5 0 -80 0 -80 -77 -3 -77 -3 -3 -77 -3 -77 -80 0 -80 0 -3 77 -3 77 -82 3 -82 3 0 80 0 80 83 3 82 3 0 78 c0 43 3 81 7 85 4 4 41 5 83 4 l75 -3 5 -80z m431 -331 c12 -15 11 -18 -6 -28 -11 -6 -63 -55 -115 -108 -86 -87 -139 -123 -156 -105 -7 7 165 207 203 237 31 24 56 26 74 4z m-151 -26 c0 -22 -131 -168 -155 -174 -13 -3 -32 -4 -44 -2 -17 2 -2 20 79 96 98 90 120 105 120 80z m218 -30 c7 -7 12 -18 12 -26 0 -28 -209 -289 -275 -344 -36 -30 -147 -87 -250 -128 -99 -39 -148 -39 -321 5 -143 36 -239 44 -277 23 -12 -6 -38 -24 -59 -41 l-36 -29 -31 23 c-45 33 -161 185 -161 211 0 20 193 173 260 206 69 35 80 37 165 37 83 -1 98 -4 185 -41 52 -23 104 -44 115 -48 11 -4 76 -11 144 -15 117 -7 125 -9 147 -34 43 -50 6 -94 -88 -104 -29 -2 -103 2 -165 10 -112 15 -173 11 -180 -10 -3 -7 4 -9 16 -6 11 3 77 -3 147 -12 132 -18 211 -15 272 10 17 8 32 19 32 24 0 12 258 273 286 289 25 15 47 15 62 0z"/>
    </g>
  </svg>
);
}

// Data for Detailed Features
const featuresData = [
  {
    title: 'Smart Recovery Plans',
    icon: <HeartPulse size={40} />,
    focus: 'Daily structured recovery schedule.',
    basicPlanItems: [
      'Personalized recovery plan (based on surgery type).',
      'Daily medicine reminders.',
      'Basic exercise & diet plan.',
      'Progress tracker (checkmarks, % completion).',
    ],
  },
  {
    title: 'Digital Monitoring',
    icon: <MonitorSmartphone size={40} />,
    focus: 'Tracking & Alerts',
    basicPlanItems: [
      'Daily symptom check-in (pain, fever, mood).',
      'Manual vitals entry (BP, temp, sugar).',
    ],
  },
  {
    title: 'Connected Care',
    icon: <HelpingHand size={40} />,
    focus: 'Direct communication with medical professionals.',
    basicPlanItems: [
      'In-web chat with support staff/nurses.',
      'Appointment booking with doctors.',
    ],
  },
  {
    title: 'Guidance',
    icon: <BookOpen size={40} />,
    focus: 'Knowledge & Self-help.',
    basicPlanItems: [
      'Access to recovery guides (PDFs, articles).',
      'Simple exercise & rehab videos.',
    ],
  },
];

// --- Reusable Helper components --- (Moved up)
function NavLink({ text, isActive, onClick }) {
  return (
    <a
      href="#"
      onClick={(e) => { e.preventDefault(); onClick(); }}
      className={`navbar-link glossy-nav-link ${isActive ? 'active' : ''}`}
    >
      {text}
    </a>
  );
}

function FeatureCard({ icon, title }) {
  return (
    <div className="feature-card">
      <div className="feature-icon-wrapper">
        {React.cloneElement(icon, { style: { color: 'var(--color-accent)' } })}
      </div>
      <h3 className="feature-card-title">{title}</h3>
      <a href="#" className="feature-card-link glossy-button-secondary">
        KNOW MORE
      </a>
    </div>
  );
}


// --- Navigation Components --- (Moved up)
function Navbar({ page, setPage, activeLink, setActiveLink }) { // Added props

  return (
    <nav className="navbar">
      {/* Logo */}
      <div 
        className="navbar-logo"
        onClick={() => {
          setPage('home');
          setActiveLink('HOME');
        }}
      >
        {/* Using the new LogoIcon SVG component */}
        <LogoIcon className="navbar-logo-svg" color="var(--color-accent)" />
        <span className="navbar-logo-text">CuraAID</span>
      </div>

      {/* Desktop Nav Links */}
      <div className="navbar-links-container">
        <NavLink
          text="HOME"
          isActive={activeLink === 'HOME'}
          onClick={() => {
            setPage('home');
            setActiveLink('HOME');
          }}
        />
        <NavLink
          text="FEATURES"
          isActive={activeLink === 'FEATURES'}
          onClick={() => {
            setPage('features'); // Go to features page
            setActiveLink('FEATURES');
          }}
        />
        <NavLink
          text="APPOINTMENT"
          isActive={activeLink === 'APPOINTMENT'}
          onClick={() => {
            setPage('appointment'); // Go to appointment page
            setActiveLink('APPOINTMENT');
          }}
        />
        <NavLink
          text="SUPPORT"
          isActive={activeLink === 'SUPPORT'}
          onClick={() => {
            setActiveLink('SUPPORT');
            // Add navigation logic for support if needed (e.g., setPage('support'))
          }}
        />
      </div>

      {/* Auth Button */}
      <div className="navbar-auth-button-container">
        <button
          onClick={() => setPage('login')} // Go to login page
          className="navbar-auth-button glossy-button" // Apply base glossy effect
        >
          JOIN US
        </button>
      </div>
    </nav>
  );
}


// --- Homepage components --- (Moved up)
function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>
      <div className="container hero-content-container">
        <div className="hero-content">
          <h2 className="hero-subtitle">CURA AID</h2>
          <h1 className="hero-title">Recover Smarter with Effective Care Plans</h1>
          <p className="hero-description">Personalized recovery, guided support and real-time monitoring.</p>
          <button className="hero-cta-button glossy-button-primary">
            START YOUR RECOVERY
          </button>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="container features-section">
      <div className="simple-features-grid">
        <FeatureCard
          icon={<HeartPulse size={40} />}
          title="Smart Recovery Plans"
        />
        <FeatureCard
          icon={<MonitorSmartphone size={40} />}
          title="Digital Monitoring"
        />
        <FeatureCard
          icon={<HelpingHand size={40} />}
          title="Connected Care"
        />
        <FeatureCard
          icon={<BookOpen size={40} />}
          title="Guidance"
        />
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="container about-section">
      <div className="about-card">
        <div className="about-title-tab">
          <h2>About-Us</h2>
        </div>
        <div className="about-content">
          <p>
            <strong>CURA AID</strong>, we believe recovery should be simple, guided, and stress-free. Our platform is designed to support patients after surgery, illness, or injury with personalized recovery plans and easy-to-use digital tools.
          </p>
          <p>
            With <strong>CURA AID</strong>, you don't have to feel lost in your recovery journey. From daily schedules and medicine reminders to progress tracking and family support, everything you need is just a tap away.
          </p>
          <p>
            We combine smart recovery planning, digital monitoring, connected care, and expert guidance to make sure you heal faster, safer, and with confidence—whether at home or on the go.
          </p>
          <p>
            <strong>Our mission</strong> is simple: to bring hospital-level care and structured recovery into the comfort of your home.
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <p>© {new Date().getFullYear()} CuraAID. All rights reserved.</p>
      </div>
    </footer>
  );
}

// --- DetailFeatureCard component --- (Moved up)
function DetailFeatureCard({ icon, title, focus, basicPlanItems }) {
  return (
    <div className="detail-feature-card">
      <div className="detail-feature-card-header">
        <div className="detail-feature-icon-wrapper">
          {React.cloneElement(icon, { style: { color: 'var(--color-accent)' } })}
        </div>
        <h2 className="detail-feature-card-title">{title}</h2>
      </div>
      
      <div className="detail-feature-card-section">
        <span className="detail-feature-card-label">Focus :</span>
        <p className="detail-feature-card-text">{focus}</p>
      </div>

      <div className="detail-feature-card-section">
        <span className="detail-feature-card-label">Basic Plan :</span>
        <ul className="detail-feature-card-list">
          {basicPlanItems.map((item, index) => (
            <li key={index} className="detail-feature-card-list-item">
              <span className="detail-feature-bullet">-</span>
              <span className="detail-feature-card-text">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="premium-button-container">
        <button className="premium-button glossy-button-premium">
          Premium Plan
        </button>
      </div>
    </div>
  );
}


// --- Page Components --- (Moved up)
function HomePage() {
  return (
    <div className="homepage">
      <HeroSection />
      <FeaturesSection /> {/* Renders simple cards */}
      <AboutSection />
      <Footer />
    </div>
  );
}

function FeaturesPage() {
  return (
    <div className="container features-page">
      <div className="features-grid">
        {featuresData.map((feature) => (
          <DetailFeatureCard
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            focus={feature.focus}
            basicPlanItems={feature.basicPlanItems}
          />
        ))}
      </div>
    </div>
  );
}

// --- Helper components for Appointment Form --- (Moved up)
function AppointmentInput({ label, name, type = 'text', value, onChange }) {
  return (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={type !== 'date' && name !== 'allergies'} // Optional validation
        className="form-input"
      />
    </div>
  );
}

function AppointmentSelect({ label, name, value, onChange, options }) {
  return (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <div className="select-wrapper"> {/* Wrapper for custom arrow */}
        <select
          name={name}
          value={value}
          onChange={onChange}
          required 
          className="form-select"
        >
          {options.map(option => <option key={option} value={option || ''}>{option || `Select ${label.replace(':', '')}`}</option>)}
        </select>
      </div>
    </div>
  );
}

function AppointmentTextarea({ label, name, value, onChange }) {
  return (
    <div className="form-group textarea-group">
      <label className="form-label">{label}</label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        rows="4"
        className="form-textarea"
      />
    </div>
  );
}

function AppointmentPage() {
  const [formData, setFormData] = useState({
    surgeryType: '',
    surgeryDate: '',
    dischargeDate: '',
    conditions: '',
    allergies: '',
    phone: '', // Added phone field
  });
  const [isSubmitted, setIsSubmitted] = useState(false); // State for confirmation message

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

 const handleSubmit = async (e) => { // 1. Make the function async
    e.preventDefault(); 
    
    // 2. This is the URL that will be proxied to Spring Boot
    const BACKEND_URL = '/api/appointments'; 

    try {
      // 3. Send the formData to the backend
      const response = await fetch(BACKEND_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData), // 4. Convert your form data to JSON
      });

      if (!response.ok) {
        // This will catch errors from the backend (like 500 or 404)
        throw new Error(`Network response was not ok: ${response.statusText}`);
      }

      // 5. If successful, get the response and continue
      const result = await response.json(); 
      
      console.log("Form Submitted Successfully:", result); 
      setIsSubmitted(true); // This shows the "Thank you" message
      setFormData({ surgeryType: '', surgeryDate: '', dischargeDate: '', conditions: '', allergies: '', phone: '' }); 

    } catch (error) {
      // 6. This will catch network errors (like the server being down)
      console.error('Error submitting form:', error);
      alert('Error submitting form. Please try again later.'); // Show an error to the user
    }
  };


  return (
    <div className="container appointment-page">
      <h1 className="page-title">MEDICAL DETAILS</h1>
      
      {isSubmitted ? (
        <div className="submission-confirmation">
          <CheckCircle size={60} className="confirmation-icon" />
          <p className="confirmation-title">
            Thank you for submitting your details.
          </p>
          <p className="confirmation-subtitle">
            We will contact you shortly.
          </p>
          <button 
             onClick={() => setIsSubmitted(false)} // Button to go back to the form
             className="submit-another-button glossy-button-secondary"
          >
            Submit Another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="appointment-form">
          <AppointmentSelect 
            label="Surgery Type :" 
            name="surgeryType" 
            value={formData.surgeryType} 
            onChange={handleInputChange} 
            options={['', 'Cardiac', 'Orthopedic', 'General', 'Neurological', 'Other']} 
          />
          <AppointmentInput 
            label="Surgery Date :" 
            name="surgeryDate" 
            type="date" 
            value={formData.surgeryDate} 
            onChange={handleInputChange} 
          />
          <AppointmentInput 
            label="Discharge Date :" 
            name="dischargeDate" 
            type="date" 
            value={formData.dischargeDate} 
            onChange={handleInputChange} 
          />
          <AppointmentInput 
            label="Existing Conditions :" 
            name="conditions" 
            type="text" 
            value={formData.conditions} 
            onChange={handleInputChange} 
          />
          <AppointmentInput 
            label="Phone Number :" 
            name="phone" 
            type="tel" 
            value={formData.phone} 
            onChange={handleInputChange} 
          />
          <AppointmentTextarea 
            label="Allergies (if any) :" 
            name="allergies" 
            value={formData.allergies} 
            onChange={handleInputChange} 
          />
          
          <div className="submit-button-container">
            <button
              type="submit" 
              className="appointment-submit-button glossy-button-primary"
            >
              SUBMIT
            </button>
          </div>
        </form>
      )}
    </div>
  );
}


// --- AuthPage components --- (Moved up)
function AuthInput({ placeholder, type = 'text' }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="auth-input"
    />
  );
}

function LoginPage() {
  return (
    <form className="auth-form">
      <AuthInput placeholder="EMAIL" type="email" />
      <AuthInput placeholder="PASSWORD" type="password" />
      <button type="submit" className="auth-submit-button glossy-button-primary">
        LOGIN
      </button>
    </form>
  );
}

function SignUpPage() {
  return (
    <form className="auth-form signup">
      <AuthInput placeholder="Name" type="text" />
      <AuthInput placeholder="Email" type="email" />
      <AuthInput placeholder="Age" type="number" />
      <AuthInput placeholder="Gender" type="text" />
      <AuthInput placeholder="Phone No." type="tel" />
      <AuthInput placeholder="Password" type="password" />
      <AuthInput placeholder="Re-enter Password" type="password" />
      <button type="submit" className="auth-submit-button glossy-button-primary">
        SIGN UP
      </button>
    </form>
  );
}


function AuthToggle({ text, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`auth-toggle ${isActive ? 'active' : ''}`}
    >
      {text}
      {isActive && <div className="auth-toggle-underline" />}
    </button>
  );
}


function AuthPage({ setPage, initialPage }) {
  const [authMode, setAuthMode] = useState(initialPage); // 'login' or 'signup'

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <AuthToggle
            text="LOG IN"
            isActive={authMode === 'login'}
            onClick={() => setAuthMode('login')}
          />
          <button 
            onClick={() => setPage('home')}
            className="auth-home-button"
          >
            <ArrowLeft size={16} />
            Home
          </button>
          <AuthToggle
            text="SIGN UP"
            isActive={authMode === 'signup'}
            onClick={() => setAuthMode('signup')}
          />
        </div>

        <div className="auth-logo-container">
           {/* Using the new LogoIcon SVG component */}
          <LogoIcon className="auth-logo-svg" color="var(--color-accent)" />
          <span className="auth-logo-text">CuraAID</span>
        </div>

        <div>
          {authMode === 'login' ? <LoginPage /> : <SignUpPage />}
        </div>
      </div>
    </div>
  );
}

// --- Main App Component --- (Moved down)
function App() { 
  const [page, setPage] = useState('home'); 
  const [activeLink, setActiveLink] = useState('HOME'); 

  // Determine background color based on page
  const appBgStyle = {
    backgroundColor: (page === 'home' || page === 'features' || page === 'appointment') 
      ? 'var(--color-primary)' 
      : 'var(--color-auth-background)',
    color: 'var(--color-text-light)', // Keep global text color consistent
    minHeight: '100vh', // Ensure container takes full height
    width: '100%'
  };


  return (
    <div className="app-container" style={appBgStyle}>
  {/* Styles are loaded from the external stylesheet imported at the top */}
      
      {(page === 'home' || page === 'features' || page === 'appointment') && (
        <Navbar 
          page={page} 
          setPage={setPage} 
          activeLink={activeLink} 
          setActiveLink={setActiveLink} 
        />
      )}

      {/* Conditional padding based on whether navbar is shown */}
      <main className={(page === 'home' || page === 'features' || page === 'appointment') ? "main-content" : ""}>
        {page === 'home' && <HomePage />}
        {page === 'features' && <FeaturesPage />}
        {page === 'appointment' && <AppointmentPage />} 
        {(page === 'login' || page === 'signup') && (
          <AuthPage setPage={setPage} initialPage={page} />
        )}
      </main>
    </div>
  );
}

export default App; 


