"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Menu,
  X,
  Code,
  Brain,
  Database,
  Globe,
  Award,
  Briefcase,
} from "lucide-react"

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("about")

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["about", "skills", "projects", "experience", "achievements", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  const skills = {
    "Programming Languages": ["Python", "JavaScript", "TypeScript", "Java", "C++", "Shell Scripting"],
    "AI/ML & Data Science": [
      "Machine Learning",
      "Deep Learning",
      "YOLO",
      "Computer Vision",
      "Data Analysis",
      "Statistics",
    ],
    "Web Development": ["React", "Next.js", "Node.js", "HTML/CSS", "REST APIs", "Frontend Development"],
    "Tools & Technologies": ["Git", "Docker", "Linux", "System Design", "Database Management", "Open Source"],
  }

  const projects = [
    {
      title: "Chatbot-based Ticketing System",
      description:
        "Developed an intelligent ticketing system using chatbot technology to automate customer support and issue resolution.",
      tech: ["Python", "NLP", "Machine Learning", "API Integration"],
      link: "#",
    },
    {
      title: "Regex to Automata Visualizer",
      description:
        "Built a web application that converts regular expressions into finite automata with interactive visualizations.",
      tech: ["JavaScript", "React", "Graph Theory", "Algorithms"],
      link: "#",
    },
    {
      title: "YOLO-based Word Detection",
      description:
        "Implemented a computer vision system using YOLO for real-time word detection and recognition in images.",
      tech: ["Python", "YOLO", "OpenCV", "Deep Learning", "Computer Vision"],
      link: "#",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm border-b border-gray-200 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-gray-900">Debayan Ghosh</div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {["about", "skills", "projects", "experience", "achievements", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-colors ${
                    activeSection === section ? "text-blue-600 font-semibold" : "text-gray-600 hover:text-blue-600"
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200">
              {["about", "skills", "projects", "experience", "achievements", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left py-2 capitalize text-gray-600 hover:text-blue-600"
                >
                  {section}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-4xl font-bold">
              DG
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold text-gray-900 mb-4">
              Hi, I'm <span className="text-blue-600">Debayan Ghosh</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              A passionate Computer Science student specializing in AI & ML, building innovative solutions and
              contributing to open source. Currently seeking opportunities to make an impact in tech.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button onClick={() => scrollToSection("contact")} size="lg" className="bg-blue-600 hover:bg-blue-700">
                Get In Touch
              </Button>
              <Button variant="outline" size="lg" onClick={() => scrollToSection("projects")}>
                View My Work
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Me */}
      <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-600 mb-6">
                I'm a 3rd-year B.Tech student in Computer Science and Engineering with a specialization in AI & ML at
                MCKV Institute of Engineering. I'm also pursuing a BSc in Data Science from IIT Madras, combining
                theoretical knowledge with practical applications.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                My passion lies in software development, artificial intelligence, and contributing to open source
                projects. I've been actively involved in GSSoC and love building solutions that make a difference.
              </p>
              <p className="text-lg text-gray-600">
                Currently, I'm expanding my skills in shell scripting, React, and system design while preparing for
                interviews and seeking internships. My ultimate goal is to secure a role at a reputed tech company and
                eventually build my own startup.
              </p>
            </div>
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="text-blue-600" size={20} />
                    Education
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold">B.Tech CSE (AI & ML)</h4>
                      <p className="text-gray-600">MCKV Institute of Engineering</p>
                      <p className="text-sm text-gray-500">3rd Year</p>
                    </div>
                    <div>
                      <h4 className="font-semibold">BSc Data Science</h4>
                      <p className="text-gray-600">IIT Madras</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Skills & Technologies</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(skills).map(([category, skillList]) => (
              <Card key={category} className="h-full">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    {category === "Programming Languages" && <Code className="text-blue-600" size={20} />}
                    {category === "AI/ML & Data Science" && <Brain className="text-purple-600" size={20} />}
                    {category === "Web Development" && <Globe className="text-green-600" size={20} />}
                    {category === "Tools & Technologies" && <Database className="text-orange-600" size={20} />}
                    {category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skillList.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Featured Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {project.title}
                    <ExternalLink size={16} className="text-gray-400" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4 text-base">{project.description}</CardDescription>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Experience</h2>
          <div className="max-w-3xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="text-blue-600" size={20} />
                  Research Intern
                </CardTitle>
                <CardDescription>IISER (Indian Institute of Science Education and Research)</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Gained valuable research experience working on cutting-edge projects in the field of computer science
                  and data analysis. Collaborated with faculty and fellow researchers to contribute to ongoing research
                  initiatives.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Research</Badge>
                  <Badge variant="secondary">Data Analysis</Badge>
                  <Badge variant="secondary">Academic Collaboration</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Achievements & Involvement</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="text-yellow-600" size={20} />
                  Open Source Contributions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Active contributor to GSSoC (GirlScript Summer of Code), participating in various open source projects
                  and helping build solutions for the community.
                </p>
                <Badge variant="secondary">GSSoC Participant</Badge>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="text-purple-600" size={20} />
                  Continuous Learning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Currently expanding skills in modern technologies including shell scripting, React development, and
                  system design principles to stay current with industry trends.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Shell Scripting</Badge>
                  <Badge variant="secondary">React</Badge>
                  <Badge variant="secondary">System Design</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Let's Connect!</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            I'm actively seeking internships and freelance opportunities in AI, web development, and backend systems.
            Let's discuss how we can work together!
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <Button asChild size="lg" className="bg-gray-900 hover:bg-gray-800">
              <a href="https://github.com/Debayan-Ghosh2005" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2" size={20} />
                GitHub
              </a>
            </Button>

            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
              <a href="https://www.linkedin.com/in/myself-debayan-ghosh/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2" size={20} />
                LinkedIn
              </a>
            </Button>

            <Button asChild size="lg" variant="outline">
              <a href="mailto:2005debayan@gmail.com">
                <Mail className="mr-2" size={20} />
                Email Me
              </a>
            </Button>
          </div>

          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Fun Facts About Me</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4 text-left">
                <div>
                  <h4 className="font-semibold mb-2">🎯 Current Focus</h4>
                  <p className="text-gray-600 text-sm">Interview preparation and skill enhancement</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">🚀 Dream Goal</h4>
                  <p className="text-gray-600 text-sm">Building my own tech startup</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">💡 Passion</h4>
                  <p className="text-gray-600 text-sm">Creating AI solutions that matter</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">🌟 Philosophy</h4>
                  <p className="text-gray-600 text-sm">Code with purpose, learn continuously</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">© 2024 Debayan Ghosh. Built with passion and React. Open to opportunities!</p>
        </div>
      </footer>
    </div>
  )
}
