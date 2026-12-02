import { useEffect, useMemo, useState } from 'react';
import { X, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { siteMeta } from '../data/portfolioData';

const TOPICS = ['3D Website', 'AI Automation', 'Full-Stack MVP', 'Internship Chat'];

const initialForm = {
  name: '',
  email: '',
  topic: '3D Website',
  message: '',
};

function BookingModal({ isOpen, onClose }) {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.classList.add('modal-open');
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => {
        setStatus('idle');
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const isSubmitting = status === 'submitting';
  const webhookUrl = import.meta.env.VITE_GAS_WEBHOOK_URL;

  const payload = useMemo(
    () => ({
      ...form,
      source: 'kinetix-lab-booking-modal',
      submittedAt: new Date().toISOString(),
    }),
    [form]
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleTopicSelect = (topic) => {
    setForm((prev) => ({ ...prev, topic }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setStatus('idle');
  };

  const handleClose = () => {
    onClose();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('submitting');

    try {
      if (!webhookUrl) {
        throw new Error('Missing VITE_GAS_WEBHOOK_URL');
      }

      const response = await fetch(webhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify(payload),
      });

      if (response.type !== 'opaque' && !response.ok) {
        throw new Error('Request failed');
      }

      setStatus('success');
      setForm(initialForm);
    } catch (error) {
      console.error(error);
      setStatus('error');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
      <div className="booking-modal__backdrop" onClick={handleClose} />
      <div className="booking-modal__panel glass-panel">
        <button type="button" className="booking-modal__close" onClick={handleClose} aria-label="Close booking modal">
          <X size={18} />
        </button>

        {status === 'success' ? (
          <div className="booking-state booking-state--success">
            <CheckCircle2 size={34} />
            <p className="booking-state__eyebrow">Transmission Confirmed</p>
            <h2 id="booking-title">Message received.</h2>
            <p>
              Thanks for reaching out. I’ll get back to you soon with the next step.
            </p>
            <div className="booking-state__actions">
              <button type="button" className="button-primary" onClick={handleClose}>
                Close
              </button>
              <button type="button" className="button-secondary" onClick={resetForm}>
                Send another
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="booking-modal__header">
              <p className="section-kicker">Start a Conversation</p>
              <h2 id="booking-title">Reserve a 1-on-1 Chat</h2>
              <p>
                Tell me a little about what you’re building, exploring, or curious about.
              </p>
            </div>

            <form className="booking-form" onSubmit={handleSubmit}>
              <label className="booking-form__field">
                <span>Name</span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </label>

              <label className="booking-form__field">
                <span>Email</span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </label>

              <div className="booking-form__field">
                <span>Topic</span>
                <div className="booking-form__topics">
                  {TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      className={`booking-form__topic ${form.topic === topic ? 'is-selected' : ''}`}
                      onClick={() => handleTopicSelect(topic)}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>

              <label className="booking-form__field">
                <span>Message</span>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="What are you trying to build?"
                  required
                />
              </label>

              {status === 'error' && (
                <div className="booking-form__error" role="alert">
                  <AlertCircle size={18} />
                  <span>
                    Something went wrong. You can still reach me directly at{' '}
                    <a href={`mailto:${siteMeta.email}`}>{siteMeta.email}</a>.
                  </span>
                </div>
              )}

              <div className="booking-form__actions">
                <button type="submit" className="button-primary" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send message'}
                  <Send size={16} />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default BookingModal;
