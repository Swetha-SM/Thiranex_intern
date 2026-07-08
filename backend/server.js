require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data (fallback when MongoDB is not available)
let inMemoryData = {
  projects: [],
  education: [],
  skills: [],
  certifications: [],
  internships: [],
  participations: []
};

// Initialize in-memory data
const initializeInMemoryData = () => {
  inMemoryData.projects = [
    {
      title: "Journey through the screens (Virtual Tour)",
      description: "RMK Engineering College needs an immersive and accessible alternative to traditional campus tours. An AR-based virtual tour allows prospective students and parents to explore campus facilities, departments, and student life interactively, anytime and from anywhere, reducing dependency on physical visits.",
      year: "2023",
      technologies: ["AR", "React", "Node.js", "MongoDB"],
      category: "First Year",
      featured: true
    },
    {
      title: "MedAlertX",
      description: "Patients often struggle to follow medication schedules, doctor appointments, and health routines due to forgetfulness or busy lifestyles. This lack of adherence can worsen health conditions, increase hospital visits, and raise overall healthcare costs.",
      year: "2025",
      technologies: ["React Native", "Firebase", "Node.js"],
      category: "Third Year",
      featured: true
    },
    {
      title: "Arivoli - Test for Young Minds",
      description: "Traditional science education tools lack interactivity and instant feedback, reducing student engagement. An interactive touch-enabled display board with 1000+ science MCQs across three difficulty levels enhances learning. Immediate feedback and motivational messages build confidence and deeper understanding.",
      year: "2025",
      technologies: ["React", "Python", "SQLite"],
      category: "Third Year",
      featured: true
    }
  ];

  inMemoryData.education = [
    {
      institution: "RMK Engineering College",
      degree: "Bachelor of Engineering (B.E) in Computer Science and Design",
      period: "Sep 2023 - Jun 2027",
      description: "Currently pursuing BE with focus on Computer Science and Design"
    },
    {
      institution: "Senior Secondary (XII), Science",
      degree: "Higher Secondary Education",
      period: "Jun 2022 - April 2023",
      description: "Completed higher secondary with Science stream"
    },
    {
      institution: "Secondary (X)",
      degree: "Secondary School Education",
      period: "Jun 2020 - May 2021",
      description: "Completed secondary education"
    }
  ];

  inMemoryData.skills = [
    {
      category: "Programming Languages",
      skills: ["Python", "Java", "C"]
    },
    {
      category: "Tools & Technologies",
      skills: ["Git & GitHub", "VS Code"]
    },
    {
      category: "Database",
      skills: ["MySQL", "MongoDB"]
    },
    {
      category: "Web Development",
      skills: ["REST APIs", "HTML", "CSS", "JavaScript", "React.js"]
    },
    {
      category: "Product & UI/UX Basics",
      skills: ["Figma", "Blender"]
    }
  ];

  inMemoryData.certifications = [
    {
      name: "NPTEL: Introduction to Industry 4.0 and Industrial Internet of Things",
      issuer: "NPTEL",
      year: "2024"
    },
    {
      name: "International Certification in Oracle - Become a OCI AI Foundations Associate",
      issuer: "Oracle",
      year: "2025"
    },
    {
      name: "Infosys Java Foundation",
      issuer: "Infosys",
      year: "2024"
    },
    {
      name: "Proctered course in AI Foundation",
      issuer: "Simplilearn",
      year: "2024"
    }
  ];

  inMemoryData.internships = [
    {
      company: "Prodigy Infotech",
      role: "Web Development Intern",
      period: "2024",
      description: "Gained hands-on experience in web development technologies"
    },
    {
      company: "Simplilearn",
      role: "Java Programming Intern",
      period: "2024",
      description: "Developed strong foundation in Java programming"
    }
  ];

  inMemoryData.participations = [
    {
      event: "IIIT Healthcare Hackathon",
      organization: "Indian Institute of Information Technology, Sri City",
      description: "Developed MedAlertX at IIIT Healthcare Hackathon, a mobile app for medication tracking and appointment reminders to improve patient adherence.",
      year: "2025"
    },
    {
      event: "Techgium 9th Edition Presentation Round",
      organization: "Techgium",
      description: "Participated in the Presentation Round of Techgium 9th Edition, showcasing technical knowledge and communication skills.",
      year: "2024"
    },
    {
      event: "International Conference on Neural Evolution and Adaptive Intelligence - 2025",
      organization: "IIIT Sri City",
      description: "Showcased an AI-driven AR application for instant product scanning and nutritional analysis, offering personalized wellness suggestions and enhancing informed shopping experiences.",
      year: "2025"
    }
  ];
};

