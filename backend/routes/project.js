const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

const defaultProjects = [
  {
    title: 'JurisSaas',
    description: 'An advanced, enterprise-grade AI-powered SaaS platform designed for legal case management, dynamic scheduling, and seamless real-time notifications.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB'],
    githubLink: 'https://github.com/Nishal-15',
    liveLink: '#',
    image: '/src/assets/jurissaas.png',
    category: 'SaaS Platform'
  },
  {
    title: 'KC2',
    description: 'An intelligent operational dashboard and case tracking engine engineered for highly secure distributed organizations.',
    techStack: ['Node.js', 'Vite', 'CSS3', 'REST APIs'],
    githubLink: 'https://github.com/Nishal-15',
    liveLink: '#',
    image: '/src/assets/kc2.png',
    category: 'Intelligence Dashboard'
  },
  {
    title: 'Nessa Enterprise',
    description: 'A sophisticated, high-fidelity platform offering real-time task orchestration, secure access controls, and custom legal intelligence.',
    techStack: ['Python', 'Django', 'React', 'TailwindCSS'],
    githubLink: 'https://github.com/Nishal-15',
    liveLink: '#',
    image: '/src/assets/nessa.png',
    category: 'Enterprise Solution'
  }
];

// Get all projects
router.get('/', async (req, res) => {
  try {
    let projects = await Project.find().sort({ createdAt: -1 });
    // Clear and populate always if old projects are detected
    if (projects.length === 0 || projects.some(p => p.title.toLowerCase().includes('thiranex') || p.title.toLowerCase().includes('chatbot'))) {
      await Project.deleteMany({});
      await Project.insertMany(defaultProjects);
      projects = await Project.find().sort({ createdAt: -1 });
    }
    res.json(projects);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create a project
router.post('/', async (req, res) => {
  try {
    const { title, description, techStack, githubLink, liveLink, image, category } = req.body;
    const project = new Project({ title, description, techStack, githubLink, liveLink, image, category });
    await project.save();
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete a project
router.delete('/:id', async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Project deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Seed projects (helper endpoint)
router.post('/seed', async (req, res) => {
  try {
    await Project.deleteMany({});
    await Project.insertMany(defaultProjects);
    res.json({ message: 'Successfully seeded projects', count: defaultProjects.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
