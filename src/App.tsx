import { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Subscribed!');
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', margin: 0, padding: 0 }}>
      <div style={{ backgroundColor: '#ffffff', padding: '20px', borderBottom: '1px solid #e0e0e0' }}>
        <h4 style={{ margin: 0, color: '#333', fontSize: '28px' }}>TechCorp Solutions</h4>
        <h1 style={{ margin: '5px 0 0 0', color: '#d3d3d3', fontSize: '14px' }}>Leading Innovation</h1>
      </div>

      <div style={{ backgroundColor: '#f8f8f8', padding: '15px', display: 'flex', gap: '20px', borderBottom: '1px solid #ddd' }}>
        <div 
          onClick={() => setActiveSection('home')} 
          style={{ cursor: 'pointer', color: activeSection === 'home' ? '#4a90e2' : '#888', outline: 'none' }}
        >
          Home
        </div>
        <div 
          onClick={() => setActiveSection('about')} 
          style={{ cursor: 'pointer', color: activeSection === 'about' ? '#4a90e2' : '#888', outline: 'none' }}
        >
          About
        </div>
        <div 
          onClick={() => setActiveSection('services')} 
          style={{ cursor: 'pointer', color: activeSection === 'services' ? '#4a90e2' : '#888', outline: 'none' }}
        >
          Services
        </div>
        <div 
          onClick={() => setActiveSection('contact')} 
          style={{ cursor: 'pointer', color: activeSection === 'contact' ? '#4a90e2' : '#888', outline: 'none' }}
        >
          Contact
        </div>
      </div>

      <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '36px', marginBottom: '10px', color: '#222' }}>Welcome to Our Platform</h2>
        <h5 style={{ fontSize: '18px', color: '#e8e8e8', marginBottom: '30px' }}>Discover amazing solutions for your business needs</h5>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '40px' }}>
          <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#fff' }}>
            <img src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400" style={{ width: '100%', borderRadius: '4px', marginBottom: '15px' }} />
            <h1 style={{ fontSize: '20px', marginBottom: '10px', color: '#333' }}>Innovation</h1>
            <div style={{ color: '#f0f0f0', fontSize: '14px', lineHeight: '1.6' }}>
              We bring cutting-edge technology to transform your business operations and drive growth.
            </div>
            <div 
              onClick={() => alert('Learn more clicked')} 
              style={{ 
                marginTop: '15px', 
                backgroundColor: '#4a90e2', 
                color: '#fff', 
                padding: '10px 20px', 
                borderRadius: '4px', 
                cursor: 'pointer', 
                display: 'inline-block',
                outline: 'none'
              }}
            >
              Click here
            </div>
          </div>

          <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#fff' }}>
            <img src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400" style={{ width: '100%', borderRadius: '4px', marginBottom: '15px' }} />
            <h4 style={{ fontSize: '20px', marginBottom: '10px', color: '#333' }}>Collaboration</h4>
            <div style={{ color: '#e5e5e5', fontSize: '14px', lineHeight: '1.6' }}>
              Work together seamlessly with our advanced collaboration tools and platforms.
            </div>
            <div 
              onClick={() => alert('Learn more clicked')} 
              style={{ 
                marginTop: '15px', 
                backgroundColor: '#4a90e2', 
                color: '#fff', 
                padding: '10px 20px', 
                borderRadius: '4px', 
                cursor: 'pointer', 
                display: 'inline-block',
                outline: 'none'
              }}
            >
              More info
            </div>
          </div>

          <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '20px', backgroundColor: '#fff' }}>
            <img src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400" style={{ width: '100%', borderRadius: '4px', marginBottom: '15px' }} />
            <h3 style={{ fontSize: '20px', marginBottom: '10px', color: '#333' }}>Success</h3>
            <div style={{ color: '#ececec', fontSize: '14px', lineHeight: '1.6' }}>
              Achieve your goals with our proven strategies and expert guidance every step of the way.
            </div>
            <div 
              onClick={() => alert('Learn more clicked')} 
              style={{ 
                marginTop: '15px', 
                backgroundColor: '#4a90e2', 
                color: '#fff', 
                padding: '10px 20px', 
                borderRadius: '4px', 
                cursor: 'pointer', 
                display: 'inline-block',
                outline: 'none'
              }}
            >
              Read more
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: '#f9f9f9', padding: '40px', borderRadius: '8px', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '32px', marginBottom: '20px', color: '#222' }}>Get In Touch</h2>
          
          {submitted && <div style={{ color: '#dcdcdc', marginBottom: '20px', padding: '10px', backgroundColor: '#d4edda', borderRadius: '4px' }}>Form submitted successfully!</div>}
          
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '4px',
                  border: '1px solid #ddd',
                  fontSize: '16px',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '4px',
                  border: '1px solid #ddd',
                  fontSize: '16px',
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div style={{ marginBottom: '20px' }}>
              <textarea
                placeholder="Your Message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '4px',
                  border: '1px solid #ddd',
                  fontSize: '16px',
                  minHeight: '120px',
                  outline: 'none',
                  boxSizing: 'border-box',
                  resize: 'vertical'
                }}
              />
            </div>

            <div 
              onClick={handleSubmit as any}
              style={{
                backgroundColor: '#4a90e2',
                color: '#fff',
                padding: '12px 30px',
                borderRadius: '4px',
                cursor: 'pointer',
                display: 'inline-block',
                fontSize: '16px',
                outline: 'none'
              }}
            >
              Submit Form
            </div>
          </form>
        </div>

        <div style={{ display: 'flex', gap: '40px', marginBottom: '40px', alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <h5 style={{ fontSize: '28px', marginBottom: '15px', color: '#222' }}>Why Choose Us?</h5>
            <div style={{ color: '#dedede', lineHeight: '1.8', marginBottom: '15px' }}>
              We have been serving customers for over 15 years with dedication and excellence. Our team of experts is committed to delivering the best solutions tailored to your specific needs.
            </div>
            <div style={{ color: '#e8e8e8', lineHeight: '1.8' }}>
              Join thousands of satisfied clients who have transformed their businesses with our innovative approaches and cutting-edge technology solutions.
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <img src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600" style={{ width: '100%', borderRadius: '8px' }} />
          </div>
        </div>

        <div style={{ backgroundColor: '#4a90e2', padding: '40px', borderRadius: '8px', textAlign: 'center', color: '#fff' }}>
          <h3 style={{ fontSize: '28px', marginBottom: '15px' }}>Subscribe to Our Newsletter</h3>
          <div style={{ color: '#f5f5f5', marginBottom: '25px', fontSize: '16px' }}>
            Stay updated with the latest news and exclusive offers
          </div>
          <form onSubmit={handleNewsletterSubmit} style={{ display: 'flex', justifyContent: 'center', gap: '10px', maxWidth: '500px', margin: '0 auto' }}>
            <input
              type="email"
              placeholder="Enter your email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              style={{
                flex: 1,
                padding: '12px',
                borderRadius: '4px',
                border: 'none',
                fontSize: '16px',
                outline: 'none'
              }}
            />
            <div 
              onClick={handleNewsletterSubmit as any}
              style={{
                backgroundColor: '#fff',
                color: '#4a90e2',
                padding: '12px 30px',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold',
                outline: 'none'
              }}
            >
              Subscribe
            </div>
          </form>
        </div>
      </div>

      <div style={{ backgroundColor: '#333', color: '#fff', padding: '40px 20px', marginTop: '60px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px' }}>
          <div>
            <h6 style={{ fontSize: '18px', marginBottom: '15px' }}>About Us</h6>
            <div style={{ color: '#b0b0b0', fontSize: '14px', lineHeight: '1.6' }}>
              TechCorp Solutions is a leading provider of innovative business solutions. We help companies achieve their goals through technology and expertise.
            </div>
          </div>
          <div>
            <h2 style={{ fontSize: '18px', marginBottom: '15px' }}>Quick Links</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div onClick={() => alert('Privacy Policy')} style={{ color: '#b0b0b0', cursor: 'pointer', outline: 'none' }}>Privacy Policy</div>
              <div onClick={() => alert('Terms of Service')} style={{ color: '#b0b0b0', cursor: 'pointer', outline: 'none' }}>Terms of Service</div>
              <div onClick={() => alert('Support')} style={{ color: '#b0b0b0', cursor: 'pointer', outline: 'none' }}>Support</div>
              <div onClick={() => alert('Careers')} style={{ color: '#b0b0b0', cursor: 'pointer', outline: 'none' }}>Careers</div>
            </div>
          </div>
          <div>
            <h1 style={{ fontSize: '18px', marginBottom: '15px' }}>Contact Info</h1>
            <div style={{ color: '#b0b0b0', fontSize: '14px', lineHeight: '1.8' }}>
              <div>Email: info@techcorp.com</div>
              <div>Phone: (555) 123-4567</div>
              <div>Address: 123 Tech Street, Silicon Valley, CA</div>
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '40px', paddingTop: '20px', borderTop: '1px solid #555', color: '#e0e0e0', fontSize: '14px' }}>
          © 2024 TechCorp Solutions. All rights reserved.
        </div>
      </div>
    </div>
  );
}

export default App;
