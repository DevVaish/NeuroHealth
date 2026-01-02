import { useState } from 'react';
import { Check, ArrowRight, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimatedSection from '@/components/AnimatedSection';
import ContactPopup from '@/components/ContactPopup';

const Pricing = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  const plans = [
    {
      name: 'Basic Consultation',
      description: 'Perfect for initial evaluations and one-time consultations',
      price: { monthly: 150, annual: 135 },
      period: 'per visit',
      features: [
        'Initial consultation (45 min)',
        'Basic neurological exam',
        'Treatment recommendations',
        'Follow-up summary report',
        'Phone support',
      ],
      highlighted: false,
    },
    {
      name: 'Comprehensive Care',
      description: 'Ideal for ongoing treatment and monitoring',
      price: { monthly: 350, annual: 315 },
      period: 'per visit',
      features: [
        'Extended consultation (60 min)',
        'Complete neurological assessment',
        'Diagnostic testing coordination',
        'Personalized treatment plan',
        'Priority scheduling',
        'Direct provider messaging',
        '24/7 emergency line access',
      ],
      highlighted: true,
    },
    {
      name: 'Premium Package',
      description: 'Complete care with all services included',
      price: { monthly: 500, annual: 450 },
      period: 'per visit',
      features: [
        'All Comprehensive Care features',
        'Unlimited follow-up consultations',
        'In-house diagnostic testing',
        'Second opinion consultations',
        'Care coordinator assigned',
        'Family member consultations',
        'Annual wellness assessment',
        'VIP scheduling',
      ],
      highlighted: false,
    },
  ];

  const services = [
    { name: 'Initial Consultation', price: '$150' },
    { name: 'Follow-up Visit', price: '$100' },
    { name: 'EEG Testing', price: '$300' },
    { name: 'EMG/Nerve Conduction Study', price: '$450' },
    { name: 'MRI Interpretation', price: '$200' },
    { name: 'Cognitive Assessment', price: '$350' },
    { name: 'Botox Injection (Migraine)', price: '$500' },
    { name: 'Telemedicine Consultation', price: '$125' },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 hero-section">
        <div className="container-custom">
          <AnimatedSection animation="fadeUp">
            <div className="text-center max-w-4xl mx-auto">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Pricing</span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6 leading-tight">
                Transparent <span className="text-gradient">Pricing</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
                We believe in transparent pricing with no hidden fees. Choose the plan that best fits your healthcare needs.
              </p>

              {/* Billing Toggle */}
              <div className="inline-flex items-center gap-4 bg-secondary p-1.5 rounded-xl">
                <button
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                    billingCycle === 'monthly'
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Standard
                </button>
                <button
                  onClick={() => setBillingCycle('annual')}
                  className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                    billingCycle === 'annual'
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  With Insurance (10% off)
                </button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, idx) => (
              <AnimatedSection key={plan.name} animation="fadeUp" delay={idx * 0.1}>
                <div
                  className={`relative rounded-3xl p-8 h-full flex flex-col ${
                    plan.highlighted
                      ? 'bg-primary text-primary-foreground'
                      : 'card-elevated'
                  }`}
                >
                  {plan.highlighted && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-foreground px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </div>
                  )}

                  <div className="mb-6">
                    <h3 className="font-display text-2xl font-semibold mb-2">
                      {plan.name}
                    </h3>
                    <p className={`text-sm ${plan.highlighted ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                      {plan.description}
                    </p>
                  </div>

                  <div className="mb-8">
                    <span className="text-4xl font-bold">
                      ${plan.price[billingCycle]}
                    </span>
                    <span className={`text-sm ${plan.highlighted ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
                      {' '}{plan.period}
                    </span>
                  </div>

                  <ul className="space-y-3 mb-8 flex-grow">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          plan.highlighted ? 'bg-primary-foreground/20' : 'bg-primary/10'
                        }`}>
                          <Check className={`w-3 h-3 ${plan.highlighted ? 'text-primary-foreground' : 'text-primary'}`} />
                        </div>
                        <span className={`text-sm ${plan.highlighted ? 'text-primary-foreground/90' : 'text-muted-foreground'}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={() => setIsContactOpen(true)}
                    className={`w-full py-6 rounded-xl font-medium ${
                      plan.highlighted
                        ? 'bg-primary-foreground text-primary hover:bg-primary-foreground/90'
                        : 'btn-primary-gradient text-primary-foreground'
                    }`}
                  >
                    Get Started
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Individual Services */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container-custom">
          <AnimatedSection animation="fadeUp">
            <div className="text-center mb-16">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Individual Services</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-4">
                À La Carte Services
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Need a specific service? Here's our pricing for individual treatments and tests.
              </p>
            </div>
          </AnimatedSection>

          <div className="max-w-3xl mx-auto">
            <div className="card-elevated rounded-3xl overflow-hidden">
              {services.map((service, idx) => (
                <AnimatedSection key={service.name} animation="fadeUp" delay={idx * 0.05}>
                  <div className={`flex items-center justify-between p-5 ${
                    idx !== services.length - 1 ? 'border-b border-border' : ''
                  }`}>
                    <span className="text-foreground font-medium">{service.name}</span>
                    <span className="text-primary font-semibold">{service.price}</span>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Insurance Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slideLeft">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Insurance</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6">
                We Accept Most Insurance Plans
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                We work with a wide range of insurance providers to make quality neurological care accessible. Our billing team will help verify your coverage and explain any out-of-pocket costs before your visit.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {['Blue Cross Blue Shield', 'Aetna', 'Cigna', 'United Healthcare', 'Medicare', 'Medicaid', 'Humana', 'Oxford'].map((insurance) => (
                  <div key={insurance} className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-primary" />
                    <span className="text-foreground text-sm">{insurance}</span>
                  </div>
                ))}
              </div>
              <Button
                onClick={() => setIsContactOpen(true)}
                className="btn-primary-gradient text-primary-foreground px-8 py-6 rounded-xl font-medium group"
              >
                Verify Your Coverage
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </AnimatedSection>

            <AnimatedSection animation="slideRight">
              <div className="card-elevated p-8 rounded-3xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <HelpCircle className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    Payment Options
                  </h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  Don't have insurance? We offer flexible payment options:
                </p>
                <ul className="space-y-4">
                  {[
                    'Self-pay discounts available',
                    'Payment plans for larger procedures',
                    'HSA/FSA accepted',
                    'Credit cards accepted',
                    'CareCredit financing available',
                  ].map((option) => (
                    <li key={option} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                        <Check className="w-4 h-4 text-primary-foreground" />
                      </div>
                      <span className="text-foreground">{option}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-primary text-primary-foreground">
        <div className="container-custom text-center">
          <AnimatedSection animation="fadeUp">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Questions About Pricing?
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
              Our team is happy to discuss pricing options and help you understand your coverage. Contact us today.
            </p>
            <Button
              onClick={() => setIsContactOpen(true)}
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8 py-6 rounded-xl font-medium text-base group"
            >
              Contact Us
              <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </AnimatedSection>
        </div>
      </section>

      <ContactPopup isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
};

export default Pricing;
