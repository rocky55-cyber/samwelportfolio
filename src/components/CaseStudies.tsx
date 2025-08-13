import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Download, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import surgeryImage from '@/assets/case-surgery.jpg';
import dermatologyImage from '@/assets/case-dermatology.jpg';

const CaseStudies = () => {
  const [selectedCase, setSelectedCase] = useState<string | null>(null);
  const [currentImage, setCurrentImage] = useState(0);

  const cases = [
    {
      id: 'orthopedic-surgery',
      title: 'Complex Orthopedic Surgery',
      subtitle: 'Tibial Plateau Leveling Osteotomy (TPLO)',
      category: 'Surgery',
      patient: 'Max - Golden Retriever, 6 years',
      image: surgeryImage,
      description: 'Successful TPLO procedure for cranial cruciate ligament rupture with post-operative rehabilitation protocol.',
      challenge: 'Complex bilateral cruciate ligament rupture in an active working dog requiring surgical intervention to restore mobility and prevent arthritis progression.',
      approach: [
        'Comprehensive pre-operative assessment including radiographs and gait analysis',
        'Bilateral TPLO procedure using advanced surgical techniques',
        'Implementation of custom rehabilitation protocol',
        'Long-term monitoring and follow-up care'
      ],
      outcome: 'Complete recovery with full return to working activities within 12 weeks. No complications observed at 2-year follow-up.',
      techniques: ['TPLO Surgery', 'Advanced Imaging', 'Rehabilitation Medicine'],
      duration: '6 months treatment',
      success: '100% mobility restoration',
      images: [surgeryImage, surgeryImage, surgeryImage]
    },
    {
      id: 'dermatology-case',
      title: 'Chronic Dermatology Case',
      subtitle: 'Autoimmune Skin Condition Treatment',
      category: 'Dermatology',
      patient: 'Luna - Siberian Husky, 4 years',
      image: dermatologyImage,
      description: 'Comprehensive treatment of pemphigus foliaceus with immunosuppressive therapy and ongoing management.',
      challenge: 'Severe autoimmune skin condition causing widespread lesions and significant discomfort, requiring long-term management strategy.',
      approach: [
        'Histopathological diagnosis confirmation',
        'Customized immunosuppressive protocol',
        'Regular monitoring and adjustment of treatment',
        'Owner education for long-term care'
      ],
      outcome: 'Significant improvement in skin condition with 90% reduction in lesions. Successful long-term management achieved.',
      techniques: ['Immunosuppressive Therapy', 'Histopathology', 'Dermatological Assessment'],
      duration: '18 months ongoing',
      success: '90% lesion reduction',
      images: [dermatologyImage, dermatologyImage, dermatologyImage]
    },
    {
      id: 'emergency-care',
      title: 'Emergency Critical Care',
      subtitle: 'Gastric Dilatation-Volvulus (GDV)',
      category: 'Emergency',
      patient: 'Thor - Great Dane, 3 years',
      image: surgeryImage,
      description: 'Life-saving emergency surgery for gastric torsion with successful post-operative recovery.',
      challenge: 'Acute GDV presentation requiring immediate surgical intervention to prevent fatal complications.',
      approach: [
        'Rapid stabilization and diagnostics',
        'Emergency gastropexy procedure',
        'Intensive post-operative monitoring',
        'Preventive measures counseling'
      ],
      outcome: 'Complete recovery with no recurrence. Patient returned to normal activity within 4 weeks.',
      techniques: ['Emergency Surgery', 'Critical Care', 'Gastropexy'],
      duration: '2 weeks intensive care',
      success: '100% survival rate',
      images: [surgeryImage, surgeryImage, surgeryImage]
    },
    {
      id: 'exotic-medicine',
      title: 'Exotic Animal Medicine',
      subtitle: 'Avian Respiratory Surgery',
      category: 'Exotic',
      patient: 'Echo - African Grey Parrot, 8 years',
      image: dermatologyImage,
      description: 'Microsurgical removal of air sac granuloma in an African Grey Parrot.',
      challenge: 'Delicate respiratory surgery in an exotic species requiring specialized techniques and equipment.',
      approach: [
        'Advanced imaging for surgical planning',
        'Microsurgical techniques',
        'Specialized anesthesia protocols',
        'Species-specific post-operative care'
      ],
      outcome: 'Successful granuloma removal with full respiratory function recovery. No complications at 6-month follow-up.',
      techniques: ['Microsurgery', 'Exotic Anesthesia', 'Avian Medicine'],
      duration: '4 weeks recovery',
      success: '100% respiratory recovery',
      images: [dermatologyImage, dermatologyImage, dermatologyImage]
    }
  ];

  const selectedCaseData = cases.find(c => c.id === selectedCase);

  return (
    <section id="cases" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Case Studies
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Detailed documentation of complex veterinary cases showcasing advanced 
            treatment approaches and successful outcomes across multiple specialties.
          </p>
        </motion.div>

        {/* Cases Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {cases.map((caseItem, index) => (
            <motion.div
              key={caseItem.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
              onClick={() => setSelectedCase(caseItem.id)}
            >
              <div className="card-professional overflow-hidden hover-lift">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={caseItem.image}
                    alt={caseItem.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full">
                      {caseItem.category}
                    </span>
                  </div>

                  {/* View Button */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="glass" size="icon">
                      <Eye className="w-5 h-5" />
                    </Button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{caseItem.title}</h3>
                  <p className="text-muted-foreground mb-3">{caseItem.subtitle}</p>
                  <p className="text-sm text-muted-foreground mb-4">{caseItem.patient}</p>
                  <p className="text-muted-foreground mb-4 line-clamp-2">{caseItem.description}</p>
                  
                  {/* Stats */}
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">{caseItem.duration}</span>
                    <span className="text-primary font-medium">{caseItem.success}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Case Detail Modal */}
        <AnimatePresence>
          {selectedCase && selectedCaseData && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/90 backdrop-blur-sm z-50 flex items-center justify-center p-6"
              onClick={() => setSelectedCase(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="glass rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="flex justify-between items-start p-6 border-b border-border">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full">
                        {selectedCaseData.category}
                      </span>
                      <span className="text-sm text-muted-foreground">{selectedCaseData.patient}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-1">{selectedCaseData.title}</h3>
                    <p className="text-muted-foreground">{selectedCaseData.subtitle}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedCase(null)}
                  >
                    <X className="w-6 h-6" />
                  </Button>
                </div>

                <div className="p-6">
                  {/* Image Gallery */}
                  <div className="mb-8">
                    <div className="relative h-80 rounded-lg overflow-hidden mb-4">
                      <img
                        src={selectedCaseData.images[currentImage]}
                        alt={`${selectedCaseData.title} - Image ${currentImage + 1}`}
                        className="w-full h-full object-cover grayscale"
                      />
                      
                      {/* Image Navigation */}
                      {selectedCaseData.images.length > 1 && (
                        <>
                          <Button
                            variant="glass"
                            size="icon"
                            className="absolute left-4 top-1/2 -translate-y-1/2"
                            onClick={() => setCurrentImage(prev => 
                              prev === 0 ? selectedCaseData.images.length - 1 : prev - 1
                            )}
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </Button>
                          <Button
                            variant="glass"
                            size="icon"
                            className="absolute right-4 top-1/2 -translate-y-1/2"
                            onClick={() => setCurrentImage(prev => 
                              prev === selectedCaseData.images.length - 1 ? 0 : prev + 1
                            )}
                          >
                            <ChevronRight className="w-5 h-5" />
                          </Button>
                        </>
                      )}
                    </div>

                    {/* Image Thumbnails */}
                    {selectedCaseData.images.length > 1 && (
                      <div className="flex gap-2 justify-center">
                        {selectedCaseData.images.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentImage(index)}
                            className={`w-3 h-3 rounded-full transition-colors ${
                              index === currentImage ? 'bg-primary' : 'bg-border'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Content Grid */}
                  <div className="grid lg:grid-cols-2 gap-8">
                    {/* Left Column */}
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-lg font-semibold mb-3">Challenge</h4>
                        <p className="text-muted-foreground">{selectedCaseData.challenge}</p>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold mb-3">Treatment Approach</h4>
                        <ul className="space-y-2">
                          {selectedCaseData.approach.map((step, index) => (
                            <li key={index} className="flex items-start">
                              <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                              <span className="text-muted-foreground">{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-lg font-semibold mb-3">Outcome</h4>
                        <p className="text-muted-foreground">{selectedCaseData.outcome}</p>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold mb-3">Techniques Used</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedCaseData.techniques.map((technique) => (
                            <span
                              key={technique}
                              className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm"
                            >
                              {technique}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Stats Cards */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="card-professional p-4 text-center">
                          <div className="text-2xl font-bold text-primary mb-1">
                            {selectedCaseData.duration.split(' ')[0]}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {selectedCaseData.duration.split(' ').slice(1).join(' ')}
                          </div>
                        </div>
                        <div className="card-professional p-4 text-center">
                          <div className="text-2xl font-bold text-primary mb-1">
                            {selectedCaseData.success.split(' ')[0]}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {selectedCaseData.success.split(' ').slice(1).join(' ')}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Download Button */}
                  <div className="mt-8 text-center">
                    <Button variant="professional" size="lg" className="group">
                      <Download className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                      Download Case Summary PDF
                    </Button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default CaseStudies;