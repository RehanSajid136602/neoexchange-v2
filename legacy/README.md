# Earth's Core Explorer

A modern, accessible, and visually stunning website exploring the fascinating world beneath our feet. This educational platform combines scientific accuracy with cutting-edge web technologies to create an immersive learning experience about Earth's core.

## 🌍 Project Overview

Earth's Core Explorer is a comprehensive educational website that takes users on a journey to the center of our planet. The site features interactive visualizations, scientifically accurate data, and a beautiful Earth-inspired design that makes complex geological concepts accessible to everyone.

## ✨ Key Features

### 🎨 Design & Visual Experience
- **Earth-Inspired Color Palette**: Deep crimson (#8B0000) for inner core, bright orange (#FF6A00) for outer core, warm gold (#DAA520) for mantle, and muted green (#6B8E6B) for crust
- **Parallax Hero Section**: Stunning cross-section animation of Earth with subtle core-glow effects
- **Minimalist Design**: Clean, modern interface that prioritizes content and usability
- **High-Contrast Mode**: WCAG AAA compliant contrast toggle for enhanced accessibility
- **Responsive Layout**: Optimized for all devices using CSS Grid, Flexbox, and container queries

### 🔬 Scientific Content
- **Comprehensive Core Structure**: Detailed information about inner core, outer core, and mantle composition
- **Interactive Data Visualizations**: Temperature and pressure gauges with real scientific data
- **3D Layer Explorer**: Depth-based exploration of Earth's layers with live data updates
- **Geological Significance**: Coverage of plate tectonics, geodynamo, and planetary differentiation
- **Evolution Timeline**: Historical perspective on Earth's core formation and development

### ⚡ Performance & Technical Features
- **Optimized Performance**: Lighthouse score 90+ with performance budget under 170KB
- **Lazy Loading**: Efficient image loading with WebP/AVIF formats and srcset attributes
- **Modern JavaScript**: ES6+ with performance monitoring and optimization
- **CSS Custom Properties**: Maintainable theming system with Earth-inspired colors
- **Fluid Typography**: Responsive text scaling using CSS clamp() functions

### ♿ Accessibility & Usability
- **WCAG AA/AAA Compliance**: Full accessibility support with proper contrast ratios
- **ARIA Implementation**: Comprehensive ARIA labels, roles, and live regions
- **Keyboard Navigation**: Full keyboard support with visible focus states
- **Screen Reader Support**: Descriptive alt text and semantic HTML structure
- **Reduced Motion**: Respects user preferences for reduced motion
- **Skip Links**: Quick navigation for assistive technology users

### 🧭 Navigation & Interaction
- **Sticky Navigation**: Smooth scrolling navigation with active section highlighting
- **Smooth Scrolling**: Animated transitions between sections
- **Interactive Elements**: Hover effects, micro-interactions, and visual feedback
- **Mobile-First Design**: Touch-friendly interface optimized for mobile devices

## 🏗️ Technical Architecture

### Frontend Technologies
- **HTML5**: Semantic markup with proper landmarks and accessibility attributes
- **CSS3**: Modern features including Grid, Flexbox, custom properties, and animations
- **Vanilla JavaScript**: Performance-optimized ES6+ with no external dependencies
- **Progressive Enhancement**: Works without JavaScript, enhanced with it

### Performance Optimizations
- **Code Splitting**: Deferred loading of non-critical JavaScript
- **Critical CSS**: Inlined critical styles for faster first paint
- **Image Optimization**: WebP/AVIF formats with responsive srcset
- **Resource Preloading**: Critical resources loaded with proper priority
- **Content Visibility**: Below-the-fold content loaded efficiently

### Browser Support
- Modern browsers (Chrome 80+, Firefox 75+, Safari 13+, Edge 80+)
- Graceful degradation for older browsers
- Progressive enhancement for enhanced features

## 📁 Project Structure

```
earth-core-explorer/
├── index.html          # Main HTML file with semantic structure
├── styles.css          # Comprehensive CSS with all styling and animations
├── script.js           # Interactive functionality and accessibility features
├── README.md           # Project documentation
└── favicon.ico         # Site favicon
```

## 🚀 Getting Started

### Local Development
1. Clone or download the project files
2. Open `index.html` in a modern web browser
3. No build process required - runs directly in the browser

### Web Server Deployment
1. Upload all files to your web server
2. Ensure proper MIME types are configured
3. Enable GZIP compression for better performance
4. Configure HTTPS for security and performance benefits

## 📊 Performance Metrics

### Lighthouse Scores (Target)
- **Performance**: 90+
- **Accessibility**: 100
- **Best Practices**: 95+
- **SEO**: 100

### Performance Budget
- **Critical Resources**: < 170KB
- **JavaScript**: < 50KB (minified)
- **CSS**: < 30KB (minified)
- **Images**: Optimized WebP/AVIF with lazy loading

## 🎯 Key Sections

### 1. Hero Section
- Parallax cross-section of Earth
- Animated core-glow effects
- Call-to-action with smooth scrolling
- Scroll indicator with bounce animation

### 2. Core Composition & Structure
- Interactive Earth diagram with layer exploration
- Detailed information cards for each layer
- Keyboard and mouse navigation support
- Responsive design for all screen sizes

### 3. Temperature & Pressure Data
- Animated gauge visualizations
- Interactive 3D layer explorer with depth slider
- Real-time data updates with accessibility announcements
- Scientific accuracy with educational context

### 4. Geological Significance
- Impact cards with hover animations
- Timeline of core evolution
- Statistical visualizations
- Progressive disclosure of information

### 5. Contact Form
- Client-side validation with real-time feedback
- ARIA live regions for status updates
- Accessible error handling
- Professional styling with loading states

## ♿ Accessibility Features

### WCAG Compliance
- **Level AA**: Default contrast ratios and semantic structure
- **Level AAA**: High contrast mode with enhanced ratios
- **Keyboard Navigation**: Full functionality without mouse
- **Screen Reader**: Comprehensive ARIA implementation

### Assistive Technology Support
- **NVDA**: Full compatibility with screen reader announcements
- **JAWS**: Complete navigation and form interaction
- **VoiceOver**: iOS/macOS accessibility features
- **Switch Navigation**: Support for switch control devices

## 🎨 Design System

### Color Palette
```css
:root {
  --color-inner-core: #8B0000;    /* Deep crimson */
  --color-outer-core: #FF6A00;    /* Bright orange */
  --color-mantle: #DAA520;        /* Warm gold */
  --color-crust: #6B8E6B;         /* Muted green */
  --color-text: #1F2937;          /* Charcoal */
  --color-background: #FAFAFA;    /* Off-white */
}
```

### Typography Scale
- **Fluid Typography**: Responsive scaling using clamp()
- **Type Scale**: Consistent ratios for hierarchy
- **Line Heights**: Optimized for readability
- **Font Loading**: Inter font with fallbacks

### Animation Principles
- **Purposeful**: Every animation serves a function
- **Performance**: GPU-accelerated transforms
- **Respectful**: Reduced motion preferences honored
- **Progressive**: Enhanced experience for capable browsers

## 🔧 Customization

### Theming
The color system is built with CSS custom properties for easy customization:

```css
[data-theme="custom"] {
  --color-primary: #your-color;
  --color-secondary: #your-color;
  /* ... other variables */
}
```

### Content Updates
- Scientific data is easily updatable in the JavaScript layer data
- Content sections use semantic HTML for easy text updates
- Images can be optimized and replaced following the same naming conventions

## 📈 Analytics & Monitoring

### Performance Monitoring
- Real-time performance tracking
- Error logging and reporting
- User interaction analytics
- Accessibility compliance monitoring

### SEO Optimization
- Structured data markup (Schema.org)
- Open Graph and Twitter Card meta tags
- Semantic HTML with proper heading hierarchy
- Optimized loading performance

## 🤝 Contributing

### Content Contributions
- Scientific accuracy is paramount
- Source citations required for all data
- Accessibility standards must be maintained
- Performance impact must be considered

### Technical Contributions
- Follow existing code style and patterns
- Maintain performance budgets
- Test across supported browsers
- Ensure accessibility compliance

## 📚 Sources & References

### Scientific Sources
- US Geological Survey (USGS)
- NASA Earth Observatory
- American Geophysical Union (AGU)
- Science Magazine
- Nature Geoscience

### Technical References
- Web Content Accessibility Guidelines (WCAG) 2.1
- WAI-ARIA Authoring Practices
- CSS Grid Layout Module Level 1
- Intersection Observer API

## 📄 License

This project is created for educational purposes. Scientific content is based on publicly available research. Web technologies follow modern standards and best practices.

## 🙏 Acknowledgments

- Scientific community for continuous research and data
- Web accessibility community for guidelines and best practices
- Open source developers whose tools make projects like this possible

---

*Built with modern web technologies, accessibility in mind, and respect for scientific accuracy.*