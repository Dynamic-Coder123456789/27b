import React, { useState } from 'react';
import { X, ArrowRight, Check, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface GetStartedModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GetStartedModal: React.FC<GetStartedModalProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-zinc-950/95 border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden font-mono">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center text-white/80 hover:text-white transition-all"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/50 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span>Synaptic Platform</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-light text-white tracking-tight">
            Get Started
          </h2>
          <p className="text-xs sm:text-sm text-white/60 mt-1 leading-relaxed">
            Connect to the Synaptic neural interface and request early SDK developer access.
          </p>
        </div>

        {submitted ? (
          <div className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 text-center space-y-3">
            <div className="w-12 h-12 mx-auto rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white">
              <Check className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">Access Key Requested</h3>
            <p className="text-xs text-white/60 leading-relaxed">
              We&apos;ve registered <span className="text-white font-medium">{email}</span> for the next deployment wave.
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-5 py-2.5 rounded-xl bg-white text-black font-bold text-xs hover:bg-zinc-200 transition-all"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="user-email" className="block text-xs text-white/60 mb-2">Work or Personal Email</label>
              <input
                id="user-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@domain.com"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-xs focus:outline-none focus:border-white/40 transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-white hover:bg-zinc-200 text-black font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-98 shadow-md"
            >
              <span>Request Early Access</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <p className="text-[10px] text-white/40 text-center leading-relaxed">
              Instant on-device execution. Zero cloud storage of biometric data.
            </p>
          </form>
        )}
      </div>
    </div>
  );
};
