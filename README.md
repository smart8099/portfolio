# Abdul Basit Mohammed - Portfolio Website

A modern, responsive portfolio website showcasing my software engineering expertise and professional experience.

## 🚀 Features

- **Modern Design**: Clean, professional interface with smooth animations
- **Responsive**: Optimized for all devices and screen sizes
- **Performance**: Fast loading with optimized assets and code splitting
- **SEO Optimized**: Meta tags, Open Graph, and structured data
- **Interactive**: Smooth scrolling, hover effects, and dynamic content
- **Netlify Ready**: Configured for seamless deployment

## 🛠️ Built With

- **React 19** - Latest React version with modern features
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready motion library
- **React Icons** - Popular icon libraries
- **React Helmet Async** - Document head management

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── index.html
│   ├── Abdul Basit Mohammed CV.pdf
│   └── _redirects
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header
│   │   ├── Hero.jsx            # Landing section
│   │   ├── About.jsx           # About section
│   │   ├── Skills.jsx          # Technical skills
│   │   ├── Experience.jsx      # Professional experience
│   │   ├── Projects.jsx        # Featured projects
│   │   ├── Contact.jsx         # Contact form
│   │   └── Footer.jsx          # Footer section
│   ├── data/
│   │   ├── personal.js         # Personal information
│   │   ├── skills.js           # Technical skills data
│   │   ├── experience.js       # Work experience
│   │   ├── projects.js         # Project showcases
│   │   └── education.js        # Education background
│   ├── App.jsx                 # Main app component
│   └── index.css               # Global styles
├── netlify.toml                # Netlify configuration
├── tailwind.config.js          # Tailwind configuration
└── package.json
```

## 🎨 Sections

1. **Hero** - Introduction with key statistics and download CV
2. **About** - Professional summary and core competencies
3. **Skills** - Interactive technical skills showcase
4. **Experience** - Professional timeline with achievements
5. **Projects** - Featured projects with technologies used
6. **Contact** - Contact form and social links

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd portfolio
```

2. Install dependencies:
```bash
pnpm install
```

3. Start development server:
```bash
pnpm dev
```

4. Open http://localhost:5173 in your browser

### Build for Production

```bash
pnpm run build
```

The built files will be in the `dist/` directory.

## 📝 Customization

### Personal Information
Update your details in `src/data/personal.js`:
- Name, title, and contact information
- Professional summary
- Social media links

### Skills
Modify `src/data/skills.js` to reflect your technical expertise:
- Add/remove technologies
- Update proficiency levels
- Organize by categories

### Experience
Update `src/data/experience.js` with your work history:
- Company names and positions
- Achievements and responsibilities
- Technologies used

### Projects
Showcase your work in `src/data/projects.js`:
- Project descriptions and features
- Technologies and tools used
- Links to live demos and repositories

## 🌐 Deployment

### Netlify (Recommended)

1. Connect your repository to Netlify
2. Build settings are pre-configured in `netlify.toml`
3. Deploy automatically on push to main branch

Build Command: `pnpm run build`
Publish Directory: `dist`

### Manual Deployment

1. Build the project: `pnpm run build`
2. Upload the `dist/` folder to your hosting provider

## 🔧 Configuration

### Environment Variables
No environment variables required for basic setup.

### Netlify Forms
The contact form is configured to work with Netlify Forms out of the box.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contact

**Abdul Basit Mohammed**
- Email: [Update in src/data/personal.js]
- LinkedIn: [Update in src/data/personal.js]
- GitHub: [Update in src/data/personal.js]

---

Built with ❤️ using React and Tailwind CSS