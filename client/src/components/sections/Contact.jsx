import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, MapPin, Download, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { submitContact } from '../../api';
import { downloadResume } from '../../utils/downloadResume';
import Tilt3D from '../ui/Tilt3D';

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const contactItems = [
  {
    icon: Mail,
    label: 'Email',
    value: 'cpnsingh2070@gmail.com',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=cpnsingh2070@gmail.com',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 9651426548',
    href: 'tel:+919651426548',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    value: 'github.com/Cpnsingh05z',
    href: 'https://github.com/Cpnsingh05z',
    color: 'text-slate-300',
    bg: 'bg-white/5',
    border: 'border-white/10',
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    value: 'linkedin.com/in/cpn-singh',
    href: 'https://www.linkedin.com/in/cpn-singh-751243253/',
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Lucknow, India',
    href: null,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
  },
];

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [serverError, setServerError] = useState('');
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Name must be at least 2 characters';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address';
    if (!form.subject.trim() || form.subject.trim().length < 3) e.subject = 'Subject must be at least 3 characters';
    if (!form.message.trim() || form.message.trim().length < 10) e.message = 'Message must be at least 10 characters';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
    if (status === 'error' || status === 'warning') setStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return; }
    setStatus('loading');
    setServerError('');
    try {
      const { data } = await submitContact(form);
      setForm(initialForm);
      if (data?.emailSent === false) {
        setStatus('warning');
        setServerError('Your message was saved, but the Gmail notification could not be sent. Please email cpnsingh2070@gmail.com directly.');
      } else {
        setStatus('success');
      }
    } catch (err) {
      setStatus('error');
      const apiMsg = err.response?.data?.errors?.[0]?.msg || err.response?.data?.message;
      setServerError(
        apiMsg || 'Unable to reach the server right now. Please make sure the backend is running or email cpnsingh2070@gmail.com directly.'
      );
    }
  };

  const inputClass = (field) =>
    `w-full bg-white/[0.04] border rounded-xl px-4 py-3 text-white text-sm placeholder-zinc-500 focus:outline-none focus:ring-2 transition-all ${
      errors[field]
        ? 'border-amber-500/60 focus:ring-amber-500/35'
        : 'border-white/10 focus:ring-sky-400/35 focus:border-sky-400/50 hover:border-white/20'
    }`;

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden border-t border-white/[0.06]"
      style={{ scrollMarginTop: '84px' }}
    >
      <div className="absolute top-0 left-0 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-zinc-500/5 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.35 }}
          className="text-center mb-14"
        >
          <span className="section-tag">04 // Get In Touch</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3">Let's Connect and Create.</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-blue-500 via-sky-400 to-zinc-300 rounded-full mx-auto mt-4" />
          <p className="text-zinc-400 mt-4 max-w-xl mx-auto text-sm leading-relaxed">
            Have an idea or project in mind? Let's discuss how we can build something amazing together.
          </p>
        </motion.div>

        {/* Two column grid — 40/60 */}
        <div className="grid lg:grid-cols-5 gap-6 items-start">

          {/* LEFT — Contact Info (40%) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="lg:col-span-2"
          >
            <Tilt3D maxTilt={6} scale={1.015} className="rounded-2xl">
              <div className="glass-card rounded-2xl p-4 sm:p-6 border border-white/[0.08] h-full preserve-3d">
                <h3 className="text-white font-bold text-lg mb-6 depth-20">Contact Information</h3>

                <div className="flex flex-col gap-3 depth-10">
                  {contactItems.map(({ icon: Icon, label, value, href, color, bg, border }) => (
                    <div
                      key={label}
                      className={`flex items-center gap-3 rounded-xl p-3.5 border ${border} ${bg} hover:brightness-125 transition-all`}
                    >
                      <div className={`shrink-0 ${color}`}>
                        <Icon size={18} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-slate-500 text-xs mb-0.5">{label}</p>
                        {href ? (
                          <a
                            href={href}
                            target={href.startsWith('http') ? '_blank' : undefined}
                            rel="noreferrer"
                            className="text-slate-300 text-sm font-medium hover:text-white truncate block transition-colors"
                          >
                            {value}
                          </a>
                        ) : (
                          <span className="text-slate-300 text-sm font-medium">{value}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Download Resume */}
                <motion.button
                  onClick={downloadResume}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="mt-5 flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/20 transition-all depth-20"
                >
                  <Download size={15} />
                  Download Resume
                </motion.button>
              </div>
            </Tilt3D>
          </motion.div>

          {/* RIGHT — Contact Form (60%) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <Tilt3D maxTilt={2.5} scale={1.005} glare={false} className="rounded-2xl">
              <div className="glass-card rounded-2xl p-4 sm:p-6 border border-white/[0.08] preserve-3d">
                <h3 className="text-white font-bold text-lg mb-6 depth-10">Send a Message</h3>

              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 mb-5"
                >
                  <CheckCircle2 size={18} />
                  <p className="text-sm font-medium">Message sent! I'll get back to you soon.</p>
                </motion.div>
              )}

              {(status === 'error' || status === 'warning') && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-300 mb-5"
                >
                  <AlertCircle size={18} className="shrink-0" />
                  <p className="text-sm font-medium">{serverError}</p>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-slate-400 text-xs font-medium mb-1.5 block">Full Name *</label>
                    <input
                      type="text" name="name" value={form.name}
                      onChange={handleChange} placeholder="Your full name"
                      className={inputClass('name')}
                    />
                    {errors.name && <p className="text-amber-400 text-xs mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="text-slate-400 text-xs font-medium mb-1.5 block">Email Address *</label>
                    <input
                      type="email" name="email" value={form.email}
                      onChange={handleChange} placeholder="your@email.com"
                      className={inputClass('email')}
                    />
                    {errors.email && <p className="text-amber-400 text-xs mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="text-slate-400 text-xs font-medium mb-1.5 block">Subject *</label>
                  <input
                    type="text" name="subject" value={form.subject}
                    onChange={handleChange} placeholder="What's this about?"
                    className={inputClass('subject')}
                  />
                  {errors.subject && <p className="text-amber-400 text-xs mt-1">{errors.subject}</p>}
                </div>

                <div>
                  <label className="text-slate-400 text-xs font-medium mb-1.5 block">Message *</label>
                  <textarea
                    name="message" value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or idea..."
                    rows={5}
                    className={`${inputClass('message')} resize-none`}
                  />
                  {errors.message && <p className="text-amber-400 text-xs mt-1">{errors.message}</p>}
                </div>

                <motion.button
                  type="submit"
                  disabled={status === 'loading'}
                  whileHover={status !== 'loading' ? { scale: 1.02 } : {}}
                  whileTap={status !== 'loading' ? { scale: 0.98 } : {}}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/20 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                >
                  {status === 'loading' ? (
                    <><Loader2 size={17} className="animate-spin" /> Sending...</>
                  ) : (
                    <><Send size={17} /> Send Message</>
                  )}
                </motion.button>
              </form>
              </div>
            </Tilt3D>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
