import React from 'react';
import { motion, useInView } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { Award, Heart, Microscope, Users } from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import vetPortrait from '@/assets/vet-portrait.jpg';

const About = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  const skillsData = [
    { skill: 'Surgery', value: 95, fullMark: 100 },
    { skill: 'Diagnostics', value: 92, fullMark: 100 },
    { skill: 'Emergency Care', value: 88, fullMark: 100 },
    { skill: 'Client Communication', value: 96, fullMark: 100 },
    { skill: 'Research', value: 85, fullMark: 100 },
    { skill: 'Leadership', value: 90, fullMark: 100 },
  ];

  const chartConfig = {
    value: {
      label: 'Proficiency',
      color: 'hsl(var(--primary))',
    },
  };

  const achievements = [
    {
      icon: Award,
      title: '500+ Successful Surgeries',
      description: 'Complex orthopedic and soft tissue procedures',
    },
    {
      icon: Heart,
      title: '98% Client Satisfaction',
      description: 'Consistently rated for compassionate care',
    },
    {
      icon: Microscope,
      title: '15+ Research Publications',
      description: 'Contributing to veterinary medical knowledge',
    },
    {
      icon: Users,
      title: '50+ Students Mentored',
      description: 'Training the next generation of veterinarians',
    },
  ];

  return (
    <section id="about" ref={ref} className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image and Stats */}
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative w-87 h-87 mx-auto lg:mx-0">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 blur-xl"
                />
                <motion.img
                  src={vetPortrait}
                  alt="Dr. Samwel J. Nyabasoba"
                  className=" w-full h-full  object-cover transition-all duration-500 shadow-strong"
                  initial={{ scale: 1.1, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : { scale: 1.1, opacity: 0 }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
            </motion.div>

            {/* Skills Radar Chart */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-background rounded-xl p-6 shadow-medium"
            >
              <h3 className="text-xl font-semibold mb-4 text-center">Professional Expertise</h3>
              <ChartContainer config={chartConfig} className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={skillsData}>
                    <PolarGrid gridType="polygon" />
                    <PolarAngleAxis
                      dataKey="skill"
                      className="text-sm fill-muted-foreground"
                    />
                    <Radar
                      dataKey="value"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary))"
                      fillOpacity={0.1}
                      strokeWidth={2}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </RadarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </motion.div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                About Me
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="animate-fade-in"
                >
                  Enthusiastic and results-driven veterinary professional with robust academic training
                  and hands-on experience in poultry systems, animal health management, diagnostics, and surgical procedures.
                  Currently serving as a veterinarian and broiler breeder supervisor at Backbone Tz Ltd.
                  Adept in field installations, animal health consultancy, and high-level leadership.
                </motion.p>
                
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="animate-fade-in"
                >
                   Strong interpersonal and analytical skills with a commitment to continuous learning and excellence in veterinary practice.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="animate-fade-in"
                >
                  I believe in the profound bond between humans and animals, and I'm committed 
                  to preserving and strengthening that connection through excellence in 
                  veterinary practice.
                </motion.p>
              </div>
            </motion.div>

            {/* Achievement Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="card-professional p-6 hover-lift group"
                >
                  <achievement.icon className="w-8 h-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                  <h4 className="font-semibold mb-2">{achievement.title}</h4>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </motion.div>
              ))}
            </div>

            {/* Philosophy Quote */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="glass p-6 rounded-xl border-l-4 border-primary"
            >
              <blockquote className="text-lg italic text-muted-foreground">
                "Every animal deserves our very best—from the smallest companion to the 
                mightiest creature. Our responsibility extends beyond treatment to advocacy, 
                education, and unwavering compassion."
              </blockquote>
              <footer className="mt-4 text-sm font-medium">
                — Dr. Samwel J. Nyabasoba
    
              </footer>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

