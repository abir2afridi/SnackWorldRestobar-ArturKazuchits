# Snack World Restobar Website

A sophisticated restaurant website inspired by elegant dark-themed design, featuring an interactive menu system and modern responsive layout.

## Features

### Design & Layout
- **Dark Theme**: Elegant black background with gold accents (#d4af37)
- **Typography**: Playfair Display for headings, Open Sans for body text
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern Aesthetics**: Clean lines, professional imagery, and smooth animations

### Interactive Elements
- **Mobile Navigation**: Slide-out navigation menu with hamburger toggle
- **Menu Categories**: Interactive category switching (Салаты, Горячее, Десерты)
- **Carousel System**: Swipeable/clickable carousels for menu items and drinks
- **Auto-advance**: Automatic slideshow functionality every 5-6 seconds
- **Touch Support**: Swipe gestures for mobile carousel navigation

### Sections
1. **Header**: Fixed navigation with logo and social links
2. **Hero**: Full-screen banner with restaurant introduction
3. **Menu (МЕНЮ)**: Interactive food categories with detailed dish presentations
4. **Bar (БАР)**: Drink categories and cocktail showcase
5. **Footer**: Social links and navigation

### Technical Features
- **Smooth Scrolling**: Animated navigation between sections
- **Image Optimization**: Responsive images with proper sizing
- **Performance**: Image preloading and optimized animations
- **Accessibility**: Keyboard navigation and proper semantic HTML
- **Cross-browser**: Compatible with modern browsers

## File Structure
```
/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality and interactions
└── README.md           # Project documentation
```

## Technologies Used
- **HTML5**: Semantic structure and accessibility
- **CSS3**: Advanced styling, Flexbox, Grid, animations
- **JavaScript ES6+**: Modern DOM manipulation and event handling
- **Font Awesome**: Icon library for UI elements
- **Google Fonts**: Playfair Display and Open Sans typography
- **Unsplash**: High-quality placeholder images

## Browser Support
- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

## Installation & Usage

1. **Clone or Download**: Get all files in the same directory
2. **Open**: Launch `index.html` in any modern web browser
3. **Local Server** (optional): For optimal performance, serve via local server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   ```

## Customization

### Colors
The main color scheme uses:
- **Primary Gold**: `#d4af37`
- **Background**: `#1a1a1a`
- **Text**: `#ffffff`
- **Secondary**: `#cccccc`

### Menu Items
Edit the `menuData` object in `script.js` to customize:
- Dish names and descriptions
- Prices
- Categories
- Images

### Styling
Modify `styles.css` for:
- Layout adjustments
- Color scheme changes
- Typography modifications
- Animation timing

## Performance Optimizations
- **Image Lazy Loading**: Optimized image delivery
- **CSS Animations**: Hardware-accelerated transitions
- **Event Delegation**: Efficient event handling
- **Modular JavaScript**: Clean, maintainable code structure

## Responsive Breakpoints
- **Desktop**: 1024px+
- **Tablet**: 768px - 1023px
- **Mobile**: 320px - 767px

## License
This project is open source and available under the MIT License.