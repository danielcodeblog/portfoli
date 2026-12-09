import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Mail } from 'lucide-react';

const TARGET_EMAIL = 'danielsamuel1662@gmail.com';

const ContactForm: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [needsActivationNote, setNeedsActivationNote] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setErrorMessage('Please fill in your name, email address, and project brief.');
      setFormState('error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMessage('Please enter a valid email address.');
      setFormState('error');
      return;
    }

    setFormState('submitting');
    setErrorMessage('');
    setNeedsActivationNote(false);

    const web3Key = import.meta.env.VITE_WEB3FORMS_KEY;
    const hasValidWeb3Key =
      typeof web3Key === 'string' &&
      web3Key.trim().length > 0 &&
      web3Key.trim() !== 'YOUR_ACCESS_KEY_HERE';

    try {
      if (hasValidWeb3Key) {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3Key.trim(),
            name,
            email,
            message,
            subject: `New Inquiry from ${name}`,
            from_name: 'yourtchguy Portfolio',
          }),
        });

        const data = await response.json();
        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Submission failed');
        }
      } else {
        const response = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `New Portfolio Inquiry from ${name}`,
            _replyto: email,
            _template: 'table',
            _captcha: 'false',
          }),
        });

        const data = await response.json();
        const isSuccess =
          response.ok && (data.success === true || data.success === 'true');

        if (!isSuccess) {
          throw new Error(data.message || 'Could not deliver message');
        }

        if (
          typeof data.message === 'string' &&
          data.message.toLowerCase().includes('activation')
        ) {
          setNeedsActivationNote(true);
        }
      }

      setFormState('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : 'Could not send directly right now.';
      setErrorMessage(msg);
      setFormState('error');
    }
  };

  const mailtoHref = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(
    `Project Inquiry from ${formData.name.trim() || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
  )}`;

  if (formState === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="bg-[#111418] border border-white/10 p-8 sm:p-10 md:p-12 rounded-3xl text-white shadow-2xl"
      >
        <div className="w-14 h-14 bg-[#FF4D12]/20 border border-[#FF4D12]/40 rounded-full flex items-center justify-center text-[#FF4D12] mb-6">
          <Check className="w-7 h-7 stroke-[2.5]" />
        </div>
        <h3 className="text-4xl md:text-5xl font-heading font-black tracking-tighter uppercase leading-none mb-4">
          Inquiry <span className="text-[#FF4D12]">Received.</span>
        </h3>
        <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-6 max-w-md">
          Your message has been sent to Daniel Samuel ({TARGET_EMAIL}). Expect a direct response within 24 hours.
        </p>
        {needsActivationNote && (
          <p className="text-xs font-mono text-[#FF4D12] bg-[#FF4D12]/10 border border-[#FF4D12]/25 rounded-xl px-4 py-3 mb-6">
            First-time form setup: check {TARGET_EMAIL} to click the one-time FormSubmit activation link so future submissions arrive automatically.
          </p>
        )}
        <button
          type="button"
          onClick={() => setFormState('idle')}
          className="px-7 py-3 bg-[#FF4D12] text-white hover:bg-white hover:text-[#111418] rounded-full font-bold uppercase tracking-wider text-xs transition-colors"
        >
          Send Another Note
        </button>
      </motion.div>
    );
  }

  return (
    <div className="relative p-7 sm:p-9 md:p-11 rounded-3xl bg-[#111418] border border-white/10 shadow-2xl overflow-hidden group">
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#FF4D12]/15 blur-[100px] rounded-full pointer-events-none group-hover:bg-[#FF4D12]/25 transition-colors duration-700" />

      <div className="relative z-10 mb-7 pr-12">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF4D12] block mb-2">
          Direct Inquiry · yourtchguy
        </span>
        <h3 className="font-heading font-black text-3xl sm:text-4xl uppercase tracking-tight text-white leading-none">
          Start a Project
        </h3>
        <p className="text-xs sm:text-sm text-white/65 mt-2">
          Share your goals, timeline, or product brief — messages deliver directly to Daniel Samuel.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="relative z-10 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <div className="space-y-2">
            <label
              htmlFor="contact-name"
              className="block text-xs font-mono uppercase tracking-wider text-white/60"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              required
              type="text"
              name="name"
              placeholder="e.g. Alex Morgan"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full bg-white/5 border border-white/15 focus:border-[#FF4D12] rounded-xl py-3.5 px-4 text-sm font-medium text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#FF4D12]/25 transition-all"
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="contact-email"
              className="block text-xs font-mono uppercase tracking-wider text-white/60"
            >
              Email Address
            </label>
            <input
              id="contact-email"
              required
              type="email"
              name="email"
              placeholder="alex@company.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full bg-white/5 border border-white/15 focus:border-[#FF4D12] rounded-xl py-3.5 px-4 text-sm font-medium text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#FF4D12]/25 transition-all"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-message"
            className="block text-xs font-mono uppercase tracking-wider text-white/60"
          >
            Project Brief
          </label>
          <textarea
            id="contact-message"
            required
            rows={4}
            name="message"
            placeholder="Tell me about your project, timeline, and goals..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full bg-white/5 border border-white/15 focus:border-[#FF4D12] rounded-xl py-3.5 px-4 text-sm font-medium text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[#FF4D12]/25 transition-all resize-none"
          />
        </div>

        {formState === 'error' && (
          <div className="p-4 bg-red-500/10 border border-red-500/25 rounded-xl space-y-2 text-center">
            <p className="text-red-300 text-xs font-medium">
              {errorMessage || 'Could not send directly right now.'}
            </p>
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white hover:text-[#FF4D12] underline underline-offset-4 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Send via Email App ({TARGET_EMAIL})</span>
            </a>
          </div>
        )}

        <div className="pt-1">
          <button
            type="submit"
            disabled={formState === 'submitting'}
            className="group/btn relative flex items-center justify-between w-full p-2 bg-[#FF4D12] hover:bg-white rounded-full transition-all duration-300 shadow-lg shadow-[#FF4D12]/25 disabled:opacity-60 cursor-pointer"
          >
            <span className="ml-6 text-xs font-bold uppercase tracking-wider text-white group-hover/btn:text-[#111418] transition-colors">
              {formState === 'submitting' ? 'Sending Inquiry...' : 'Submit Project Inquiry'}
            </span>
            <span className="w-10 h-10 rounded-full bg-[#111418] flex items-center justify-center text-white transition-all duration-300 group-hover/btn:bg-[#FF4D12] group-hover/btn:rotate-45">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
