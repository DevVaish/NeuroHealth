import { useState, useEffect } from 'react';
import { ArrowRight, Play, Star, ChevronRight, Brain, Heart, Activity, Stethoscope, Users, Award, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import AnimatedSection from '@/components/AnimatedSection';
import Counter from '@/components/Counter';
import ThreeBackground from '@/components/ThreeBackground';
import ContactPopup from '@/components/ContactPopup';
import heroDoctor from '@/assets/hero-doctor.jpg';
import consultationImg from '@/assets/consultation.jpg';
import teamImg from '@/assets/team.jpg';

const Index = () => {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const services = [
    {
      icon: Brain,
      title: 'Nerve Care',
      description: 'Diagnosis and treatment for conditions affecting the body\'s peripheral nerves, including neuropathy.',
      number: '01',
    },
    {
      icon: Heart,
      title: 'Brain Health',
      description: 'Comprehensive services dedicated to maintaining and improving cognitive function.',
      number: '02',
    },
    {
      icon: Activity,
      title: 'Stroke Recovery',
      description: 'Critical care and ongoing rehabilitation services for patients who have experienced a stroke.',
      number: '03',
    },
    {
      icon: Stethoscope,
      title: 'Headache Clinic',
      description: 'Specialized care for chronic headaches, migraines, and other pain conditions.',
      number: '04',
    },
  ];

  const testimonials = [
    {
      name: 'Michael R.',
      text: 'I feel better than I have in years, all thanks to their commitment to my brain health.',
      rating: 5,
    },
    {
      name: 'Sarah L.',
      text: 'The team at NeuroHealth changed my life. Their expertise in treating my migraines has been life-changing.',
      rating: 5,
    },
    {
      name: 'David K.',
      text: 'After my stroke, the rehabilitation program here helped me regain my independence.',
      rating: 5,
    },
  ];

  const partners = [
    'Brooklyn Medical',
    'Waveless',
    'Milano Health',
    'Ebooks',
    'Homey Care',
    'Invert Labs',
    'Ljubljana Med',
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen hero-section overflow-hidden pt-24">
        <ThreeBackground className="opacity-40" />
        
        <div className="container-custom relative z-10 py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="order-2 lg:order-1">
              <AnimatedSection animation="fadeUp" delay={0.1}>
                <span className="text-primary font-medium text-lg">
                  I am Dr. Jonathan Cole,
                </span>
              </AnimatedSection>

              <AnimatedSection animation="fadeUp" delay={0.2}>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6 leading-tight">
                  Expert Neurology Care.{' '}
                  <span className="text-gradient">Better Brain Health</span>
                </h1>
              </AnimatedSection>

              <AnimatedSection animation="fadeUp" delay={0.3}>
                <p className="text-muted-foreground text-lg max-w-xl mb-8">
                  My expert neurology team offers advanced care for a range of conditions. We focus on accurate diagnosis and personalized treatment plans.
                </p>
              </AnimatedSection>

              <AnimatedSection animation="fadeUp" delay={0.4}>
                <div className="flex flex-wrap items-center gap-4 mb-10">
                  <Button
                    onClick={() => setIsContactOpen(true)}
                    className="btn-primary-gradient text-primary-foreground px-8 py-6 rounded-xl font-medium text-base flex items-center gap-2 group"
                  >
                    <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    Free Consultation
                    <ArrowRight className="w-5 h-5 ml-1" />
                  </Button>

                  {/* Trusted Patients */}
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-3">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="w-10 h-10 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center"
                        >
                          <Users className="w-5 h-5 text-primary" />
                        </div>
                      ))}
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Trusted by</p>
                      <p className="font-semibold text-foreground">250K+ happy patients</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              {/* Testimonial Card */}
              <AnimatedSection animation="fadeUp" delay={0.5}>
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Video Thumbnail */}
                  <div className="relative w-40 h-28 rounded-2xl overflow-hidden group cursor-pointer shrink-0">
                    <img
                      src={consultationImg}
                      alt="Medical consultation"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-foreground/30 flex items-center justify-center group-hover:bg-foreground/40 transition-colors">
                      <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                        <Play className="w-5 h-5 text-primary-foreground ml-1" />
                      </div>
                    </div>
                  </div>

                  {/* Quote */}
                  <div className="card-elevated p-4 rounded-2xl flex-1 max-w-sm">
                    <p className="text-sm text-muted-foreground italic mb-2">
                      "{testimonials[0].text}"
                    </p>
                    <p className="text-primary font-medium text-sm">
                      — {testimonials[0].name}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Right Content - Hero Image */}
            <div className="order-1 lg:order-2 relative">
              <AnimatedSection animation="scale" delay={0.2}>
                <div className="relative">
                  {/* Main Image */}
                  <div className="relative rounded-[2.5rem] overflow-hidden shadow-lg">
                    <img
                      src={heroDoctor}
                      alt="Dr. Jonathan Cole - Expert Neurologist"
                      className="w-full h-auto object-cover"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
                  </div>

                  {/* Stats Card */}
                  <div className="absolute bottom-8 left-4 sm:left-8 glass-card p-5 rounded-2xl shadow-lg max-w-[200px]">
                    <div className="text-3xl font-bold text-foreground mb-1">
                      <Counter end={97} suffix="%" />
                    </div>
                    <p className="text-primary font-medium text-sm mb-1">Trusted Patients</p>
                    <p className="text-xs text-muted-foreground">
                      satisfied with our expert neurology care.
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Marquee */}
      <section className="py-10 bg-card border-y border-border">
        <div className="text-center mb-6">
          <p className="text-primary text-sm font-medium">
            ★ Collaborating with 200+ Top Partners Worldwide ★
          </p>
        </div>
        <div className="relative overflow-hidden">
          <div className="flex gap-16 marquee">
            {[...partners, ...partners].map((partner, idx) => (
              <span
                key={idx}
                className="text-muted-foreground/50 font-medium text-xl whitespace-nowrap hover:text-foreground transition-colors cursor-default"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container-custom">
          <AnimatedSection animation="fadeUp">
            <div className="text-center mb-16">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">About Us</span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 max-w-4xl mx-auto leading-tight">
                We are a specialized neurology care center dedicated to{' '}
                <span className="text-gradient">diagnosing and treating</span> a wide range of nervous system conditions.
              </h2>
            </div>
          </AnimatedSection>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatedSection animation="fadeUp" delay={0.1}>
              <div className="card-elevated p-8 rounded-3xl text-center">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-7 h-7 text-primary" />
                </div>
                <div className="text-4xl font-bold text-foreground mb-2">
                  <Counter end={15} suffix="+" />
                </div>
                <p className="text-muted-foreground text-sm">Years Experienced</p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fadeUp" delay={0.2}>
              <div className="card-elevated p-8 rounded-3xl text-center">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Activity className="w-7 h-7 text-primary" />
                </div>
                <div className="text-4xl font-bold text-foreground mb-2">
                  <Counter end={97} suffix="%" />
                </div>
                <p className="text-muted-foreground text-sm">Patient Recovery</p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fadeUp" delay={0.3}>
              <div className="card-elevated p-8 rounded-3xl text-center">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-7 h-7 text-primary" />
                </div>
                <div className="text-4xl font-bold text-foreground mb-2">
                  <Counter end={250} suffix="K+" />
                </div>
                <p className="text-muted-foreground text-sm">Happy Patients</p>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fadeUp" delay={0.4}>
              <div className="card-elevated p-8 rounded-3xl text-center">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-7 h-7 text-primary" />
                </div>
                <div className="text-4xl font-bold text-foreground mb-2">
                  <Counter end={50} suffix="+" />
                </div>
                <p className="text-muted-foreground text-sm">Awards Won</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container-custom">
          <AnimatedSection animation="fadeUp">
            <div className="text-center mb-16">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Services</span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-4">
                Expert Care for Your Brain and Pain.
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                We are a leading Neuroscience specialty clinic dedicated to diagnosing and treating a wide spectrum of conditions.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, idx) => (
              <AnimatedSection key={service.number} animation="fadeUp" delay={idx * 0.1}>
                <Link
                  to="/services"
                  className="group card-elevated p-8 rounded-3xl block h-full"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs text-muted-foreground">
                      {service.number} / 04
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                      <service.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </Link>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection animation="fadeUp" delay={0.5}>
            <div className="text-center mt-12">
              <Link to="/services">
                <Button variant="outline" className="rounded-xl px-8 py-6 text-base font-medium group">
                  View All Services
                  <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slideLeft">
              <div className="relative">
                <img
                  src={teamImg}
                  alt="Our medical team"
                  className="rounded-3xl shadow-lg w-full"
                />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slideRight">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Team</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6">
                Meet Our Expert Neurologists
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Our team of board-certified neurologists brings decades of combined experience in treating complex neurological conditions. We stay at the forefront of medical advances to provide you with the most effective treatments available.
              </p>
              <ul className="space-y-4 mb-8">
                {['Board-certified specialists', 'Cutting-edge treatments', 'Personalized care plans', 'Compassionate approach'].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                      <ChevronRight className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/about">
                <Button className="btn-primary-gradient text-primary-foreground px-8 py-6 rounded-xl font-medium group">
                  Learn More About Us
                  <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 lg:py-28 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border border-primary-foreground rounded-full" />
          <div className="absolute bottom-20 right-20 w-60 h-60 border border-primary-foreground rounded-full" />
          <div className="absolute top-1/2 left-1/2 w-80 h-80 border border-primary-foreground rounded-full -translate-x-1/2 -translate-y-1/2" />
        </div>

        <div className="container-custom relative z-10">
          <AnimatedSection animation="fadeUp">
            <div className="text-center mb-16">
              <span className="font-medium text-sm uppercase tracking-wider opacity-80">Testimonials</span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mt-4">
                What Our Patients Say
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <AnimatedSection key={testimonial.name} animation="fadeUp" delay={idx * 0.1}>
                <div className="bg-primary-foreground/10 backdrop-blur-sm p-8 rounded-3xl border border-primary-foreground/20">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="text-primary-foreground/90 mb-6 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <p className="font-semibold">{testimonial.name}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container-custom">
          <AnimatedSection animation="scale">
            <div className="relative bg-gradient-to-br from-primary/5 via-accent to-primary/5 rounded-[3rem] p-12 lg:p-20 text-center overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

              <div className="relative z-10">
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                  Ready to Take Control of Your <span className="text-gradient">Brain Health</span>?
                </h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
                  Schedule your consultation today and take the first step towards better neurological care. Our team is here to help you.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button
                    onClick={() => setIsContactOpen(true)}
                    className="btn-primary-gradient text-primary-foreground px-8 py-6 rounded-xl font-medium text-base group"
                  >
                    Book Free Consultation
                    <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Link to="/contact">
                    <Button variant="outline" className="px-8 py-6 rounded-xl font-medium text-base">
                      Contact Us
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <ContactPopup isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
};

export default Index;
