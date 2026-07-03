import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, CheckCircle2, Loader2, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Contact() {
  const { t } = useTranslation();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
      setError('Please fill out all required fields.');
      return;
    }
    
    setError('');
    setIsSubmitting(true);
    
    // Mock API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setFormData({ firstName: '', lastName: '', email: '', message: '' });
      
      // Auto-hide success message after 5 seconds
      setTimeout(() => setShowSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen px-6 md:px-12 lg:px-16 relative">
      {/* Premium Success Toast/Modal */}
      <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-500 pointer-events-none ${showSuccess ? 'opacity-100' : 'opacity-0'}`}>
        <div className={`bg-neutral-900 border border-brand-teal/30 p-8 rounded-3xl shadow-2xl max-w-md w-full text-center transition-all duration-500 transform pointer-events-auto ${showSuccess ? 'translate-y-0 scale-100' : 'translate-y-8 scale-95'}`}>
          <div className="w-16 h-16 bg-brand-teal/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8 text-brand-teal" />
          </div>
          <h3 className="text-2xl font-heading italic text-white mb-2">Thank You for Reaching Out!</h3>
          <p className="text-white/70 font-body text-sm mb-6">
            Your message has been received successfully. Our team will contact you within 24 hours. We appreciate your interest in Maidan Health Enterprise.
          </p>
          <button 
            onClick={() => setShowSuccess(false)}
            className="bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded-full font-body text-sm transition-colors"
          >
            Close
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-heading italic text-white tracking-tight">{t('pages.contactTitle')}</h1>
          <p className="text-white/50 mt-4 max-w-xl mx-auto font-body">
            {t('pages.contactDesc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Form */}
          <div className="liquid-glass-card p-8 rounded-3xl relative">
            <h2 className="text-2xl font-heading italic text-white mb-6">Send us a Message</h2>
            
            {error && (
              <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 font-body text-sm flex items-start gap-3">
                <X className="w-5 h-5 flex-shrink-0" />
                <p>{error}</p>
              </div>
            )}
            
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-white/60 text-sm font-medium">First Name <span className="text-brand-teal">*</span></label>
                  <input 
                    type="text" 
                    value={formData.firstName}
                    onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-teal transition-colors" 
                    placeholder="John" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-white/60 text-sm font-medium">Last Name <span className="text-brand-teal">*</span></label>
                  <input 
                    type="text" 
                    value={formData.lastName}
                    onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-teal transition-colors" 
                    placeholder="Doe" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-white/60 text-sm font-medium">Email Address <span className="text-brand-teal">*</span></label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-teal transition-colors" 
                  placeholder="john@example.com" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-white/60 text-sm font-medium">Message <span className="text-brand-teal">*</span></label>
                <textarea 
                  rows={4} 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-teal transition-colors" 
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-brand-teal hover:bg-brand-teal-dark text-white rounded-xl px-4 py-4 text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-brand-teal/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </div>

          {/* Right Column: Info & Map */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="liquid-glass-card p-6 rounded-2xl flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4">
                  <Phone className="w-5 h-5 text-brand-teal" />
                </div>
                <h3 className="text-white font-medium mb-1">Phone</h3>
                <p className="text-white/60 text-sm">+965 188 8888</p>
              </div>
              <div className="liquid-glass-card p-6 rounded-2xl flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4">
                  <Mail className="w-5 h-5 text-brand-teal" />
                </div>
                <h3 className="text-white font-medium mb-1">Email</h3>
                <p className="text-white/60 text-sm">info@maidanhealth.com</p>
              </div>
              <div className="liquid-glass-card p-6 rounded-2xl flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4">
                  <MapPin className="w-5 h-5 text-brand-teal" />
                </div>
                <h3 className="text-white font-medium mb-1">Location</h3>
                <p className="text-white/60 text-sm">Kuwait City, Al-Ahmadi</p>
              </div>
              <div className="liquid-glass-card p-6 rounded-2xl flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-4">
                  <Clock className="w-5 h-5 text-brand-teal" />
                </div>
                <h3 className="text-white font-medium mb-1">Hours</h3>
                <p className="text-white/60 text-sm">24/7 Emergency Care</p>
              </div>
            </div>

            {/* Map (Placeholder for premium aesthetic) */}
            <div className="h-64 rounded-3xl overflow-hidden relative">
               <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center text-white/20 font-heading italic text-2xl">
                 Map Integration
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

