import { ArrowRight, Award, Users, Clock, Heart, CheckCircle, Brain, Lightbulb, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import AnimatedSection from '@/components/AnimatedSection';
import Counter from '@/components/Counter';
import teamImg from '@/assets/team.jpg';
import clinicImg from '@/assets/clinic.jpg';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Compassionate Care',
      description: 'We treat every patient with empathy, understanding, and respect, recognizing the unique challenges they face.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We continuously adopt the latest advancements in neurological care to provide cutting-edge treatments.',
    },
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for the highest standards in everything we do, from diagnosis to treatment and follow-up care.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'We work together as a team and with our patients to achieve the best possible outcomes.',
    },
  ];

  const milestones = [
    { year: '2008', title: 'Founded', description: 'NeuroHealth was established with a vision to provide exceptional neurological care.' },
    { year: '2012', title: 'First Expansion', description: 'Opened our second location and expanded our team of specialists.' },
    { year: '2016', title: 'Research Center', description: 'Launched our dedicated research center for neurological studies.' },
    { year: '2020', title: '100K Patients', description: 'Celebrated helping over 100,000 patients recover and thrive.' },
    { year: '2024', title: 'Global Recognition', description: 'Recognized as one of the top neurology centers in the country.' },
  ];

  const team = [
    {
      name: 'Dr. Jonathan Cole',
      role: 'Lead Neurologist',
      specialty: 'Movement Disorders',
    },
    {
      name: 'Dr. Sarah Mitchell',
      role: 'Senior Neurologist',
      specialty: 'Stroke Recovery',
    },
    {
      name: 'Dr. Michael Chen',
      role: 'Neurologist',
      specialty: 'Headache & Migraine',
    },
    {
      name: 'Dr. Emily Roberts',
      role: 'Neurologist',
      specialty: 'Memory Care',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 hero-section">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="fadeUp">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">About Us</span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6 leading-tight">
                Dedicated to Your <span className="text-gradient">Brain Health</span>
              </h1>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                NeuroHealth is a specialized neurology care center dedicated to diagnosing and treating a wide range of nervous system conditions. Our expert team combines cutting-edge technology with compassionate care to help you achieve optimal brain health.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/services">
                  <Button className="btn-primary-gradient text-primary-foreground px-8 py-6 rounded-xl font-medium group">
                    Our Services
                    <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" className="px-8 py-6 rounded-xl font-medium">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="scale" delay={0.2}>
              <div className="relative">
                <img
                  src={teamImg}
                  alt="Our medical team"
                  className="rounded-3xl shadow-lg w-full"
                />
                <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card border-y border-border">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatedSection animation="fadeUp">
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-foreground mb-2">
                  <Counter end={15} suffix="+" />
                </div>
                <p className="text-muted-foreground">Years Experience</p>
              </div>
            </AnimatedSection>
            <AnimatedSection animation="fadeUp" delay={0.1}>
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-foreground mb-2">
                  <Counter end={250} suffix="K+" />
                </div>
                <p className="text-muted-foreground">Patients Treated</p>
              </div>
            </AnimatedSection>
            <AnimatedSection animation="fadeUp" delay={0.2}>
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-foreground mb-2">
                  <Counter end={50} suffix="+" />
                </div>
                <p className="text-muted-foreground">Specialists</p>
              </div>
            </AnimatedSection>
            <AnimatedSection animation="fadeUp" delay={0.3}>
              <div className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-foreground mb-2">
                  <Counter end={97} suffix="%" />
                </div>
                <p className="text-muted-foreground">Success Rate</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slideLeft">
              <img
                src={clinicImg}
                alt="Our modern clinic"
                className="rounded-3xl shadow-lg w-full"
              />
            </AnimatedSection>

            <AnimatedSection animation="slideRight">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Mission</span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-4 mb-6">
                Transforming Lives Through Expert Neurological Care
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Our mission is to provide exceptional neurological care that transforms lives. We believe in treating the whole person, not just the symptoms, and work closely with each patient to develop personalized treatment plans.
              </p>
              <ul className="space-y-4">
                {[
                  'State-of-the-art diagnostic equipment',
                  'Evidence-based treatment protocols',
                  'Multidisciplinary care approach',
                  'Ongoing research and innovation',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container-custom">
          <AnimatedSection animation="fadeUp">
            <div className="text-center mb-16">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Values</span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4">
                What Guides Us Every Day
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => (
              <AnimatedSection key={value.title} animation="fadeUp" delay={idx * 0.1}>
                <div className="card-elevated p-8 rounded-3xl h-full">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container-custom">
          <AnimatedSection animation="fadeUp">
            <div className="text-center mb-16">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Journey</span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4">
                Milestones Along the Way
              </h2>
            </div>
          </AnimatedSection>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border hidden lg:block" />

            <div className="space-y-12">
              {milestones.map((milestone, idx) => (
                <AnimatedSection
                  key={milestone.year}
                  animation={idx % 2 === 0 ? 'slideLeft' : 'slideRight'}
                  delay={idx * 0.1}
                >
                  <div className={`lg:flex items-center gap-8 ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                    <div className={`flex-1 ${idx % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                      <div className="card-elevated p-6 rounded-2xl inline-block">
                        <span className="text-primary font-bold text-2xl">{milestone.year}</span>
                        <h3 className="font-display text-xl font-semibold text-foreground mt-2 mb-2">
                          {milestone.title}
                        </h3>
                        <p className="text-muted-foreground text-sm">
                          {milestone.description}
                        </p>
                      </div>
                    </div>
                    <div className="hidden lg:flex w-12 h-12 rounded-full bg-primary items-center justify-center shrink-0 z-10">
                      <Brain className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div className="flex-1" />
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 lg:py-28 bg-secondary">
        <div className="container-custom">
          <AnimatedSection animation="fadeUp">
            <div className="text-center mb-16">
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Team</span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-4 mb-4">
                Meet Our Specialists
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Our team of board-certified neurologists brings decades of combined experience.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, idx) => (
              <AnimatedSection key={member.name} animation="fadeUp" delay={idx * 0.1}>
                <div className="card-elevated p-6 rounded-3xl text-center group">
                  <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors duration-300">
                    <Users className="w-12 h-12 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary text-sm font-medium mb-2">{member.role}</p>
                  <p className="text-muted-foreground text-sm">{member.specialty}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-primary text-primary-foreground">
        <div className="container-custom text-center">
          <AnimatedSection animation="fadeUp">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-8">
              Take the first step towards better neurological health. Our team is ready to help you.
            </p>
            <Link to="/contact">
              <Button className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8 py-6 rounded-xl font-medium text-base group">
                Schedule Consultation
                <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};

export default About;
