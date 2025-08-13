import React, { useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { 
  Stethoscope, 
  Scissors, 
  Heart, 
  Brain, 
  Microscope, 
  Users,
  Download,
  Calendar,
  Award,
  BookOpen
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const Skills = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const skills = [
    {
      id: 'surgery',
      title: 'Advanced Surgery',
      icon: Scissors,
      description: 'Orthopedic, soft tissue, and minimally invasive procedures',
      details: [
        'Orthopedic surgeries (ACL repair, fracture fixation)',
        'Soft tissue procedures (tumor removal, GI surgery)',
        'Minimally invasive laparoscopic techniques',
        'Emergency surgical interventions',
        'Post-operative care and rehabilitation'
      ],
      experience: '10+ years',
      certifications: ['ACVS Certification', 'Advanced Laparoscopy']
    },
    {
      id: 'diagnostics',
      title: 'Clinical Diagnostics',
      icon: Microscope,
      description: 'Advanced imaging, laboratory analysis, and diagnostic protocols',
      details: [
        'Digital radiography and ultrasound',
        'CT and MRI interpretation',
        'Laboratory diagnostics and pathology',
        'Cardiac and respiratory evaluation',
        'Endoscopic procedures'
      ],
      experience: '12+ years',
      certifications: ['Diagnostic Imaging Certified', 'Clinical Pathology']
    },
    {
      id: 'emergency',
      title: 'Emergency & Critical Care',
      icon: Heart,
      description: 'Life-saving interventions and critical patient management',
      details: [
        'Trauma and shock management',
        'Cardiac resuscitation protocols',
        'Intensive care monitoring',
        'Pain management strategies',
        'Multi-organ system support'
      ],
      experience: '8+ years',
      certifications: ['RECOVER Initiative', 'Critical Care Specialist']
    },
    {
      id: 'communication',
      title: 'Client Relations',
      icon: Users,
      description: 'Compassionate communication and client education',
      details: [
        'Treatment plan consultation',
        'End-of-life counseling',
        'Client education programs',
        'Grief support services',
        'Multi-cultural communication'
      ],
      experience: '12+ years',
      certifications: ['Veterinary Communication Certified']
    },
    {
      id: 'research',
      title: 'Research & Innovation',
      icon: Brain,
      description: 'Contributing to veterinary science advancement',
      details: [
        'Clinical research design',
        'Data analysis and interpretation',
        'Scientific writing and publication',
        'Conference presentations',
        'Grant writing and funding'
      ],
      experience: '6+ years',
      certifications: ['Research Methods Certified']
    },
    {
      id: 'preventive',
      title: 'Preventive Medicine',
      icon: Stethoscope,
      description: 'Wellness programs and disease prevention strategies',
      details: [
        'Vaccination protocols',
        'Parasite prevention programs',
        'Nutrition counseling',
        'Dental care procedures',
        'Geriatric health management'
      ],
      experience: '12+ years',
      certifications: ['Preventive Medicine Specialist']
    }
  ];

  const timeline = [
    {
      year: '2012',
      title: 'Doctor of Veterinary Medicine',
      institution: 'Cornell University College of Veterinary Medicine',
      type: 'education'
    },
    {
      year: '2013-2014',
      title: 'Small Animal Rotating Internship',
      institution: 'Animal Medical Center, NYC',
      type: 'experience'
    },
    {
      year: '2014-2017',
      title: 'Surgery Residency',
      institution: 'University of Pennsylvania',
      type: 'experience'
    },
    {
      year: '2017',
      title: 'Board Certification in Surgery',
      institution: 'American College of Veterinary Surgeons',
      type: 'certification'
    },
    {
      year: '2018-2021',
      title: 'Senior Veterinary Surgeon',
      institution: 'Metropolitan Animal Hospital',
      type: 'experience'
    },
    {
      year: '2021-Present',
      title: 'Chief of Surgery & Research Director',
      institution: 'Advanced Veterinary Specialists',
      type: 'experience'
    }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'education': return BookOpen;
      case 'certification': return Award;
      default: return Calendar;
    }
  };

  const selectedSkillData = skills.find(s => s.id === selectedSkill);

  return (
    <section id="skills" ref={ref} className="py-20 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Skills & Experience
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive overview of my veterinary expertise, developed through 
            years of dedicated practice and continuous learning.
          </p>
          
          <div className="mt-8 flex justify-center">
            <Button variant="professional" size="lg" className="group">
              <Download className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Download Complete Resume
            </Button>
          </div>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {skills.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card-professional p-6 hover-lift cursor-pointer group perspective-1000"
                onClick={() => setSelectedSkill(skill.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 rounded-lg bg-primary/10 mr-4 group-hover:bg-primary/20 transition-colors">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{skill.title}</h3>
                    <p className="text-sm text-muted-foreground">{skill.experience}</p>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-4">{skill.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {skill.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="text-xs px-2 py-1 bg-secondary rounded-full text-secondary-foreground"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Experience Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-12"
        >
          <h3 className="text-3xl font-bold text-center mb-12">Career Journey</h3>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border transform md:-translate-x-0.5" />
            
            <div className="space-y-8">
              {timeline.map((item, index) => {
                const IconComponent = getIcon(item.type);
                const isEven = index % 2 === 0;
                
                return (
                  <motion.div
                    key={item.year}
                    initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -30 : 30 }}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                    className={`relative flex items-center ${
                      isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-primary rounded-full transform -translate-x-1.5 md:-translate-x-1.5 z-10" />
                    
                    {/* Content card */}
                    <div className={`flex-1 ml-12 md:ml-0 ${isEven ? 'md:pr-8' : 'md:pl-8'}`}>
                      <div className="card-professional p-6 hover-lift">
                        <div className="flex items-center mb-3">
                          <IconComponent className="w-5 h-5 text-primary mr-3" />
                          <span className="text-sm font-mono text-muted-foreground">{item.year}</span>
                        </div>
                        <h4 className="text-lg font-semibold mb-2">{item.title}</h4>
                        <p className="text-muted-foreground">{item.institution}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Skill Detail Modal */}
        <AnimatePresence>
          {selectedSkill && selectedSkillData && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
              onClick={() => setSelectedSkill(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="glass p-8 rounded-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center mb-6">
                  <div className="p-4 rounded-lg bg-primary/10 mr-4">
                    <selectedSkillData.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{selectedSkillData.title}</h3>
                    <p className="text-muted-foreground">{selectedSkillData.experience}</p>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-6">{selectedSkillData.description}</p>
                
                <div className="mb-6">
                  <h4 className="text-lg font-semibold mb-3">Key Areas of Expertise:</h4>
                  <ul className="space-y-2">
                    {selectedSkillData.details.map((detail, index) => (
                      <li key={index} className="flex items-start">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                        <span className="text-muted-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-lg font-semibold mb-3">Certifications:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedSkillData.certifications.map((cert) => (
                      <span
                        key={cert}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
                
                <Button
                  variant="outline"
                  onClick={() => setSelectedSkill(null)}
                  className="w-full"
                >
                  Close
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Skills;