import { useState } from 'react';
import { ArrowRight, Brain, Heart, Activity, Stethoscope, Zap, Eye, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import AnimatedSection from '@/components/AnimatedSection';
import ContactPopup from '@/components/ContactPopup';
import clinicImg from '@/assets/clinic.jpg';

const Services = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const services = [
    {
      icon: Brain,
      title: 'Nerve Care',
      description: 'Diagnosis and treatment for conditions affecting the body\'s peripheral nerves, including neuropathy, nerve compression syndromes, and autoimmune nerve disorders.',
      features: ['Nerve conduction studies', 'EMG testing', 'Pain management', 'Physical therapy referrals'],
    },
    {
      icon: Heart,
      title: 'Brain Health',
      description: 'Comprehensive services dedicated to maintaining and improving cognitive function. We offer thorough evaluations and personalized treatment plans.',
      features: ['Cognitive assessments', 'Memory care', 'Dementia treatment', 'Brain wellness programs'],
    },
    {
      icon: Activity,
      title: 'Stroke Recovery',
      description: 'Critical care and ongoing rehabilitation services for patients who have experienced a stroke. Our team provides comprehensive recovery support.',
      features: ['Acute stroke care', 'Rehabilitation programs', 'Prevention strategies', 'Follow-up monitoring'],
    },
    {
      icon: Stethoscope,
      title: 'Headache Clinic',
      description: 'Specialized care for chronic headaches, migraines, and other pain conditions. We identify triggers and develop effective treatment strategies.',
      features: ['Migraine treatment', 'Tension headache care', 'Cluster headache management', 'Botox therapy'],
    },
    {
      icon: Zap,
      title: 'Movement Disorders',
      description: 'Expert care for conditions affecting movement, including Parkinson\'s disease, tremors, dystonia, and other movement-related disorders.',
      features: ['Parkinson\'s treatment', 'Tremor management', 'Deep brain stimulation', 'Medication optimization'],
    },
    {
      icon: Eye,
      title: 'Neuro-Ophthalmology',
      description: 'Specialized care for visual problems caused by neurological conditions. We diagnose and treat complex visual and eye movement disorders.',
      features: ['Visual field testing', 'Optic nerve evaluation', 'Double vision treatment', 'Visual pathway assessment'],
    },
  ];

  const process = [
    {
      number: '01',
      title: 'Initial Consultation',
      description: 'Meet with our specialists to discuss your symptoms, medical history, and concerns.',
    },
    {
      number: '02',
      title: 'Comprehensive Evaluation',
      description: 'Undergo thorough diagnostic testing to accurately identify your condition.',
    },
    {
      number: '03',
      title: 'Personalized Treatment Plan',
      description: 'Receive a customized treatment plan tailored to your specific needs and goals.',
    },
    {
      number: '04',
      title: 'Ongoing Care & Support',
      description: 'Benefit from continuous monitoring and adjustments to optimize your outcomes.',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 hero-section">
        <div className="container-custom">
          <AnimatedSection animation="fadeUp">
            <div className="text-center max-w-4xl mx-auto">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Services</span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6 leading-tight">
                Expert Care for Your <span className="text-gradient">Brain and Pain</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                We are a leading Neuroscience specialty clinic dedicated to diagnosing and treating a wide spectrum of neurological conditions with precision and compassion.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <AnimatedSection key={service.title} animation="fadeUp" delay={idx * 0.1}>
                <div className="card-elevated p-8 rounded-3xl h-full group">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                    <service.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-foreground mb-4">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <ChevronRight className="w-4 h-4 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container-custom">
          <AnimatedSection animation="fadeUp">
            <div className="text-center mb-16">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Process</span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-4">
                How We Care for You
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                From your first visit to ongoing care, we're with you every step of the way.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((step, idx) => (
              <AnimatedSection key={step.number} animation="fadeUp" delay={idx * 0.1}>
                <div className="relative group">
                  <div className="card-elevated p-8 rounded-3xl h-full">
                    <span className="text-6xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors absolute top-4 right-4">
                      {step.number}
                    </span>
                    <h3 className="font-display text-xl font-semibold text-foreground mb-3 relative z-10">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed relative z-10">
                      {step.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slideLeft">
              <img
                src={clinicImg}
                alt="Our state-of-the-art facility"
                className="rounded-3xl shadow-lg w-full"
              />
            </AnimatedSection>

            <AnimatedSection animation="slideRight">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Facility</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6">
                State-of-the-Art Technology
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Our facility is equipped with the latest diagnostic and treatment technology. From advanced imaging systems to cutting-edge neuromodulation devices, we ensure you receive the most effective care available.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'High-resolution MRI & CT imaging',
                  'Advanced EEG monitoring systems',
                  'Nerve conduction & EMG equipment',
                  'Neuromodulation therapy devices',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                      <ChevronRight className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => setIsContactOpen(true)}
                className="btn-primary-gradient text-primary-foreground px-8 py-6 rounded-xl font-medium group"
              >
                Schedule a Visit
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-primary text-primary-foreground">
        <div className="container-custom text-center">
          <AnimatedSection animation="fadeUp">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
              Don't let neurological symptoms hold you back. Contact us today to schedule your consultation.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                onClick={() => setIsContactOpen(true)}
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8 py-6 rounded-xl font-medium text-base group"
              >
                Book Consultation
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
              <Link to="/pricing">
                <Button variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8 py-6 rounded-xl font-medium text-base">
                  View Pricing
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <ContactPopup isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
};

export default Services;
