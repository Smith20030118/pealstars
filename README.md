⚡ # superDevs - Company Website

A modern, responsive company website for **superDevs**, an elite software development company. Built with React and featuring a stunning dark theme with cyan/blue gradient design.

## 🚀 Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful dark theme with vibrant cyan and gradient accents
- **Smooth Animations**: Engaging animations and transitions throughout
- **Multiple Pages**: Home, About, Services, Portfolio, and Contact pages
- **Contact Form**: Functional contact form with validation
- **Portfolio Showcase**: Filter projects by category (Web/Mobile)
- **Fast Performance**: Optimized for speed and user experience

## 📁 Project Structure

```
superdevs/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navigation.js
│   │   ├── Navigation.css
│   │   ├── Footer.js
│   │   └── Footer.css
│   ├── pages/
│   │   ├── Home.js
│   │   ├── Home.css
│   │   ├── About.js
│   │   ├── About.css
│   │   ├── Services.js
│   │   ├── Services.css
│   │   ├── Portfolio.js
│   │   ├── Portfolio.css
│   │   ├── Contact.js
│   │   └── Contact.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🛠️ Technologies Used

- **React** - UI library
- **React Router** - Client-side routing
- **React Icons** - Icon library
- **CSS3** - Styling with animations and gradients

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd superdevs
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Build for production**
   ```bash
   npm build
   ```

## 🎨 Design Features

### Color Scheme
- **Primary**: #0f0f1e (Dark Background)
- **Accent**: #00d4ff (Cyan)
- **Secondary**: #00ff88 (Lime Green)
- **Text**: #b0b0b0 (Light Gray)

### Components

#### Navigation Bar
- Sticky navigation with smooth scroll
- Responsive mobile menu
- Animated logo with rotation effect
- Hover effects on links

#### Footer
- Quick links section
- Social media icons
- Company information
- Responsive grid layout

#### Pages

**Home**
- Eye-catching hero section
- Animated feature cards
- Call-to-action buttons
- Benefits showcase

**About**
- Company story
- Team statistics
- Company values
- Team member profiles

**Services**
- Service cards with icons
- Feature lists
- Process timeline (5 steps)
- Call-to-action section

**Portfolio**
- Project showcase grid
- Category filtering (All/Web/Mobile)
- Project statistics
- Project cards with tags

**Contact**
- Contact information cards
- Functional contact form
- FAQ section
- Social media links

## 🎯 Key Animations

- **Fade In**: Smooth opacity and position transitions
- **Slide In**: Left and right directional slide animations
- **Float**: Subtle vertical floating effect
- **Glow**: Text glow animation for highlights
- **Hover Effects**: Cards and buttons respond to user interaction

## 📱 Responsive Breakpoints

- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px

All components automatically adjust layout and spacing for optimal viewing on any device.

## 🔧 Customization

### Colors
Edit the CSS variables in `src/index.css` to change the color scheme throughout the site.

### Content
- Update company information in respective page files
- Modify team members in `About.js`
- Add new projects in `Portfolio.js`
- Update services in `Services.js`

### Images/Icons
The current design uses emoji and React Icons. Replace with actual images as needed.

## 🚢 Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Then drag and drop the build folder to Netlify
```

## 📝 License

This project is open source and available under the MIT License.

## 👥 Support

For questions or support, please contact us at hello@superdevs.com

---

**Built with ⚡ and ❤️ by superDevs**