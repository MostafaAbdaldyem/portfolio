export const site = {
  name: 'Mostafa Ahmed Abdaldayem',
  shortName: 'Mostafa Ahmed',
  role: 'Full-stack developer · computer vision',
  location: 'Cairo, Egypt',
  nationality: 'Egyptian',
  email: 'mostafa.abdaldayem@outlook.com',
  phone: '+20 108 008 0835',
  linkedin: 'https://www.linkedin.com/in/mostafa-abdaldayem-133ab1248',
  resume: '/Mustafa-Ahmed-Resume.pdf',
  status: 'Open for freelance & full-time',
};

export const navLinks = [
  { path: '/', label: 'Home', id: 'home', index: '00' },
  { path: '/work', label: 'Work', id: 'work', index: '01' },
  { path: '/about', label: 'About', id: 'about', index: '02' },
  { path: '/stack', label: 'Stack', id: 'stack', index: '03' },
  { path: '/contact', label: 'Contact', id: 'contact', index: '04' },
];

export const projects = [
  {
    id: 'sign-language',
    year: '2025',
    type: 'Graduation project',
    title: 'AI Sign Language Translator',
    url: 'https://rainbow-vacherin.netlify.app/',
    domain: 'rainbow-vacherin.netlify.app',
    description:
      'Webcam → custom CV model → Arabic text. I collected the dataset, trained on Roboflow, built the Flask API, and shipped the frontend for real users.',
    stack: ['Roboflow', 'TensorFlow', 'Flask', 'Python', 'OpenCV'],
    accent: 'ember',
  },
  {
    id: 'medprojects',
    year: '2025',
    type: 'Client · KSA',
    title: 'Med Projects — Idad Al-Riyadh',
    url: 'https://medprojects.co/',
    domain: 'medprojects.co',
    description:
      'Media platform for a Saudi company — Arabic RTL, video galleries, field reports. Built for production traffic from a 5M+ social audience.',
    stack: ['HTML/CSS/JS', 'RTL', 'Responsive', 'Media'],
    accent: 'gold',
  },
  {
    id: 'showcase',
    year: '2024–25',
    type: 'Personal archive',
    title: 'Projects Showcase',
    url: 'https://brilliant-zabaione.netlify.app/',
    domain: 'brilliant-zabaione.netlify.app',
    description:
      'A living archive of builds, experiments, and client snippets — the place to dig deeper than this page.',
    stack: ['React', 'Full stack', 'Netlify'],
    accent: 'nile',
  },
];

export const stackGroups = [
  { title: 'Frontend', items: ['React', 'JavaScript', 'HTML / CSS', 'RTL layouts', 'Responsive UI'] },
  { title: 'Backend', items: ['Node.js', 'Python', 'Flask', 'REST APIs', 'MySQL', 'Firebase'] },
  { title: 'AI / CV', items: ['Roboflow', 'TensorFlow', 'OpenCV', 'Model training', 'Inference'] },
  { title: 'Ship', items: ['Vercel', 'Netlify', 'Git', 'Performance', 'MCIT certified'] },
];

export const timeline = [
  { year: '2023', title: 'First paid projects', text: 'Freelance from Cairo — learned deployment the hard way.' },
  { year: '2024', title: 'CV + international clients', text: 'Computer vision focus. First delivery for a KSA client.' },
  { year: '2025', title: 'Grad + medprojects.co', text: 'Sign-language platform live. Saudi media site shipped.' },
];

export const codeSnippet = `# sign_detector.py — grad project
from roboflow import Roboflow
from flask import Flask, request, jsonify

app = Flask(__name__)
model = Roboflow(api_key=RF_KEY).workspace() \\
  .project("arabic-signs").version(3).model

@app.route("/predict", methods=["POST"])
def predict():
    out = model.predict(request.files["frame"])
    return jsonify(sign=out.top, conf=out.confidence)`;

export const marqueeItems = [
  'React', 'Node.js', 'Python', 'Flask', 'OpenCV',
  'Roboflow', 'TensorFlow', 'MySQL', 'Firebase',
];
