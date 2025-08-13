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
      title: "A Life-Changing Emergency: When Every Second Counted",
      category: "Emergency Care",
      excerpt: "The night that taught me the true meaning of veterinary emergency medicine...",
      content: "It was 2 AM when the call came in. A golden retriever had been hit by a car, and the owners were rushing to our emergency clinic. When Max arrived, he was unconscious, his breathing shallow, and his pulse barely detectable. This was one of those moments that define why I became a veterinarian. Working alongside my incredible team, we initiated emergency protocols, stabilized his airway, and discovered internal bleeding that required immediate surgery. Four hours later, Max opened his eyes. The relief and joy on his family's faces reminded me that every difficult case, every sleepless night, and every challenging decision is worth it when we can give families more time with their beloved companions.",
      lessons: [
        "Emergency preparedness can mean the difference between life and death",
        "Team coordination is crucial in critical situations",
        "Sometimes the most rewarding cases are the most challenging ones"
      ],
      impact: "This case reinforced my commitment to emergency medicine and led me to pursue additional RECOVER certification."
    },
    {
      id: 2,
      title: "The Gentle Giant: Compassionate End-of-Life Care",
      category: "Compassionate Care",
      excerpt: "How a gentle Newfoundland taught me about dignity in final moments...",
      content: "Bear was a 12-year-old Newfoundland who had been battling cancer for months. His family had fought alongside him through chemotherapy, radiation, and countless vet visits. When the time came to discuss end-of-life care, I saw the anguish in their eyes. This wasn't about medical facts or treatment options anymore – it was about love, dignity, and saying goodbye. We spent an hour together, not rushing, allowing them to share stories about Bear's life. When they made the difficult decision for euthanasia, we ensured Bear was comfortable, surrounded by his family, and passed peacefully in their arms. The gratitude they expressed taught me that sometimes our greatest skill as veterinarians isn't in healing, but in providing comfort and dignity when healing is no longer possible.",
      lessons: [
        "Quality of life is as important as quantity",
        "Listening is often more powerful than speaking",
        "Compassionate end-of-life care is a privilege, not a burden"
      ],
      impact: "This experience led me to specialize in pet loss grief counseling and develop our clinic's compassionate care program."
    },
    {
      id: 3,
      title: "The Diagnostic Mystery: When Textbooks Aren't Enough",
      category: "Clinical Excellence",
      excerpt: "A puzzling case that challenged everything I thought I knew...",
      content: "Luna, a 5-year-old Border Collie, presented with symptoms that didn't fit any textbook description. She had been lethargic, losing weight, and showing neurological signs that seemed to come and go. Standard diagnostics were inconclusive. After weeks of investigation, multiple specialist consultations, and some creative thinking, we discovered a rare autoimmune condition affecting her nervous system. The diagnosis required thinking outside conventional approaches and collaborating with specialists across the country. Luna's recovery was gradual but complete, and she returned to her energetic, intelligent self. This case taught me that medicine is as much art as science, and that persistence, curiosity, and humility are essential tools in a veterinarian's toolkit.",
      lessons: [
        "Complex cases require patience and persistence",
        "Collaboration with specialists enhances diagnostic capabilities",
        "Never stop learning and questioning assumptions"
      ],
      impact: "This case inspired me to pursue additional training in neurology and contribute to research on rare autoimmune conditions in animals."
    }
  ];

  const journeyMilestones = [
    {
      year: "2008",
      title: "The Spark",
      description: "Volunteering at a local animal shelter, I witnessed the profound bond between humans and animals.",
      icon: Heart
    },
    {
      year: "2012",
      title: "Veterinary School",
      description: "Began my formal education, diving deep into anatomy, physiology, and the art of healing.",
      icon: BookOpen
    },
    {
      year: "2016",
      title: "First Patient",
      description: "Performing my first surgery as a new graduate - a mixture of terror and exhilaration.",
      icon: Lightbulb
    },
    {
      year: "2020",
      title: "Specialization",
      description: "Pursuing advanced training in emergency and critical care medicine.",
      icon: Heart
    },
    {
      year: "2024",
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