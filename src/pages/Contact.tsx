import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, User, MessageSquare, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import AnimatedSection from '@/components/AnimatedSection';
import { toast } from 'sonner';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast.success('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      lines: ['123 Medical Center Drive', 'New York, NY 10001'],
    },
    {
      icon: Phone,
      title: 'Call Us',
      lines: ['+1 (234) 567-890', '+1 (234) 567-891'],
    },
    {
      icon: Mail,
      title: 'Email Us',
      lines: ['info@neurohealth.com', 'appointments@neurohealth.com'],
    },
    {
      icon: Clock,
      title: 'Working Hours',
      lines: ['Mon - Fri: 8:00 AM - 6:00 PM', 'Sat: 9:00 AM - 2:00 PM'],
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 hero-section">
        <div className="container-custom">
          <AnimatedSection animation="fadeUp">
            <div className="text-center max-w-4xl mx-auto">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Contact Us</span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6 leading-tight">
                Get in <span className="text-gradient">Touch</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Have questions or ready to schedule an appointment? We're here to help. Reach out to us using any of the methods below.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-card border-y border-border">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, idx) => (
              <AnimatedSection key={info.title} animation="fadeUp" delay={idx * 0.1}>
                <div className="card-elevated p-6 rounded-2xl text-center h-full">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <info.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-3">
                    {info.title}
                  </h3>
                  {info.lines.map((line) => (
                    <p key={line} className="text-muted-foreground text-sm">
                      {line}
                    </p>
                  ))}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <AnimatedSection animation="slideLeft">
              <div className="card-elevated p-8 lg:p-10 rounded-3xl">
                <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                  Send Us a Message
                </h2>
                <p className="text-muted-foreground mb-8">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                        <User className="w-5 h-5" />
                      </div>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your Name *"
                        className="pl-12 h-12 rounded-xl bg-secondary border-0 focus-visible:ring-2 focus-visible:ring-primary"
                        required
                      />
                    </div>
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                        <Mail className="w-5 h-5" />
                      </div>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email Address *"
                        className="pl-12 h-12 rounded-xl bg-secondary border-0 focus-visible:ring-2 focus-visible:ring-primary"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                        <Phone className="w-5 h-5" />
                      </div>
                      <Input
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Phone Number"
                        className="pl-12 h-12 rounded-xl bg-secondary border-0 focus-visible:ring-2 focus-visible:ring-primary"
                      />
                    </div>
                    <Input
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Subject"
                      className="h-12 rounded-xl bg-secondary border-0 focus-visible:ring-2 focus-visible:ring-primary"
                    />
                  </div>

                  <div className="relative">
                    <div className="absolute left-4 top-4 text-muted-foreground">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your Message *"
                      className="pl-12 min-h-[150px] rounded-xl bg-secondary border-0 focus-visible:ring-2 focus-visible:ring-primary resize-none"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-14 rounded-xl btn-primary-gradient text-primary-foreground font-medium text-base flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </AnimatedSection>

            {/* Map Placeholder */}
            <AnimatedSection animation="slideRight">
              <div className="h-full min-h-[400px] rounded-3xl overflow-hidden shadow-lg bg-secondary flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    123 Medical Center Drive
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    New York, NY 10001
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
                  >
                    Get Directions
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container-custom">
          <AnimatedSection animation="fadeUp">
            <div className="text-center mb-16">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">FAQ</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-4">
                Frequently Asked Questions
              </h2>
            </div>
          </AnimatedSection>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: 'How do I schedule an appointment?',
                a: 'You can schedule an appointment by calling our office, filling out our contact form, or using our online booking system.',
              },
              {
                q: 'What should I bring to my first visit?',
                a: 'Please bring your photo ID, insurance card, list of current medications, and any relevant medical records or test results.',
              },
              {
                q: 'Do you accept insurance?',
                a: 'Yes, we accept most major insurance plans. Please contact our office to verify your specific coverage.',
              },
              {
                q: 'How long is a typical appointment?',
                a: 'Initial consultations typically last 45-60 minutes, while follow-up visits are usually 20-30 minutes.',
              },
            ].map((faq, idx) => (
              <AnimatedSection key={faq.q} animation="fadeUp" delay={idx * 0.1}>
                <div className="card-elevated p-6 rounded-2xl">
                  <h3 className="font-semibold text-foreground mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground text-sm">{faq.a}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
