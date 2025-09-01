<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Personal Portfolio Website - Development Guidelines

This is a personal portfolio website built with React, Tailwind CSS, and Vite. The project follows modern web development practices with a focus on performance, accessibility, and user experience.

## Project Structure

- `/src/components/` - Reusable React components
- `/src/pages/` - Page-level components for different routes
- `/src/data/` - JSON files containing structured content
- `/src/hooks/` - Custom React hooks
- `/src/assets/` - Static assets (images, icons, etc.)

## Development Guidelines

### Styling

- Use Tailwind CSS utility classes for all styling
- Follow the design system with primary blue color palette
- Implement dark mode support using Tailwind's dark mode feature
- Ensure responsive design for all components
- Use semantic HTML elements for accessibility

### Data Management

- All content should be stored in JSON files within `/src/data/`
- Components should import and use data from these JSON files
- Avoid hardcoding content directly in JSX components
- Keep data structure consistent and well-documented

### Component Design

- Create reusable, modular components
- Follow React best practices and hooks conventions
- Implement proper prop validation where necessary
- Use descriptive component and prop names
- Ensure components are accessible with proper ARIA labels

### Performance & SEO

- Optimize images and assets for web delivery
- Implement lazy loading where appropriate
- Use proper meta tags and semantic markup
- Ensure fast loading times and smooth animations

### Code Quality

- Write clean, readable, and well-commented code
- Follow consistent naming conventions
- Use meaningful variable and function names
- Implement proper error handling and loading states
