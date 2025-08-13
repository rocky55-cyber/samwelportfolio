import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Award, Calendar, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Certifications = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const certifications = [
    {
      id: 1,
      title: "RECOVER Initiative Certification",
      issuer: "Veterinary Emergency and Critical Care Society",
      date: "2023",
      type: "Emergency Medicine",
      description: "Advanced cardiac life support and emergency protocols for veterinary patients",
      skills: ["CPR protocols", "Advanced airway management", "Emergency drug administration"],
      image: "/placeholder.svg"
    },
    {
      id: 2,
      title: "Advanced Diagnostic Imaging",
      issuer: "American College of Veterinary Radiology",
      date: "2022",
      type: "Diagnostics",
      description: "Comprehensive training in CT, MRI, and ultrasound interpretation",
      skills: ["Cross-sectional anatomy", "Contrast protocols", "Image analysis"],
      image: "/placeholder.svg"
    },
    {
      id: 3,
      title: "Veterinary Communication Excellence",
      issuer: "International Association for Healthcare Communication",
      date: "2023",
      type: "Communication",
      description: "Advanced client communication and grief counseling certification",
      skills: ["Difficult conversations", "Empathetic communication", "Grief support"],
      image: "/placeholder.svg"
    },
    {
      id: 4,
      title: "Surgical Excellence Program",
      issuer: "American College of Veterinary Surgeons",
      date: "2021",
      type: "Surgery",
      description: "Advanced surgical techniques and minimally invasive procedures",
      skills: ["Laparoscopic surgery", "Orthopedic procedures", "Soft tissue surgery"],
      image: "/placeholder.svg"
    },
    {
      id: 5,
      title: "Clinical Research Methods",
      issuer: "Veterinary Clinical Research Society",
      date: "2020",
      type: "Research",
      description: "Evidence-based medicine and clinical trial methodology",
      skills: ["Study design", "Statistical analysis", "Scientific writing"],
      image: "/placeholder.svg"
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % certifications.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + certifications.length) % certifications.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section id="certifications" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Professional Certifications
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Continuous learning and professional development through advanced certifications 
            and specialized training programs.
          </p>
        </motion.div>

        <div className="relative max-w-6xl mx-auto">
          {/* Main Certification Display */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="glass p-8 rounded-2xl mb-8"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Award className="w-8 h-8 text-primary" />
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                    {certifications[currentIndex].type}
                  </span>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-bold mb-2 text-foreground">
                  {certifications[currentIndex].title}
                </h3>
                
                <p className="text-lg text-muted-foreground mb-3">
                  {certifications[currentIndex].issuer}
                </p>
                
                <div className="flex items-center gap-2 mb-6">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-muted-foreground">
                    Certified in {certifications[currentIndex].date}
                  </span>
                </div>
                
                <p className="text-foreground mb-6">
                  {certifications[currentIndex].description}
                </p>
                
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 text-foreground">Key Skills Acquired:</h4>
                  <div className="flex flex-wrap gap-2">
                    {certifications[currentIndex].skills.map((skill, index) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
                
                <Button variant="outline" className="group">
                  View Certificate
                  <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
              
              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative overflow-hidden rounded-xl aspect-square bg-card border border-border"
                >
                  <img
                    src={certifications[currentIndex].image}
                    alt={certifications[currentIndex].title}
                    className="w-full h-full object-cover grayscale"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mb-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="hover:scale-110 transition-transform"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            
            <div className="flex space-x-2">
              {certifications.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-primary scale-125'
                      : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                />
              ))}
            </div>
            
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="hover:scale-110 transition-transform"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Certification Grid Overview */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {certifications.map((cert, index) => (
              <motion.button
                key={cert.id}
                onClick={() => goToSlide(index)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`p-4 rounded-xl border transition-all ${
                  index === currentIndex
                    ? 'border-primary bg-primary/10'
                    : 'border-border bg-card hover:border-primary/50'
                }`}
              >
                <div className="text-center">
                  <Award className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <h4 className="font-semibold text-sm mb-1 text-foreground">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-muted-foreground">{cert.date}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;