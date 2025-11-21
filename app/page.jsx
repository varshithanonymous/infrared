"use client";
import React from 'react';

export default function Page() {

  const [showCookieConsent, setShowCookieConsent] = React.useState(true);
  
  React.useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (consent) setShowCookieConsent(false);
  }, []);
  
  const acceptCookies = () => {
    localStorage.setItem('cookieConsent', 'true');
    setShowCookieConsent(false);
  };
  
  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 w-full backdrop-blur-lg z-50 border-b" style={{borderColor: '#334155', background: '#0f172add'}}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">InfraRED</h1>
          <div className="flex gap-4 items-center">
            <a href="#features" className="hover:opacity-70 transition">Features</a>
            <a href="#products" className="hover:opacity-70 transition">Products</a>
            <a href="#faq" className="hover:opacity-70 transition">FAQ</a>
            <button className="rounded-lg px-6 py-2 font-semibold shadow-md hover:opacity-90 transition" style={{background: '#ef4444'}}>
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        <section className="text-center py-32 min-h-screen flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{background: 'radial-gradient(circle at 50% 50%, #ef4444 0%, transparent 70%)'}}></div>
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in">Revolutionize Your IT Infrastructure</h1>
            <p className="text-2xl md:text-3xl opacity-90 mb-10 max-w-4xl mx-auto leading-relaxed">Empower your business with scalable, reliable, and cutting-edge infrastructure solutions at your fingertips.</p>
            <div className="flex gap-6 justify-center flex-wrap">
              <button className="rounded-xl px-10 py-5 text-xl font-bold shadow-xl hover:scale-105 transition" style={{background: '#ef4444'}}>
                Get Started
              </button>
              <button className="rounded-xl border-2 px-10 py-5 text-xl font-semibold hover:bg-white hover:bg-opacity-10 transition" style={{borderColor: '#334155'}}>
                Learn More
              </button>
            </div>
          </div>
        </section>

        
        <section className="py-20 max-w-6xl mx-auto px-6">
          <div className="rounded-2xl p-12" style={{background: 'linear-gradient(135deg, #ef4444 0%, #ec4899 100%)'}}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#ef4444'}}>
              10K+
            </div>
            <div className="text-xl opacity-80">Customers</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#ef4444'}}>
              99.9%
            </div>
            <div className="text-xl opacity-80">Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#ef4444'}}>
              24/7
            </div>
            <div className="text-xl opacity-80">Support</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#ef4444'}}>
              100+
            </div>
            <div className="text-xl opacity-80">Countries Served</div>
          </div>
            </div>
          </div>
        </section>
        
        <section className="py-24 max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-6">About Us</h2>
              <p className="text-lg opacity-90 leading-relaxed mb-6">At InfraRED, we are dedicated to providing innovative IT infrastructure solutions that empower businesses to thrive in a digital-first world. Our platform bridges the gap between scalability, reliability, and ease of use, ensuring every organization has access to the tools they need to succeed. Born from a vision to simplify infrastructure management, we combine cutting-edge technology with customer-centric design to deliver unparalleled value. Join us in shaping the future of IT infrastructure.</p>
              <div className="rounded-xl p-6 mb-4" style={{background: "#1e293b"}}><div className="font-bold mb-2">Our Mission</div><p className="opacity-80">To revolutionize IT infrastructure management by offering scalable, customer-focused solutions.</p></div>
              <div className="rounded-xl p-6" style={{background: "#1e293b"}}><div className="font-bold mb-2">Our Vision</div><p className="opacity-80">To be the global leader in IT infrastructure, enabling businesses of all sizes to unlock their full potential.</p></div>
            </div>
            <div className="rounded-xl p-12 text-center" style={{background: '#1e293b'}}>
              <div className="text-6xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold">Innovation Driven</h3>
            </div>
          </div>
        </section>

        <section id="features" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Features</h2>
          <p className="text-xl text-center opacity-80 mb-12">Everything you need to succeed</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">📈</div>
            <h3 className="text-2xl font-bold mb-3">Seamless Scalability</h3>
            <p className="opacity-80 leading-relaxed">Expand or scale down your infrastructure in minutes, no matter the size of your business.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">🛡️</div>
            <h3 className="text-2xl font-bold mb-3">24/7 Monitoring</h3>
            <p className="opacity-80 leading-relaxed">Real-time monitoring and alerts ensure your systems are always running smoothly.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">💻</div>
            <h3 className="text-2xl font-bold mb-3">User-Friendly Dashboard</h3>
            <p className="opacity-80 leading-relaxed">Easily manage your IT infrastructure through an intuitive and accessible interface.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">⚡</div>
            <h3 className="text-2xl font-bold mb-3">Optimized Performance</h3>
            <p className="opacity-80 leading-relaxed">Our platform is designed to deliver maximum performance with minimal downtime.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">🔒</div>
            <h3 className="text-2xl font-bold mb-3">Data Security</h3>
            <p className="opacity-80 leading-relaxed">Enterprise-grade security features keep your data protected at all times.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">⚙️</div>
            <h3 className="text-2xl font-bold mb-3">Customizable Solutions</h3>
            <p className="opacity-80 leading-relaxed">Tailor your infrastructure setup to meet the unique needs of your business.</p>
          </div>
          </div>
        </section>

        
        <section className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Our Products</h2>
          <p className="text-xl text-center opacity-80 mb-12">Choose the perfect plan for your needs</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #ef4444'}}>
            <h3 className="text-2xl font-bold mb-2">InfraRED Starter</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#ef4444'}}>
              $99/month
            </div>
            <p className="opacity-80 mb-6">Perfect for small businesses, providing essential tools for infrastructure management.</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>Basic scalability</span></li><li className="flex items-center gap-2"><span>✓</span><span>24/7 monitoring</span></li><li className="flex items-center gap-2"><span>✓</span><span>Security coverage</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#ef4444'}}>
              Get Started
            </button>
          </div>
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #ef4444'}}>
            <h3 className="text-2xl font-bold mb-2">InfraRED Pro</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#ef4444'}}>
              $199/month
            </div>
            <p className="opacity-80 mb-6">Designed for growing companies, offering advanced monitoring and customization.</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>Advanced scalability</span></li><li className="flex items-center gap-2"><span>✓</span><span>Customizable dashboard</span></li><li className="flex items-center gap-2"><span>✓</span><span>Enhanced data protection</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#ef4444'}}>
              Get Started
            </button>
          </div>
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #ef4444'}}>
            <h3 className="text-2xl font-bold mb-2">InfraRED Enterprise</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#ef4444'}}>
              $499/month
            </div>
            <p className="opacity-80 mb-6">Enterprise-grade solutions to support complex IT environments.</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>Unlimited scalability</span></li><li className="flex items-center gap-2"><span>✓</span><span>Dedicated support</span></li><li className="flex items-center gap-2"><span>✓</span><span>Performance optimization</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#ef4444'}}>
              Get Started
            </button>
          </div>
          </div>
        </section>
        
        <section className="py-24 max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">What Our Customers Say</h2>
          <p className="text-xl text-center opacity-80 mb-12">Don't just take our word for it</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-lg" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg">"InfraRED transformed the way we manage our IT infrastructure. It's reliable, intuitive, and cost-effective."</p>
            <div className="font-bold text-lg">Jane Doe</div>
            <div className="opacity-70">CTO, TechCorp</div>
          </div>
          <div className="rounded-xl p-8 shadow-lg" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg">"Thanks to InfraRED, we scaled our operations seamlessly without any downtime. Highly recommended!"</p>
            <div className="font-bold text-lg">John Smith</div>
            <div className="opacity-70">Founder, Innovate LLC</div>
          </div>
          <div className="rounded-xl p-8 shadow-lg" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg">"The customer support at InfraRED is second to none. They’ve been a game-changer for us."</p>
            <div className="font-bold text-lg">Emily Carter</div>
            <div className="opacity-70">IT Manager, FutureTech</div>
          </div>
          </div>
        </section>
        
        <section className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-center opacity-80 mb-12">Everything you need to know</p>
          <div>
            
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#ef4444'}}>
              What is InfraRED?
            </h3>
            <p className="opacity-80 leading-relaxed">InfraRED is a platform that provides scalable, reliable, and secure IT infrastructure solutions tailored to businesses of all sizes.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#ef4444'}}>
              How does pricing work?
            </h3>
            <p className="opacity-80 leading-relaxed">We offer tiered pricing plans to suit your needs, from small businesses to enterprise-level solutions. Check our pricing section for details.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#ef4444'}}>
              Is there a free trial available?
            </h3>
            <p className="opacity-80 leading-relaxed">Yes! We offer a 14-day free trial so you can experience the full power of InfraRED before committing.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#ef4444'}}>
              How secure is InfraRED?
            </h3>
            <p className="opacity-80 leading-relaxed">InfraRED employs industry-standard encryption and advanced security protocols to ensure your data is always protected.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#ef4444'}}>
              Can I upgrade or downgrade my plan?
            </h3>
            <p className="opacity-80 leading-relaxed">Absolutely. InfraRED provides flexible plans that can be upgraded or downgraded as your business needs change.</p>
          </div>
          </div>
        </section>
        
        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Get In Touch</h2>
          <p className="text-xl text-center opacity-80 mb-12">We'd love to hear from you</p>
          <div className="rounded-2xl p-12" style={{background: '#1e293b'}}
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 font-semibold">Name</label>
                  <input type="text" className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border" style={{borderColor: '#334155'}} placeholder="Your name" />
                </div>
                <div>
                  <label className="block mb-2 font-semibold">Email</label>
                  <input type="email" className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border" style={{borderColor: '#334155'}} placeholder="your@email.com" />
                </div>
              </div>
              <div>
                <label className="block mb-2 font-semibold">Message</label>
                <textarea rows="5" className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border" style={{borderColor: '#334155'}} placeholder="Your message..."></textarea>
              </div>
              <button type="submit" className="w-full rounded-lg px-8 py-4 text-lg font-bold shadow-lg hover:opacity-90 transition" style={{background: '#ef4444'}}
                Send Message
              </button>
            </form>
          </div>
        </section>
        
        <section className="py-24 max-w-4xl mx-auto px-6">
          <div className="rounded-2xl p-16 text-center" style={{background: 'linear-gradient(135deg, #ef4444 0%, #ec4899 100%)'}}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl mb-8 opacity-90">Join thousands of satisfied customers today</p>
            <button className="rounded-xl px-10 py-4 text-lg font-bold shadow-2xl hover:scale-105 transition" style={{background: 'white', color: '#ef4444'}}>
              Get Started
            </button>
          </div>
        </section>
      </main>
      
      
      {showCookieConsent && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-6" style={{background: '#1e293b', borderTop: '1px solid #334155'}}>
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm opacity-90">
              🍪 We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.
            </p>
            <div className="flex gap-3">
              <button onClick={acceptCookies} className="rounded-lg px-6 py-2 font-semibold hover:opacity-90 transition" style={{background: '#ef4444'}}
                Accept
              </button>
              <button onClick={acceptCookies} className="rounded-lg px-6 py-2 font-semibold border hover:bg-white hover:bg-opacity-10 transition" style={{borderColor: '#334155'}}
                Decline
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t py-12" style={{borderColor: '#334155'}}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-xl mb-4">InfraRED</h3>
              <p className="opacity-70">U have home, i have infra</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="opacity-70">None</p>
              <p className="opacity-70">+1 (555) 123-4567</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:opacity-70 transition">Twitter</a>
                <a href="#" className="hover:opacity-70 transition">LinkedIn</a>
                <a href="#" className="hover:opacity-70 transition">GitHub</a>
              </div>
            </div>
          </div>
          <div className="text-center pt-8 border-t opacity-60" style={{borderColor: '#334155'}}>
            <p>© 2024 InfraRED • Built with AI</p>
          </div>
        </div>
      </footer>
    </div>
  );
}