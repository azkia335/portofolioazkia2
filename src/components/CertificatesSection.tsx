import { motion } from 'framer-motion';
import { Award, ExternalLink, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ISQO from '@/components/assets/certificates/ISQO.jpg';
import PSI from '@/components/assets/certificates/PSI.jpg';
import OSI from '@/components/assets/certificates/OSI.jpg';




const certificates = [
  {
    title: 'International Science Qualification Olympiad 2025',
    issuer: 'EduExpo x ILTI',
    date: '2025',
    description: 'Finalist bidang Bahasa Inggris dengan nilai B+',
    image: ISQO ,
    link: 'ISQO' , // ✅ FIX
  },
  {
    title: 'Pesta Sains Indonesia (PSI) 2024',
    issuer: 'POSI',
    date: '2024',
    description: 'Peserta bidang Bahasa Inggris dengan nilai A+',
    image: PSI,
    link:  'PSI' , // ✅ FIX
  },
  {
    title: 'Olimpiade Sains Indonesia (OSI) 2024',
    issuer: 'POSI',
    date: '2024',
    description: 'Peserta bidang Bahasa Inggris dengan nilai A+',
    image: OSI ,
    link: 'OSI' , // ✅ FIX
  },
];

export default function CertificatesSection() {
  return (
    <section id="certificates" className="py-20 md:py-32">
      <div className="container mx-auto px-4">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium mb-2 block">
            Prestasi Saya
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Sertifikat & Prestasi
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full glass rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 overflow-hidden">
                
                {/* IMAGE */}
                <div className="h-40 overflow-hidden">
                  <img
                    src={cert.image}
                   
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-5 space-y-3">
                  
                  <div className="flex items-start gap-2">
                    <Award className="h-5 w-5 text-primary mt-0.5" />
                    <h3 className="font-display text-lg font-bold group-hover:text-primary transition-colors">
                      {cert.title}
                    </h3>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    {cert.issuer}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{cert.date}</span>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    {cert.description}
                  </p>

                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full mt-2"
                    asChild
                  >
                    <a href={cert.link} target="_blank">
                      <ExternalLink className="h-4 w-4 mr-1" />
                      Lihat Sertifikat
                    </a>
                  </Button>

                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}