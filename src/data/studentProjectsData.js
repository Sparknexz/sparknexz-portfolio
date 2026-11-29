export const studentProjectsData = [
  {
    id: 'proj-retinal-disease',
    title: 'Deep Learning-Based Retinal Disease Detection & Grading',
    category: 'AI & Data Science',
    shortCategory: 'ai-ds',
    ieeeRef: 'IEEE 2024 Healthcare & Bio-Informatics',
    summary: 'Automated screening tool that classifies fundus optical images into Diabetic Retinopathy, Glaucoma, and Cataracts with 96.4% test accuracy using Convolutional Neural Networks.',
    modules: ['Fundus Image Preprocessing & Contrast Enhancement', 'ResNet50 / EfficientNet Deep Learning Model', 'Severity Stage Grading (Normal, Mild, Moderate, Severe)', 'Interactive Web Diagnostic UI with Heatmap Visualization (Grad-CAM)'],
    techStack: ['Python', 'PyTorch / TensorFlow', 'OpenCV', 'Streamlit / Flask', 'NumPy / Pandas'],
    standardPrice: '₹1,999',
    proPrice: '₹3,999',
    deliverables: 'Full Source Code + IEEE Base Paper + 60+ Page Project Report (.docx/.pdf) + PPT + Viva Q&A Guide',
    proIncludes: '1-on-1 AnyDesk Setup on your laptop, live test run, and step-by-step viva code explanation'
  },
  {
    id: 'proj-traffic-vision',
    title: 'Smart Traffic Density Analysis & Signal Optimization via Computer Vision',
    category: 'AI & Data Science',
    shortCategory: 'ai-ds',
    ieeeRef: 'IEEE 2024 Intelligent Transportation Systems',
    summary: 'Real-time vehicle counting and adaptive traffic light timer algorithm using YOLOv8, prioritizing emergency ambulances and reducing idle junction waiting time by 40%.',
    modules: ['Video Stream Capture & Region of Interest (ROI) Masking', 'YOLOv8 Multi-Class Vehicle Detection (Car, Bus, Bike, Truck, Ambulance)', 'Emergency Vehicle Sound/Visual Priority Override', 'Dynamic Green-Light Duration Calculation Matrix'],
    techStack: ['Python', 'YOLOv8', 'OpenCV', 'PyQt5 / Streamlit', 'Matplotlib'],
    standardPrice: '₹1,999',
    proPrice: '₹3,999',
    deliverables: 'Trained Weights (.pt) + Full Source Code + Project Report + PPT + Test Video Datasets',
    proIncludes: 'AnyDesk GPU/CPU environment configuration, model inference demo & viva preparation'
  },
  {
    id: 'proj-clinical-chatbot',
    title: 'Bio-NLP Healthcare Symptom Checker & Clinical Advice Engine',
    category: 'AI & Data Science',
    shortCategory: 'ai-ds',
    ieeeRef: 'IEEE 2023 Computational Linguistics in Healthcare',
    summary: 'Conversational clinical triage assistant leveraging transformer-based NLP and biomedical knowledge graphs to analyze patient symptoms and suggest probable conditions with precaution steps.',
    modules: ['Natural Language Symptom Tokenization & Named Entity Recognition (NER)', 'Medical Knowledge Base & Probability Scoring Matrix', 'Emergency Condition Flagging (Heart attack/Stroke warning triggers)', 'Doctor Specialist Referral & Nearby Hospital Map suggestions'],
    techStack: ['Python', 'HuggingFace Transformers', 'FastAPI', 'React Frontend', 'SQLite'],
    standardPrice: '₹1,999',
    proPrice: '₹3,999',
    deliverables: 'Full Source Code + Complete Documentation + Presentation Slides + Viva Guide',
    proIncludes: 'AnyDesk installation of Python environment, model weights loading & full workflow walkthrough'
  },
  {
    id: 'proj-crop-disease',
    title: 'Precision Agro-AI: Crop Leaf Disease Identification & Remedy System',
    category: 'AI & Data Science',
    shortCategory: 'ai-ds',
    ieeeRef: 'IEEE 2024 Smart Agriculture & Environmental Informatics',
    summary: 'Diagnoses 28 crop leaf diseases (Tomato, Potato, Corn, Rice) instantly from smartphone photos and suggests organic/chemical remedies in regional languages (English & Tamil).',
    modules: ['Leaf Segmentation & Background Noise Filtering', 'MobileNetV3 Classification Model (Lightweight for Edge Devices)', 'Fertilizer & Organic Remedy Recommendation Engine', 'Regional Language Translation & Audio Synthesis Support'],
    techStack: ['Python', 'TensorFlow Lite', 'Flask REST API', 'React Web UI', 'OpenWeatherMap API'],
    standardPrice: '₹1,999',
    proPrice: '₹3,999',
    deliverables: 'Model File (.h5) + Web Source Code + PlantVillage Dataset Guide + Report + PPT',
    proIncludes: 'Complete laptop setup via AnyDesk, test image dataset execution & architecture explanation'
  },
  {
    id: 'proj-hospital-inventory',
    title: 'Multi-Tenant Hospital & Pharmacy Inventory Management System',
    category: 'Full-Stack Web',
    shortCategory: 'fullstack-web',
    ieeeRef: 'IEEE 2023 Software Engineering & Healthcare Informatics',
    summary: 'Enterprise web portal featuring automated batch expiry alerts, barcode scanner integration, supplier purchase orders, and multi-department medicine dispensing audits.',
    modules: ['Role-Based Authentication (Pharmacist, Doctor, Admin, Inventory Store)', 'Batch Expiry Countdown & Low-Stock Push Alerts', 'Camera/USB Barcode Scanner Integration for Fast Checkout', 'Billing & GST-Compliant Thermal Receipt Generation'],
    techStack: ['React (Vite)', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL / MySQL'],
    standardPrice: '₹1,999',
    proPrice: '₹3,999',
    deliverables: 'Clean Clean MVC Source Code + Database SQL Schema Dumps + 70+ Page Report + PPT',
    proIncludes: 'Node & Database local setup on AnyDesk, database seeding, and code line-by-line review'
  },
  {
    id: 'proj-freelance-escrow',
    title: 'Decentralized Freelance Services Marketplace with Escrow Milestone Workflow',
    category: 'Full-Stack Web',
    shortCategory: 'fullstack-web',
    ieeeRef: 'IEEE 2024 Web Systems & Secure Transactions',
    summary: 'End-to-end gig economy platform where client payments remain safely locked in escrow until milestone deliverables are approved by both parties, preventing payment fraud.',
    modules: ['Client & Freelancer Portfolios with Skill Badging', 'Proposal Bidding System with Milestone Breakdown', 'Escrow Vault Simulation with OTP Fund Release', 'Real-time WebSocket In-App Messaging & File Attachment Transfer'],
    techStack: ['React', 'Node.js / Express', 'Socket.io', 'MongoDB / Mongoose', 'Tailwind CSS'],
    standardPrice: '₹1,999',
    proPrice: '₹3,999',
    deliverables: 'Full Frontend & Backend Source Code + Postman API Collections + Complete Project Book + PPT',
    proIncludes: 'AnyDesk execution on student system, MongoDB Atlas connection, and viva defense coaching'
  },
  {
    id: 'proj-campus-placement',
    title: 'Campus Recruitment Automation & Placement Analytics Portal',
    category: 'Full-Stack Web',
    shortCategory: 'fullstack-web',
    ieeeRef: 'IEEE 2023 Educational Technology & Big Data Analytics',
    summary: 'Comprehensive college placement portal with automated PDF resume parsing, CGPA & backlog filtering, online skill assessment tests, and automated interview scheduling.',
    modules: ['Student Academic Profile & Automated PDF Resume Data Extractor', 'TPO (Training & Placement Officer) Company Drive Creator & Eligibility Filter', 'Online MCQ Assessment Engine with Anti-Tab Switching Monitor', 'Visual Placement Statistics & Salary Package Distribution Charts'],
    techStack: ['React', 'Tailwind CSS', 'FastAPI / Node.js', 'PostgreSQL', 'Chart.js'],
    standardPrice: '₹1,999',
    proPrice: '₹3,999',
    deliverables: 'Full Web App Source Code + Database Scripts + Comprehensive College Report + PPT',
    proIncludes: 'Local environment run through AnyDesk, sample student/TPO test data load, viva coaching'
  },
  {
    id: 'proj-smart-logistics',
    title: 'Cloud-Based Smart Logistics & Consignment Tracking Web Portal',
    category: 'Full-Stack Web',
    shortCategory: 'fullstack-web',
    ieeeRef: 'IEEE 2024 Distributed Logistics & Supply Chain Networks',
    summary: 'Real-time delivery management ecosystem with interactive route maps, dispatch manifest creation, driver status updates, and digital OTP delivery confirmation.',
    modules: ['Interactive Map Route Tracking using Leaflet & OpenStreetMap', 'Consignment AWB Number Generator with QR Code', 'Delivery Agent Mobile View with Start/Complete Job OTP', 'Fleet Performance Analytics & Delay Heatmap'],
    techStack: ['React', 'Leaflet.js', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL'],
    standardPrice: '₹1,999',
    proPrice: '₹3,999',
    deliverables: 'Frontend & Backend Source Code + Database Schema + 65-Page Project Report + PPT',
    proIncludes: 'Full AnyDesk setup, step-by-step route simulation check, and viva defense rehearsal'
  },
  {
    id: 'proj-zero-trust-iam',
    title: 'Zero-Trust Identity & Access Management (IAM) Portal with Biometric/MFA',
    category: 'Cybersecurity & Cloud',
    shortCategory: 'cyber-cloud',
    ieeeRef: 'IEEE 2024 Cybersecurity & Cloud Defense Systems',
    summary: 'Enterprise identity governance portal implementing Zero-Trust principles: Time-Based OTP (TOTP), IP geofencing, cryptographic session tokens, and tamper-evident audit logs.',
    modules: ['Multi-Factor Authentication (Authenticator App TOTP QR generator)', 'Role-Based Access Control (RBAC) with Least Privilege Enforcement', 'Anomalous Login Detection (Simultaneous IP and country hops)', 'SHA-256 Hash Chained Tamper-Evident Security Audit Logs'],
    techStack: ['Python / Flask', 'PyOTP', 'Cryptography', 'React Frontend', 'SQLite / PostgreSQL', 'Docker'],
    standardPrice: '₹1,999',
    proPrice: '₹3,999',
    deliverables: 'Source Code + Security Test Scripts + IEEE Documentation + PPT + Viva Security Q&A',
    proIncludes: 'AnyDesk container/Python setup, demo attacks (failed MFA/tampering tests) & viva prep'
  },
  {
    id: 'proj-intrusion-phishing',
    title: 'AI-Powered Cloud Intrusion Detection & Phishing URL Classifier',
    category: 'Cybersecurity & Cloud',
    shortCategory: 'cyber-cloud',
    ieeeRef: 'IEEE 2024 Cloud Security & Network Forensics',
    summary: 'Dual-engine cyber defense system analyzing 30+ lexical URL characteristics and network packet signatures using Random Forest and XGBoost to block phishing and DDoS attacks in real time.',
    modules: ['URL Lexical & Domain Age Feature Extractor (Entropy, Subdomains, HTTPS)', 'Random Forest / XGBoost Classification Models (98.1% F1-score)', 'Real-time Threat Monitoring Dashboard with Live Incident Stream', 'Automated IP Quarantine & Threat Intelligence Export (STIX/JSON)'],
    techStack: ['Python', 'Scikit-Learn', 'XGBoost', 'Flask API', 'React Dashboard', 'Tailwind CSS'],
    standardPrice: '₹1,999',
    proPrice: '₹3,999',
    deliverables: 'Trained Models (.pkl) + Source Code + Testing Datasets + Complete IEEE Report + PPT',
    proIncludes: 'AnyDesk execution, live URL testing demonstration, feature engineering viva explanations'
  }
];

export const studentFaqs = [
  {
    q: 'Will this project run on my laptop without errors?',
    a: 'Yes, absolutely. If you choose the Pro Setup option (₹3,999), our founders connect directly to your laptop via AnyDesk, install all prerequisites (Python, Node.js, databases, dependencies), run the project, and show you exactly how to demonstrate it to your college project guide.'
  },
  {
    q: 'What documents are included in the kit?',
    a: 'Every kit includes: 1) Full working source code with clean comments, 2) 60–80 page complete Project Documentation (.docx & .pdf) following university guidelines (Abstract, Literature Survey, System Architecture, DFD/UML Diagrams, Implementation, Test Cases, Screen Shots, Conclusion), 3) Professional PowerPoint Presentation (.pptx), and 4) Viva Voice Q&A cheat sheet.'
  },
  {
    q: 'Can I request custom modifications to the project modules?',
    a: 'Yes! Because our team built every project from scratch, we can easily add extra modules, customize the UI colors, integrate specific datasets, or adapt it to your department guide\'s specific feedback.'
  },
  {
    q: 'How fast can I receive the project files after ordering?',
    a: 'Instantly. Once confirmed on WhatsApp, the Google Drive access link containing the full code, documentation, and PPT is shared within 5 to 15 minutes.'
  }
];
