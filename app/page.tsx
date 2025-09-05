import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ExternalLink,
  Code,
  Database,
  Globe,
  Trophy,
  GraduationCap,
} from "lucide-react"

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center bg-gradient-to-br from-background to-card animate-fade-in">
        <div className="max-w-4xl mx-auto">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center animate-float">
            <Code className="w-16 h-16 text-primary" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance animate-slide-up">
            Mudavath Ram Bhumeshwar
          </h1>
          <p
            className="text-xl md:text-2xl text-muted-foreground mb-6 text-pretty animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            Full-Stack Developer & Computer Science Student
          </p>
          <p
            className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty animate-slide-up"
            style={{ animationDelay: "0.4s" }}
          >
            Building modern web applications with React, Node.js, and the MERN stack. Passionate about creating
            solutions that make a difference.
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up"
            style={{ animationDelay: "0.6s" }}
          >
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 hover:scale-105 transition-all duration-300 animate-pulse-glow"
              asChild
            >
              <a href="mailto:mrambhumeshwar554@gmail.com">
                <Mail className="w-4 h-4 mr-2" />
                Get In Touch
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="hover:scale-105 transition-all duration-300 bg-transparent"
              asChild
            >
              <a href="https://github.com/0Ram" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                View Projects
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground animate-fade-in">About Me</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="hover:shadow-xl hover:scale-105 transition-all duration-300 animate-slide-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-primary" />
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground">B.Tech in Computer Science and Engineering</h4>
                  <p className="text-muted-foreground">Indian Institute of Information Technology Vadodara, Gujarat</p>
                  <p className="text-sm text-muted-foreground">2022 – 2026 (Expected)</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Intermediate Education</h4>
                  <p className="text-muted-foreground">Alphores Junior College, Karimnagar</p>
                  <p className="text-sm text-muted-foreground">90% • 2019 – 2021</p>
                </div>
              </CardContent>
            </Card>

            <Card
              className="hover:shadow-xl hover:scale-105 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-primary" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="hover:scale-110 transition-transform duration-200">
                    Captain
                  </Badge>
                  <span className="text-sm">SGFI Volleyball Team – National level</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="hover:scale-110 transition-transform duration-200">
                    State Player
                  </Badge>
                  <span className="text-sm">Baseball – Represented Telangana</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="hover:scale-110 transition-transform duration-200">
                    District Champion
                  </Badge>
                  <span className="text-sm">Badminton</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="hover:scale-110 transition-transform duration-200">
                    Certified
                  </Badge>
                  <span className="text-sm">Udemy Full Stack Developer</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-16 px-4 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground animate-fade-in">Technical Skills</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="hover:shadow-xl hover:scale-105 transition-all duration-300 animate-slide-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-primary" />
                  Frontend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"].map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card
              className="hover:shadow-xl hover:scale-105 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="w-5 h-5 text-primary" />
                  Backend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {["Node.js", "Express.js", "REST APIs", "MongoDB", "PostgreSQL"].map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card
              className="hover:shadow-xl hover:scale-105 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: "0.4s" }}
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="w-5 h-5 text-primary" />
                  Languages
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {["C", "Java", "SQL", "JavaScript", "TypeScript"].map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground animate-fade-in">Featured Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-xl hover:scale-105 transition-all duration-300 animate-slide-up">
              <CardHeader>
                <CardTitle className="text-foreground">DentalPro</CardTitle>
                <CardDescription>Full-Stack Clinic Management System</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  A comprehensive clinic management system built with the MERN stack, featuring appointment booking,
                  patient records, and role-based dashboards for doctors and patients.
                </p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {["MongoDB", "Express", "React", "Node.js"].map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="text-xs hover:scale-110 transition-transform duration-200"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                <Button size="sm" className="w-full hover:scale-105 transition-all duration-300" asChild>
                  <a href="https://github.com/0Ram/DentalPro" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-3 h-3 mr-2" />
                    View Project
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card
              className="hover:shadow-xl hover:scale-105 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              <CardHeader>
                <CardTitle className="text-foreground">AI Quiz Generator</CardTitle>
                <CardDescription>React + Node.js Web App</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  A full-stack application that generates quizzes using the Google Gemini API, with PostgreSQL for data
                  storage and comprehensive score tracking.
                </p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {["React", "Node.js", "PostgreSQL", "Gemini API"].map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="text-xs hover:scale-110 transition-transform duration-200"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                <Button size="sm" className="w-full hover:scale-105 transition-all duration-300" asChild>
                  <a href="https://github.com/0Ram/ai-quiz-generator" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-3 h-3 mr-2" />
                    View Project
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card
              className="hover:shadow-xl hover:scale-105 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: "0.4s" }}
            >
              <CardHeader>
                <CardTitle className="text-foreground">Online Learning Platform</CardTitle>
                <CardDescription>Responsive Web Platform</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  A responsive platform for course discovery, enrollment, and progress tracking, optimized for
                  performance and smooth user experience across all devices.
                </p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {["HTML", "CSS", "JavaScript", "Responsive Design"].map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="text-xs hover:scale-110 transition-transform duration-200"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                <Button size="sm" className="w-full hover:scale-105 transition-all duration-300" asChild>
                  <a href="https://github.com/0Ram/online-platform" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-3 h-3 mr-2" />
                    View Project
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 bg-card/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8 text-foreground animate-fade-in">Get In Touch</h2>
          <p className="text-lg text-muted-foreground mb-8 text-pretty animate-slide-up">
            I'm always open to discussing new opportunities, interesting projects, or just having a chat about
            technology.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="hover:shadow-xl hover:scale-105 transition-all duration-300 animate-slide-up">
              <CardContent className="pt-6">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <Mail className="w-5 h-5 text-primary" />
                  <span className="font-medium">Email</span>
                </div>
                <p className="text-muted-foreground">mrambhumeshwar554@gmail.com</p>
              </CardContent>
            </Card>

            <Card
              className="hover:shadow-xl hover:scale-105 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              <CardContent className="pt-6">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <Phone className="w-5 h-5 text-primary" />
                  <span className="font-medium">Phone</span>
                </div>
                <p className="text-muted-foreground">+91-7989076828</p>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center gap-4 mb-8 animate-slide-up" style={{ animationDelay: "0.4s" }}>
            <Button
              variant="outline"
              size="lg"
              className="hover:scale-105 transition-all duration-300 bg-transparent"
              asChild
            >
              <a href="https://github.com/0Ram" target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="hover:scale-105 transition-all duration-300 bg-transparent"
              asChild
            >
              <a href="https://linkedin.com/in/mudavath-ram-bhumeshwar" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-4 h-4 mr-2" />
                LinkedIn
              </a>
            </Button>
          </div>

          <div className="flex items-center justify-center gap-2 text-muted-foreground animate-fade-in">
            <MapPin className="w-4 h-4" />
            <span>Karimnagar, Telangana, India</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border animate-fade-in">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground">
            © 2024 Mudavath Ram Bhumeshwar. Available for internships and open to relocation.
          </p>
        </div>
      </footer>
    </div>
  )
}