initializeInMemoryData();

// MongoDB Connection (optional)
let useMongoDB = false;
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
      console.log('MongoDB connected successfully');
      useMongoDB = true;
    })
    .catch((err) => console.error('MongoDB connection error, using in-memory data:', err));
} else {
  console.log('No MongoDB URI provided, using in-memory data');
}

// Schema Definitions
const projectSchema = new mongoose.Schema({
  title: String,
  description: String,
  year: String,
  technologies: [String],
  category: String,
  image: String,
  featured: { type: Boolean, default: false }
});

const educationSchema = new mongoose.Schema({
  institution: String,
  degree: String,
  period: String,
  description: String
});

const skillSchema = new mongoose.Schema({
  category: String,
  skills: [String]
});

const certificationSchema = new mongoose.Schema({
  name: String,
  issuer: String,
  year: String
});

const internshipSchema = new mongoose.Schema({
  company: String,
  role: String,
  period: String,
  description: String
});

const participationSchema = new mongoose.Schema({
  event: String,
  organization: String,
  description: String,
  year: String
});

// Models
const Project = mongoose.model('Project', projectSchema);
const Education = mongoose.model('Education', educationSchema);
const Skill = mongoose.model('Skill', skillSchema);
const Certification = mongoose.model('Certification', certificationSchema);
const Internship = mongoose.model('Internship', internshipSchema);
const Participation = mongoose.model('Participation', participationSchema);

// API Routes

// Projects
app.get('/api/projects', async (req, res) => {
  try {
    if (useMongoDB) {
      const projects = await Project.find().sort({ year: -1 });
      res.json(projects);
    } else {
      res.json(inMemoryData.projects);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/projects', async (req, res) => {
  try {
    const project = new Project(req.body);
    const savedProject = await project.save();
    res.status(201).json(savedProject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Education
app.get('/api/education', async (req, res) => {
  try {
    if (useMongoDB) {
      const education = await Education.find().sort({ period: -1 });
      res.json(education);
    } else {
      res.json(inMemoryData.education);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/education', async (req, res) => {
  try {
    const education = new Education(req.body);
    const savedEducation = await education.save();
    res.status(201).json(savedEducation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Skills
app.get('/api/skills', async (req, res) => {
  try {
    if (useMongoDB) {
      const skills = await Skill.find();
      res.json(skills);
    } else {
      res.json(inMemoryData.skills);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/skills', async (req, res) => {
  try {
    const skill = new Skill(req.body);
    const savedSkill = await skill.save();
    res.status(201).json(savedSkill);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Certifications
app.get('/api/certifications', async (req, res) => {
  try {
    if (useMongoDB) {
      const certifications = await Certification.find().sort({ year: -1 });
      res.json(certifications);
    } else {
      res.json(inMemoryData.certifications);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/certifications', async (req, res) => {
  try {
    const certification = new Certification(req.body);
    const savedCertification = await certification.save();
    res.status(201).json(savedCertification);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Internships
app.get('/api/internships', async (req, res) => {
  try {
    if (useMongoDB) {
      const internships = await Internship.find().sort({ period: -1 });
      res.json(internships);
    } else {
      res.json(inMemoryData.internships);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/internships', async (req, res) => {
  try {
    const internship = new Internship(req.body);
    const savedInternship = await internship.save();
    res.status(201).json(savedInternship);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Participations
app.get('/api/participations', async (req, res) => {
  try {
    if (useMongoDB) {
      const participations = await Participation.find().sort({ year: -1 });
      res.json(participations);
    } else {
      res.json(inMemoryData.participations);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post('/api/participations', async (req, res) => {
  try {
    const participation = new Participation(req.body);
    const savedParticipation = await participation.save();
    res.status(201).json(savedParticipation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
