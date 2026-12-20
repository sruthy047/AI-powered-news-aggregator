import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setTopic('General Inquiry');
    setMessage('');
    onClose();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071222]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          handleResetAndClose();
        }
      }}
    >
      <div className="relative w-full max-w-lg bg-white rounded-lg shadow-2xl border border-slate-200 overflow-hidden">
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#1D72F3]">
              Editorial Desk
            </p>
            <h2
              id="contact-modal-title"
              className="mt-1 font-serif text-2xl font-medium text-[#0B192C]"
            >
              Contact SCIENCE TODAY
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close contact dialog"
            className="p-2 -mr-2 text-slate-500 hover:text-[#0B192C] hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="w-11 h-11 text-[#1D72F3] mx-auto mb-3" strokeWidth={1.75} />
              <h3 className="font-serif text-xl font-medium text-[#0B192C]">
                Message recorded locally
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 max-w-sm mx-auto">
                Thank you, {name}. Because this static edition runs entirely in your browser without a
                backend server, no message was transmitted externally.
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-6 inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B192C] rounded-md hover:bg-[#1D72F3] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Dr. Elena Park"
                    className="w-full px-3.5 py-2.5 text-sm text-[#0B192C] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#1D72F3] focus:ring-2 focus:ring-[#1D72F3]/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="name@institution.org"
                    className="w-full px-3.5 py-2.5 text-sm text-[#0B192C] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#1D72F3] focus:ring-2 focus:ring-[#1D72F3]/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(event) => setTopic(event.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm text-[#0B192C] bg-white border border-slate-300 rounded-md focus:outline-none focus:border-[#1D72F3] focus:ring-2 focus:ring-[#1D72F3]/20"
                >
                  <option>General Inquiry</option>
                  <option>Editorial Feedback</option>
                  <option>Research Correction</option>
                  <option>Topic Suggestion</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Share a note, correction, or topic suggestion for the editorial desk."
                  className="w-full px-3.5 py-2.5 text-sm text-[#0B192C] bg-white border border-slate-300 rounded-md resize-none focus:outline-none focus:border-[#1D72F3] focus:ring-2 focus:ring-[#1D72F3]/20"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#0B192C] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B192C] rounded-md hover:bg-[#1D72F3] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D72F3]"
                >
                  Send Message
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
