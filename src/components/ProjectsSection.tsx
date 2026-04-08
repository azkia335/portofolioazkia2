import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, Play, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const projects = [
  {
    title: 'Website Kelas X IPS',
    description: 'Website informasi kelas berisi jadwal, pengumuman, dan galeri kegiatan.',
    detail:
      'Project ini dibuat untuk membantu siswa kelas X IPS dalam mengakses informasi penting seperti jadwal pelajaran, tugas, dan dokumentasi kegiatan kelas.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    image: '🏫',
    github: '#',
    demo: '#',
  },
  {
    title: 'Aplikasi Jadwal Pelajaran',
    description: 'Aplikasi untuk mengatur jadwal sekolah agar lebih rapi.',
    detail:
      'Aplikasi ini membantu siswa mengatur jadwal harian agar tidak bentrok dan lebih produktif dalam belajar.',
    tags: ['React'],
    image: '📅',
    github: '#',
    demo: '#',
  },
  {
    title: 'Quiz Online Sosiologi',
    description: 'Website quiz interaktif dengan skor otomatis.',
    detail:
      'Platform latihan soal Sosiologi dengan sistem penilaian otomatis untuk membantu belajar lebih efektif.',
    tags: ['JavaScript'],
    image: '📝',
    github: '#',
    demo: '#',
  },
  {
    title: 'Kalkulator Nilai',
    description: 'Menghitung nilai rata-rata siswa secara otomatis.',
    detail:
      'Tool sederhana untuk menghitung nilai akhir siswa berdasarkan input nilai harian, tugas, dan ujian.',
    tags: ['JavaScript'],
    image: '📊',
    github: '#',
    demo: '#',
  },
  {
    title: 'Konten Edukasi IPS',
    description: 'Konten belajar ekonomi, sejarah, dan geografi.',
    detail:
      'Membuat konten edukasi untuk membantu pelajar memahami materi IPS dengan cara yang lebih menarik.',
    tags: ['Instagram', 'Canva'],
    image: '📚',
    youtube: '#',
  },
  {
    title: 'Tips Belajar',
    description: 'Tips produktivitas & belajar efektif.',
    detail:
      'Berbagi tips belajar, manajemen waktu, dan motivasi untuk meningkatkan prestasi akademik.',
    tags: ['TikTok'],
    image: '💡',
    youtube: '#',
  },
];

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  return (
    <section id="projects" className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">

        {/* TITLE */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium mb-2 block">Portfolio</span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Projects & Karya
          </h2>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              onClick={() => setSelectedProject(project)}
              className="cursor-pointer p-6 rounded-2xl glass hover:scale-105 transition"
            >
              <div className="text-5xl mb-4">{project.image}</div>
              <h3 className="font-bold">{project.title}</h3>
              <p className="text-sm text-muted-foreground">
                {project.description}
              </p>
            </div>
          ))}
        </div>

        {/* 🔥 MODAL */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                className="bg-background p-6 rounded-2xl max-w-lg w-full relative"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* CLOSE */}
                <button
                  className="absolute top-4 right-4"
                  onClick={() => setSelectedProject(null)}
                >
                  <X />
                </button>

                <div className="text-5xl mb-4">
                  {selectedProject.image}
                </div>

                <h3 className="text-xl font-bold mb-2">
                  {selectedProject.title}
                </h3>

                <p className="text-sm text-muted-foreground mb-4">
                  {selectedProject.detail}
                </p>

                {/* TAG */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedProject.tags.map((tag: string) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs bg-secondary rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* BUTTON */}
                <div className="flex gap-2">
                  {selectedProject.github && (
                    <Button asChild>
                      <a href={selectedProject.github}>
                        <Github className="w-4 h-4 mr-1" />
                        Code
                      </a>
                    </Button>
                  )}

                  {selectedProject.demo && (
                    <Button asChild>
                      <a href={selectedProject.demo}>
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Demo
                      </a>
                    </Button>
                  )}

                  {selectedProject.youtube && (
                    <Button asChild>
                      <a href={selectedProject.youtube}>
                        <Play className="w-4 h-4 mr-1" />
                        Watch
                      </a>
                    </Button>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}