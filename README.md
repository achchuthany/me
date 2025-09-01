# Personal Portfolio Website - Yogarajah Achchuthan

A comprehensive, modern personal portfolio website built with React, Tailwind CSS, and Vite. This project showcases professional work, academic contributions, and technical expertise with a clean, responsive design and comprehensive content management.

🌐 **Live Website**: [www.achchuthan.lk](https://www.achchuthan.lk)  
📱 **GitHub**: [github.com/achchuthany/me](https://github.com/achchuthany/me)

## ✨ Key Features

### 🎨 Design & UX
- **Modern UI**: Apple-inspired clean design with smooth animations
- **Responsive Design**: Optimized for all devices (mobile, tablet, desktop)
- **Dark/Light Mode**: Comprehensive theme system with user preference detection
- **Accessibility**: WCAG compliant with semantic HTML and ARIA labels
- **Performance**: Optimized for fast loading and smooth interactions

### 📄 Content Management
- **8 Complete Pages**: Home, About, Teaching, Work, Administration, Projects, Blog, Contact
- **Dynamic Content**: JSON-driven content for easy updates
- **Blog System**: Full blog with individual post pages and comprehensive content
- **Real Data Integration**: Actual content from professional work and academic contributions

### 🔧 Technical Features
- **Modern React**: Built with React 18 and modern hooks
- **Routing**: Complete navigation system with React Router
- **Theme System**: Advanced dark/light mode with Tailwind CSS
- **SEO Optimized**: Proper meta tags and semantic markup
- **Component Architecture**: Modular, reusable components
- **Performance**: Optimized for fast loading and smooth user experience
- **SEO Ready**: Proper meta tags and semantic markup for search engines

## 🛠️ Tech Stack

- **Frontend**: React 18 with modern hooks
- **Styling**: Tailwind CSS with custom design system
- **Build Tool**: Vite for fast development and optimized builds
- **Routing**: React Router for single-page application navigation
- **Icons**: Custom SVG icons for social media and UI elements
- **Fonts**: Inter font family for clean, modern typography

## 📁 Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Navbar.jsx      # Navigation component
│   ├── Hero.jsx        # Hero/intro section
│   ├── About.jsx       # About section
│   ├── Experience.jsx  # Work experience timeline
│   ├── Projects.jsx    # Projects showcase
│   ├── BlogPreview.jsx # Blog posts preview
│   ├── Contact.jsx     # Contact form and info
│   └── Footer.jsx      # Site footer
├── pages/              # Page-level components
│   ├── Home.jsx        # Homepage
│   ├── AboutPage.jsx   # About page
│   ├── ProjectsPage.jsx # Projects page
│   ├── BlogPage.jsx    # Blog listing page
│   └── ContactPage.jsx # Contact page
├── data/               # JSON content files
│   ├── profile.json    # Personal information
│   ├── experience.json # Work experience data
│   ├── education.json  # Education and certifications
│   ├── projects.json   # Project portfolio data
│   ├── blog.json       # Blog posts content
│   └── skills.json     # Skills and technologies
├── hooks/              # Custom React hooks
│   └── useDarkMode.js  # Dark mode functionality
└── assets/             # Static assets
    └── images/         # Project and profile images
```

## 🎨 Design Features

- **Color Scheme**: Primary blue palette (#3B82F6) with gray neutrals
- **Typography**: Inter font family for excellent readability
- **Layout**: Grid-based responsive design with consistent spacing
- **Animations**: Subtle hover effects and smooth transitions
- **Components**: Modular, reusable components with consistent styling

## 🚦 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm package manager

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/achchuthany/me.git
   cd me
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5174`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The build files will be generated in the `dist` folder.

## 📝 Content Management

All content is stored in JSON files within the `src/data/` directory:

- **profile.json**: Personal information, contact details, and social links
- **experience.json**: Work experience, positions, and achievements
- **education.json**: Educational background and certifications
- **projects.json**: Portfolio projects with descriptions and tech stacks
- **blog.json**: Blog posts and articles
- **skills.json**: Technical skills organized by category

To update content, simply edit the corresponding JSON files. The components will automatically reflect the changes.

## 🎯 Customization

### Updating Personal Information

Edit `src/data/profile.json` with your personal details:

```json
{
  "name": "Your Name",
  "title": "Your Title",
  "email": "your.email@example.com",
  "location": "Your Location",
  "bio": "Your bio description...",
  "social": {
    "github": "https://github.com/yourusername",
    "linkedin": "https://linkedin.com/in/yourusername"
  }
}
```

### Adding Projects

Add new projects to `src/data/projects.json`:

```json
{
  "title": "Project Name",
  "description": "Project description...",
  "technologies": ["React", "Node.js", "MongoDB"],
  "githubUrl": "https://github.com/yourusername/project",
  "liveUrl": "https://project-demo.com",
  "featured": true
}
```

### Customizing Colors

Update the color scheme in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom color palette
      }
    }
  }
}
```

## 🌐 Deployment

The site can be deployed to various platforms:

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Vercel will automatically deploy on every push to main branch

### Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify

### GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add deploy script to package.json
3. Run: `npm run deploy`

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

- Website: [www.achchuthan.lk](https://www.achchuthan.lk)
- Email: hello@achchuthan.lk
- LinkedIn: [linkedin.com/in/achchuthan](https://linkedin.com/in/achchuthan)
- GitHub: [github.com/achchuthan](https://github.com/achchuthan)
