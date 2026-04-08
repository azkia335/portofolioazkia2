import { motion } from 'framer-motion';
import {
  Languages,
  Globe,
  BookOpen,
  TrendingUp,
  Users,
  Map,
  Clock,
  Leaf,
  Calculator,
  Atom,
  FlaskConical
} from 'lucide-react';

const skills = {
  bahasa: [
    { name: 'Bahasa Inggris', level: 95, icon: Globe },
    { name: 'Bahasa Indonesia', level: 93, icon: Languages },
    { name: 'Bahasa Arab', level: 93, icon: BookOpen },
  ],
  ips: [
    { name: 'Ekonomi', level: 95, icon: TrendingUp },
    { name: 'Sosiologi', level: 91, icon: Users },
    { name: 'Geografi', level: 90, icon: Map },
    { name: 'Sejarah', level: 90, icon: Clock },
  ],
  ipa: [
    { name: 'Biologi', level: 95, icon: Leaf },
    { name: 'Matematika', level: 94, icon: Calculator },
    { name: 'Fisika', level: 92, icon: Atom },
    { name: 'Kimia', level: 85, icon: FlaskConical },
  ],
};

function SkillBar({
  name,
  level,
  delay,
  icon: Icon,
}: {
  name: string;
  level: number;
  delay: number;
  icon: any;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="space-y-2"
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-primary" />
          <span className="font-medium">{name}</span>
        </div>
        <span className="text-sm text-muted-foreground">{level}%</span>
      </div>

      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{
            duration: 1,
            delay: delay + 0.2,
            ease: 'easeOut',
          }}
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
        />
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 md:py-32">
      <div className="container mx-auto px-4">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium mb-2 block">
            Keahlian
          </span>

          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Kemampuan Akademis
          </h2>

          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          {/* BAHASA */}
          <div className="p-6 glass rounded-2xl shadow-card">
            <h3 className="font-bold mb-4">🌐 Bahasa</h3>
            <div className="space-y-4">
              {skills.bahasa.map((skill, i) => (
                <SkillBar key={skill.name} {...skill} delay={i * 0.1} />
              ))}
            </div>
          </div>

          {/* IPS */}
          <div className="p-6 glass rounded-2xl shadow-card">
            <h3 className="font-bold mb-4">📊 IPS</h3>
            <div className="space-y-4">
              {skills.ips.map((skill, i) => (
                <SkillBar key={skill.name} {...skill} delay={i * 0.1} />
              ))}
            </div>
          </div>

          {/* IPA */}
          <div className="p-6 glass rounded-2xl shadow-card">
            <h3 className="font-bold mb-4">🔬 IPA</h3>
            <div className="space-y-4">
              {skills.ipa.map((skill, i) => (
                <SkillBar key={skill.name} {...skill} delay={i * 0.1} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}