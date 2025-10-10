export const projects = [
  {
    id: 1,
    title: "Jybek",
    subtitle: "Beauty Service Platform",
    description: "An online platform to connect clients to service providers in the beauty industry based on location. Features real-time booking, location-based search, and comprehensive service management.",
    image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=250&fit=crop&crop=center", // Beauty salon image
    technologies: ["Angular.js", "Django", "Django REST Framework", "PostgreSQL", "Celery", "Redis", "AWS"],
    features: [
      "Location-based service provider matching",
      "Real-time booking system",
      "Payment integration",
      "Review and rating system",
      "Service provider dashboard"
    ],
    github: "", // Private repository
    demo: "",
    status: "Professional Project",
    category: "Full-Stack Web Application"
  },
  {
    id: 2,
    title: "ATU hyperX",
    subtitle: "Smart Clinic System",
    description: "A smart clinic and disease analysis system for Accra Technical University Clinic. Streamlines patient management, appointment scheduling, and provides intelligent health analytics.",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop&crop=center", // Healthcare technology image
    technologies: ["React", "Django", "Celery", "Redis", "PostgreSQL"],
    features: [
      "Patient management system",
      "Appointment scheduling",
      "Disease analysis and reporting",
      "Medical records management",
      "Health analytics dashboard"
    ],
    github: "https://github.com/smart8099/atu_hyperX",
    demo: "https://atu-hyperx-demo.netlify.app", // Replace with actual link
    status: "Completed",
    category: "Healthcare Management"
  },
  {
    id: 3,
    title: "NewsFlowAI",
    subtitle: "AI-Powered News Aggregation & Recommendation Platform",
    description: "Architected and deployed a Django-based news recommendation system aggregating content from 100+ global sources with 95%+ scraping reliability. Features ML-powered personalization engine and real-time analytics dashboard processing 100,000+ daily interactions.",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&h=250&fit=crop&crop=center", // News AI technology image
    technologies: ["Django", "Django REST Framework", "PostgreSQL", "Redis", "Celery", "scikit-learn", "newspaper3k", "Hugging Face Transformers", "Docker", "TailwindCSS", "JavaScript", "Chart.js"],
    features: [
      "ML-powered content recommendations with sub-200ms response times",
      "Aggregation from 100+ global news sources with 95%+ reliability",
      "PostgreSQL full-text search with sentiment analysis",
      "Real-time analytics dashboard with user engagement tracking",
      "Scalable background processing pipeline handling 1,000+ articles daily",
      "Content-based filtering using TF-IDF vectorization"
    ],
    github: "https://github.com/smart8099/newsflow",
    demo: "", // Add demo link if available
    status: "In Progress",
    category: "AI/ML"
  },
  {
    id: 4,
    title: "Mock Exam Platform",
    subtitle: "Educational Assessment System",
    description: "Scalable mock exam application developed at Ivy Tutors Network with optimized database architecture and high-performance API endpoints.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=250&fit=crop&crop=center", // Education platform image
    technologies: ["Python3", "Django", "PostgreSQL", "AWS", "Docker", "Redis"],
    features: [
      "Scalable exam management",
      "Real-time scoring system",
      "Performance analytics",
      "Multi-user support",
      "Cloud-based deployment"
    ],
    github: "", // Private repository
    demo: "",
    status: "Professional Project",
    category: "Educational Platform"
  }
];