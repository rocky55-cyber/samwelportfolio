import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Heart, Lightbulb, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Reflections = () => {
  const [expandedReflection, setExpandedReflection] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState('journey');

  const reflections = [
    {
      id: 1,
      title: "Managing an Outbreak of Infectious Bronchitis in a Broiler Breeder Flock",
      category: "Emergency Care",
      excerpt: "The night that taught me the true meaning of veterinary emergency medicine...",
      content: " In December 2024, as a Veterinarian at Backbone Tz Ltd, I addressed a 3% daily mortality spike in a 5,000-bird broiler breeder flock showing respiratory symptoms.",
      lessons: [
        "Rapid diagnosis, biosecurity, and staff training are critical for outbreak control"
      ],
      impact: "Confirmed Infectious Bronchitis Virus; reduced mortality to 0.8% in five days, contained the outbreak, but egg production dropped 12%."
    },
    {
      id: 2,
      title: "Surgical Intervention for a Ruptured Oviduct in a Broiler Breeder",
      category: "Compassionate Care",
      excerpt: "How a gentle Newfoundland taught me about dignity in final moments...",
      content: "In June 2024, during my field attachment at Baklina Animal Care, I performed surgery on a broiler breeder hen with a ruptured oviduct causing abdominal swelling.",
      lessons: [
        " Quick decision-making and resource adaptation are vital in emergencies; preventive measures enhance flock health.",
        
      ],
      impact: " The hen recovered, resumed laying eggs in three weeks, and farm adopted dietary changes, reducing oviduct issues by 10%."
    },
    {
      id: 3,
      title: "Supervising Installation of Broiler Breeder Cages",
      category: "Leadership",
      excerpt: ": Planned installation, conducted quality checks, adjusted cage designs, and mitigated weather delays with indoor prioritization",
      content: " In January 2025, as Farm Installation Supervisor at Backbone Tz Ltd, I led the setup of 500 broiler breeder cages, ensuring welfare and biosecurity compliance.",
      lessons: [
        "Effective planning and communication ensure project success; welfare-focused infrastructure boosts flock performance.",
        
      ],
      impact: "Completed on schedule, improved flock survival by 5%, and saved 8% on material costs through careful sourcing."
    }
  ];

  const journeyMilestones = [
    {
      year: "2016",
      title: "The Spark",
      description: "Volunteering at a local animal shelter, I witnessed the profound bond between humans and animals.",
      icon: Heart
    },
    {
      year: "2019",
      title: "Veterinary School",
      description: "Began my formal education, diving deep into anatomy, physiology, and the art of healing.",
      icon: BookOpen
    },
    {
      year: "2024",
      title: "First Patient",
      description: "Performing my first surgery as a new graduate - a mixture of terror and exhilaration.",
      icon: Lightbulb
    },
    {
      year: "2024",
      title: "Specialization",
      description: "Pursuing advanced training in emergency and critical care medicine.",
      icon: Heart
    },
    {
      year: "2025",
      title: "Continuous Growth",
      description: "Every day brings new challenges and opportunities to make a difference.",
      icon: Lightbulb
    }
  ];

  const toggleReflection = (id: number) => {
    setExpandedReflection(expandedReflection === id ? null : id);
  };

  return (
    <section id="reflections" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Reflections & Journey
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Every case teaches us something new. These are the stories that have shaped 
            my approach to veterinary medicine and deepened my commitment to animal care.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="glass rounded-full p-1">
            <Button
              variant={activeTab === 'journey' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('journey')}
              className="rounded-full px-6"
            >
              My Journey
            </Button>
            <Button
              variant={activeTab === 'cases' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('cases')}
              className="rounded-full px-6"
            >
              Case Reflections
            </Button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'journey' && (
            <motion.div
              key="journey"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="max-w-4xl mx-auto"
            >
              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent" />
                
                {journeyMilestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="relative flex items-start mb-12 group"
                  >
                    {/* Timeline dot */}
                    <div className="relative z-10 flex items-center justify-center w-16 h-16 bg-primary rounded-full mr-8 group-hover:scale-110 transition-transform">
                      <milestone.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 glass p-6 rounded-xl group-hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-4 mb-3">
                        <span className="text-2xl font-bold text-primary">{milestone.year}</span>
                        <h3 className="text-xl font-semibold text-foreground">{milestone.title}</h3>
                      </div>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'cases' && (
            <motion.div
              key="cases"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto space-y-6"
            >
              {reflections.map((reflection, index) => (
                <motion.div
                  key={reflection.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => toggleReflection(reflection.id)}
                    className="w-full p-6 text-left hover:bg-secondary/50 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                            {reflection.category}
                          </span>
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-foreground">
                          {reflection.title}
                        </h3>
                        <p className="text-muted-foreground">{reflection.excerpt}</p>
                      </div>
                      <motion.div
                        animate={{ rotate: expandedReflection === reflection.id ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="w-6 h-6 text-muted-foreground" />
                      </motion.div>
                    </div>
                  </button>

                  <AnimatePresence>
                    {expandedReflection === reflection.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 border-t border-border">
                          <div className="pt-6 space-y-6">
                            <p className="text-foreground leading-relaxed">
                              {reflection.content}
                            </p>
                            
                            <div>
                              <h4 className="font-semibold mb-3 text-foreground">Lessons Learned:</h4>
                              <ul className="space-y-2">
                                {reflection.lessons.map((lesson, lessonIndex) => (
                                  <motion.li
                                    key={lessonIndex}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: lessonIndex * 0.1 }}
                                    className="flex items-start gap-3 text-muted-foreground"
                                  >
                                    <Lightbulb className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                    {lesson}
                                  </motion.li>
                                ))}
                              </ul>
                            </div>
                            
                            <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                              <h4 className="font-semibold mb-2 text-foreground">Impact on Practice:</h4>
                              <p className="text-muted-foreground">{reflection.impact}</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Reflections;