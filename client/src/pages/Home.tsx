import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Github, Linkedin, ExternalLink, ArrowRight } from "lucide-react";
import { useState } from "react";

/**
 * Design Philosophy: Minimalist Elegance
 * - Clean white background with navy accents
 * - Generous whitespace and typography-driven hierarchy
 * - Subtle animations and smooth interactions
 * - Professional, timeless aesthetic
 */

export default function Home() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="container py-4 flex justify-between items-center">
          <div className="text-xl font-bold text-foreground">Portfolio</div>
          <div className="flex gap-6 items-center">
            <a href="#about" className="text-sm hover:text-primary transition-colors">
              About
            </a>
            <a href="#experience" className="text-sm hover:text-primary transition-colors">
              Experience
            </a>
            <a href="#projects" className="text-sm hover:text-primary transition-colors">
              Projects
            </a>
            <a href="#contact" className="text-sm hover:text-primary transition-colors">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
        />
        <div className="relative container py-24 md:py-32">
          <div className="max-w-3xl">
            <div className="mb-6 inline-block">
              <span className="text-sm tracking-widest text-primary uppercase">Welcome</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Creative Professional & Developer
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
              Crafting elegant digital experiences through thoughtful design and robust development. Specialized in building scalable solutions that combine aesthetics with functionality.
            </p>
            <div className="flex gap-4">
              <Button size="lg" className="gap-2">
                View My Work <ArrowRight size={18} />
              </Button>
              <Button variant="outline" size="lg">
                Download Resume
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container py-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">About Me</h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                I'm a passionate developer and designer with over 5 years of experience creating digital solutions that matter. My journey spans from startup environments to established organizations, where I've learned to balance innovation with pragmatism.
              </p>
              <p>
                My approach combines strategic thinking with hands-on execution. I believe great products come from understanding both the user's needs and the technical constraints, then finding elegant solutions that serve both.
              </p>
              <p>
                When I'm not coding or designing, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the community.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg overflow-hidden">
              <img
                src="/images/experience-pattern.jpg"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="bg-secondary/30 py-24">
        <div className="container">
          <h2 className="text-4xl font-bold mb-16">Skills & Expertise</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Frontend Development",
                skills: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Vue.js"],
              },
              {
                title: "Backend Development",
                skills: ["Node.js", "Python", "PostgreSQL", "MongoDB", "REST APIs"],
              },
              {
                title: "Design & UX",
                skills: ["UI/UX Design", "Figma", "Prototyping", "User Research", "Design Systems"],
              },
            ].map((category, idx) => (
              <Card key={idx} className="p-8 border border-border hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold mb-6">{category.title}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span className="text-muted-foreground">{skill}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="container py-24">
        <h2 className="text-4xl font-bold mb-16">Professional Experience</h2>
        <div className="space-y-12 max-w-3xl">
          {[
            {
              role: "Senior Product Designer",
              company: "TechCorp",
              period: "2022 - Present",
              description:
                "Leading design and frontend development for core product features. Increased user engagement by 40% through UX improvements.",
            },
            {
              role: "Full Stack Developer",
              company: "StartupXYZ",
              period: "2020 - 2022",
              description:
                "Built and maintained multiple web applications serving 50K+ users. Implemented CI/CD pipelines and improved performance by 60%.",
            },
            {
              role: "Junior Developer",
              company: "Digital Agency",
              period: "2019 - 2020",
              description:
                "Developed responsive websites and web applications for diverse clients. Collaborated with designers and project managers.",
            },
          ].map((exp, idx) => (
            <div key={idx} className="pb-12 border-b border-border last:border-b-0">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-xl font-semibold">{exp.role}</h3>
                  <p className="text-primary font-medium">{exp.company}</p>
                </div>
                <span className="text-sm text-muted-foreground">{exp.period}</span>
              </div>
              <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="bg-secondary/30 py-24">
        <div className="container">
          <h2 className="text-4xl font-bold mb-16">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "E-Commerce Platform",
                description: "Full-stack e-commerce solution with real-time inventory management and payment integration.",
                tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
                image: "/images/skills-accent.jpg",
              },
              {
                title: "Design System",
                description: "Comprehensive component library and design tokens for enterprise applications.",
                tags: ["React", "Storybook", "Figma", "TypeScript"],
                image: "/images/hero-bg.jpg",
              },
              {
                title: "Analytics Dashboard",
                description: "Real-time data visualization platform with custom charts and reporting features.",
                tags: ["React", "D3.js", "WebSocket", "Python"],
                image: "/images/experience-pattern.jpg",
              },
              {
                title: "Mobile App",
                description: "Cross-platform mobile application with offline support and native performance.",
                tags: ["React Native", "Firebase", "Redux", "TypeScript"],
                image: "/images/hero-bg.jpg",
              },
            ].map((project, idx) => (
              <Card
                key={idx}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group"
                onMouseEnter={() => setHoveredProject(idx)}
                onMouseLeave={() => setHoveredProject(null)}
              >
                <div className="relative overflow-hidden h-48 bg-muted">
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full object-cover transition-transform duration-300 ${
                      hoveredProject === idx ? "scale-105" : "scale-100"
                    }`}
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                    View Project <ExternalLink size={16} />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container py-24">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Let's Work Together</h2>
          <p className="text-xl text-muted-foreground mb-12">
            I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
          </p>
          <div className="flex justify-center gap-4 mb-12">
            <Button size="lg" className="gap-2">
              <Mail size={18} /> Send Email
            </Button>
            <Button variant="outline" size="lg" className="gap-2">
              <Github size={18} /> GitHub
            </Button>
            <Button variant="outline" size="lg" className="gap-2">
              <Linkedin size={18} /> LinkedIn
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Or connect with me on social media. I'll get back to you as soon as possible.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">Portfolio</h4>
              <p className="text-background/70">Crafting elegant digital experiences.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-background/70">
                <li>
                  <a href="#about" className="hover:text-background transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-background transition-colors">
                    Projects
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-background transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:text-background transition-colors">
                  <Github size={20} />
                </a>
                <a href="#" className="hover:text-background transition-colors">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="hover:text-background transition-colors">
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-background/20 pt-8 text-center text-background/70 text-sm">
            <p>&copy; 2024 Personal Portfolio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
