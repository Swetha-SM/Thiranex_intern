import { useState, useEffect } from 'react'
import { Menu, X, Mail, Phone, MapPin, Github, Linkedin, ChevronDown, ExternalLink } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card'
import { Button } from './components/ui/button'
import { Badge } from './components/ui/badge'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [data, setData] = useState({
    projects: [],
    education: [],
    skills: [],
    certifications: [],
    internships: [],
    participations: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000'
        const [projects, education, skills, certifications, internships, participations] = await Promise.all([
          fetch(`${API_BASE}/api/projects`).then(r => r.json()),
          fetch(`${API_BASE}/api/education`).then(r => r.json()),
          fetch(`${API_BASE}/api/skills`).then(r => r.json()),
          fetch(`${API_BASE}/api/certifications`).then(r => r.json()),
          fetch(`${API_BASE}/api/internships`).then(r => r.json()),
          fetch(`${API_BASE}/api/participations`).then(r => r.json())
        ])
        setData({ projects, education, skills, certifications, internships, participations })
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setActiveSection(sectionId)
      setIsMenuOpen(false)
    }
  }

  const sections = ['home', 'about', 'skills', 'projects', 'education', 'certifications', 'internships', 'participations', 'contact']

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-bold text-xl text-blue-600">Swetha S M</div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {sections.map(section => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`text-sm font-medium transition-colors ${
                    activeSection === section 
                      ? 'text-blue-600' 
                      : 'text-gray-600 hover:text-blue-600'
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-2 space-y-2">
              {sections.map(section => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left px-4 py-2 text-sm font-medium text-gray-600 hover:bg-blue-50 hover:text-blue-600 rounded-lg"
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-20">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
              Hi, I'm <span className="text-blue-600">Swetha S M</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              BE Student at RMK Engineering College | Computer Science and Design
            </p>
            <div className="flex justify-center gap-4">
              <Button onClick={() => scrollToSection('projects')} size="lg">
                View My Work
              </Button>
              <Button onClick={() => scrollToSection('contact')} variant="outline" size="lg">
                Contact Me
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">About Me</h2>
          <Card className="max-w-4xl mx-auto">
            <CardContent className="pt-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                Highly motivated BE student at RMK Engineering College with skills in project management, 
                programming, and accurate typing. Quick learner with strong problem-solving, teamwork, 
                and communication abilities, eager to gain hands-on experience in a growth-oriented environment.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Badge variant="secondary">Problem Solving</Badge>
                <Badge variant="secondary">Teamwork</Badge>
                <Badge variant="secondary">Communication</Badge>
                <Badge variant="secondary">Quick Learner</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">Skills</h2>
          {loading ? (
            <div className="text-center text-gray-600">Loading skills...</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.skills.map((skillGroup, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-xl">{skillGroup.category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.skills.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="outline">{skill}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">Projects</h2>
          {loading ? (
            <div className="text-center text-gray-600">Loading projects...</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.projects.map((project, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-xl">{project.title}</CardTitle>
                      {project.featured && <Badge>Featured</Badge>}
                    </div>
                    <CardDescription>{project.year} • {project.category}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="secondary">{tech}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">Education</h2>
          {loading ? (
            <div className="text-center text-gray-600">Loading education...</div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-6">
              {data.education.map((edu, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle>{edu.institution}</CardTitle>
                    <CardDescription>{edu.period}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="font-semibold text-gray-800">{edu.degree}</p>
                    <p className="text-gray-600 mt-2">{edu.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">Certifications</h2>
          {loading ? (
            <div className="text-center text-gray-600">Loading certifications...</div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {data.certifications.map((cert, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{cert.name}</CardTitle>
                    <CardDescription>{cert.issuer} • {cert.year}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Internships Section */}
      <section id="internships" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">Internships</h2>
          {loading ? (
            <div className="text-center text-gray-600">Loading internships...</div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {data.internships.map((internship, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle>{internship.company}</CardTitle>
                    <CardDescription>{internship.period}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="font-semibold text-gray-800">{internship.role}</p>
                    <p className="text-gray-600 mt-2">{internship.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Participations Section */}
      <section id="participations" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">Participations & Achievements</h2>
          {loading ? (
            <div className="text-center text-gray-600">Loading participations...</div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {data.participations.map((participation, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{participation.event}</CardTitle>
                    <CardDescription>{participation.organization} • {participation.year}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700">{participation.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">Contact Me</h2>
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-full">
                      <Phone className="text-blue-600" size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Phone</p>
                      <p className="text-gray-600">9384643819</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-full">
                      <Mail className="text-blue-600" size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Email</p>
                      <p className="text-gray-600">swethamurugan3026@gmail.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-full">
                      <MapPin className="text-blue-600" size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">Address</p>
                      <p className="text-gray-600">136, Perumal kovil street, Periaobulapuram, Gummidi poondi-601201</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-full">
                      <Github className="text-blue-600" size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">GitHub</p>
                      <a href="https://github.com/swethasm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-1">
                        github.com/swethasm <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-100 rounded-full">
                      <Linkedin className="text-blue-600" size={24} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">LinkedIn</p>
                      <a href="https://linkedin.com/in/swethasm" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-1">
                        linkedin.com/in/swethasm <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">© 2025 Swetha S M. All rights reserved.</p>
          <p className="text-gray-500 text-sm mt-2">Built with React, Node.js, and MongoDB</p>
        </div>
      </footer>
    </div>
  )
}

export default App
