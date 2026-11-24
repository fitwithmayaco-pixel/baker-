import React, { useState } from 'react';
import { 
  Mail, 
  Clock, 
  Download, 
  Send, 
  User, 
  MessageSquare, 
  CheckCircle2, 
  Heart
} from 'lucide-react';
import { InstagramIcon, YoutubeIcon, FacebookIcon } from '../components/SocialIcons';
import confetti from 'canvas-confetti';
import { useShop } from '../context/ShopContext';

export default function Contact() {
  const { showToast } = useShop();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Order & Download Support',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.7 },
        colors: ['#E8A6B8', '#D94D7D', '#F7EBDD']
      });
      showToast('Thank you! Your message has been sent. We reply within 24 hours. 💌', 'success');
    }, 600);
  };

  return (
    <div className="space-y-12 pb-20">
      
      {/* 1. TOP BANNER (Matching Mockup Image 6) */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#FCE7ED] via-[#FFFDF9] to-[#FAF4ED] border-b border-[#FCE7ED] py-12 md:py-16 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3 relative z-10">
          <div className="inline-block">
            <div className="ribbon-banner px-10 py-3 rounded-full inline-flex items-center gap-3 shadow-md">
              <span className="text-white text-xl">🤍</span>
              <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide text-white">
                Contact Us
              </h1>
              <span className="text-white text-xl">🤍</span>
            </div>
          </div>
          <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#4A322C]">
            We'd Love to Hear from You!
          </h2>
          <p className="text-xs sm:text-sm text-[#8B6258] max-w-xl mx-auto leading-relaxed">
            Have a question, need support, or just want to say hello? Send us a message — we're always happy to help! 🤍
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 2. CONTACT LAYOUT (Matching Mockup Image 6) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* LEFT: Info Cards & Bakery Dessert Photo (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Info Pills matching Image 6 */}
            <div className="space-y-3">
              
              {/* Email Us */}
              <div className="bg-white p-4 rounded-2xl border border-[#FCE7ED] shadow-card flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#D94D7D] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#8B6258] uppercase block">Email Us</span>
                  <a href="mailto:hello@sweetovenstudio.com" className="text-sm font-bold text-[#4A322C] hover:text-[#D94D7D] transition-colors">
                    hello@sweetovenstudio.com
                  </a>
                </div>
              </div>

              {/* Response Time */}
              <div className="bg-white p-4 rounded-2xl border border-[#FCE7ED] shadow-card flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#D94D7D] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#8B6258] uppercase block">Response Time</span>
                  <span className="text-sm font-bold text-[#4A322C]">Within 24 Hours</span>
                </div>
              </div>

              {/* Digital Products Instant Download */}
              <div className="bg-white p-4 rounded-2xl border border-[#FCE7ED] shadow-card flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#D94D7D] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Download className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#8B6258] uppercase block">Digital Products</span>
                  <span className="text-sm font-bold text-[#4A322C]">Instant Download after Purchase</span>
                </div>
              </div>

              {/* Follow Us */}
              <div className="bg-white p-4 rounded-2xl border border-[#FCE7ED] shadow-card flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-[#8B6258] uppercase block">Follow Us</span>
                  <span className="text-sm font-bold text-[#4A322C]">@SweetOvenStudio</span>
                </div>
                <div className="flex items-center gap-2">
                  <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-[#FAF4ED] text-[#D94D7D] hover:bg-[#D94D7D] hover:text-white flex items-center justify-center transition-colors">
                    <YoutubeIcon className="w-4 h-4" />
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-[#FAF4ED] text-[#D94D7D] hover:bg-[#D94D7D] hover:text-white flex items-center justify-center transition-colors">
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-[#FAF4ED] text-[#D94D7D] hover:bg-[#D94D7D] hover:text-white flex items-center justify-center transition-colors">
                    <FacebookIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </div>

            {/* Cake photo display matching image 6 bottom */}
            <div className="rounded-3xl overflow-hidden border-2 border-[#FCE7ED] shadow-card">
              <img
                src="/images/contact_banner.jpg"
                alt="Contact Sweet Oven Studio Table Display"
                className="w-full h-auto object-cover"
              />
            </div>

          </div>


          {/* RIGHT: "Send Us a Message" Form Card (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-[#FCE7ED] p-6 sm:p-10 shadow-luxury space-y-6 relative overflow-hidden">
              
              <div className="flex items-center gap-3 border-b border-[#FAF4ED] pb-4">
                <div className="w-10 h-10 rounded-full bg-[#FCE7ED] text-[#D94D7D] flex items-center justify-center">
                  <Send className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-playfair text-2xl font-bold text-[#4A322C]">Send Us a Message</h3>
                  <p className="text-xs text-[#8B6258]">We treat every message with special care.</p>
                </div>
              </div>

              {submitted ? (
                <div className="bg-[#FAF4ED] border border-[#F5EADB] rounded-2xl p-8 text-center space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 mx-auto rounded-full bg-[#FCE7ED] text-[#D94D7D] flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-playfair text-2xl font-bold text-[#4A322C]">Message Received!</h4>
                  <p className="text-sm text-[#8B6258] max-w-sm mx-auto">
                    Thank you for reaching out to Sweet Oven Studio. A member of our pastry support team will get back to you within 24 hours at <strong>{formData.email}</strong>.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', subject: 'Order & Download Support', message: '' });
                    }}
                    className="btn-pink-gradient px-6 py-2 rounded-full text-xs font-semibold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Your Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#4A322C] flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#D94D7D]" /> Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Emily Wilson"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAF4ED] border border-[#F5EADB] text-sm text-[#4A322C] focus:outline-none focus:border-[#D94D7D] focus:bg-white transition-all placeholder:text-[#A7837A]"
                    />
                  </div>

                  {/* Your Email */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#4A322C] flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#D94D7D]" /> Your Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. emily@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAF4ED] border border-[#F5EADB] text-sm text-[#4A322C] focus:outline-none focus:border-[#D94D7D] focus:bg-white transition-all placeholder:text-[#A7837A]"
                    />
                  </div>

                  {/* Subject Dropdown */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#4A322C] flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-[#D94D7D]" /> Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAF4ED] border border-[#F5EADB] text-sm text-[#4A322C] focus:outline-none focus:border-[#D94D7D] focus:bg-white transition-all"
                    >
                      <option value="Order & Download Support">Order & Download Support (Gumroad PDF)</option>
                      <option value="Recipe Troubleshooting">Recipe Troubleshooting & Questions</option>
                      <option value="Cookbook Recommendations">Cookbook Recommendations</option>
                      <option value="Commercial Bakery Inquiry">Commercial Bakery / Cafe Inquiries</option>
                      <option value="Collaboration / Press">Brand Collaborations & Press</option>
                    </select>
                  </div>

                  {/* Your Message */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#4A322C] flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-[#D94D7D]" /> Your Message
                    </label>
                    <textarea
                      rows="4"
                      required
                      placeholder="How can we help make your baking day sweeter?"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAF4ED] border border-[#F5EADB] text-sm text-[#4A322C] focus:outline-none focus:border-[#D94D7D] focus:bg-white transition-all placeholder:text-[#A7837A]"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-pink-gradient py-3.5 px-6 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2 shadow-soft-pink"
                  >
                    {loading ? (
                      <span>Sending message...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-[#A7837A] text-center pt-2">
                    🔒 We respect your privacy. No marketing spam, ever.
                  </p>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
