# CHECKiT - Smart Weather App [🌤️](https://dn-checkit.vercel.app/)

A beautiful, responsive weather application with cinematic animations and real-time weather data.

## Problem Statement

Traditional weather apps often lack visual appeal and user engagement. CHECKiT addresses this by providing:

- **Real-time weather data** with accurate forecasts
- **Cinematic user experience** with animated backgrounds
- **Responsive design** that works on all devices
- **Intuitive interface** with search history and quick access
- **Theme customization** with dark/light mode support

## Tech Stack Used

### Frontend
- **HTML5** - Semantic structure and accessibility
- **CSS3** - Advanced animations, flexbox, grid, and responsive design
- **JavaScript (ES6+)** - Dynamic content and API integration
- **Font Awesome** - Beautiful icons
- **Google Fonts** - Typography (Playfair Display & Inter)

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Weather API** - Real-time weather data - https://openweathermap.org/

### Database
- **Supabase**- Structured arranged data


### Deployment
- **Render** - Backend hosting
- **Static Hosting** - Frontend deployment (Netlify&Vercel)

## Steps to Run the Project

### Prerequisites
- Web browser (Chrome, Firefox, Safari, Edge)
- Internet connection
- Backend server running (for full functionality)

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/DnN04/alexa-task.git
   cd checkit-weather-app
   ```

2. **Backend Setup** (if running locally)
   ```bash
   cd backend
   npm install
   npm start
   ```
   Backend will run on `http://localhost:3000`

3. **Frontend Setup**
   - Open `index.html` in your browser
   - Or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx http-server
   ```
## 📱 Features

### Core Features
- **Real-time Weather** - Get current weather for any city
- **Search History** - Quick access to recently searched cities
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Dark/Light Theme** - Toggle between themes
- **Auto-scroll** - Smooth scrolling to results

###  Technical Features
- **API Integration** - RESTful weather data
- **Error Handling** - User-friendly error messages
- **Loading States** - Beautiful loading animations
- **Local Storage** - Persistent search history

### Live Demo
- **CHECKiT**: [link 1](https://dn-checkit.vercel.app/)
               [link 2](https://dncheckit.netlify.app/)

### DEPLOYMENTS:
- **FRONTEND** : [VERCEL](https://dn-checkit.vercel.app/)
- **BACKEND** : [RENDER](https://checkit-backend-tz0i.onrender.com)

## Screenshots & Demo
![LIGHT MODE](<images/Screenshot 2025-10-14 151744.png>)
![RESULT](<images/Screenshot 2025-10-14 151808.png>)
![DARK MODE](<images/Screenshot 2025-10-14 151831.png>)

## Usage Instructions

1. **Search Weather**
   - Enter city name in search box
   - Click "Check" or press Enter
   - View detailed weather information

2. **Theme Toggle**
   - Click moon/sun icon in header
   - Instantly switches between themes
   - Persists user preference

3. **Search History**
   - Click on recent search chips
   - Automatically populates search field
   - Limited to 5 most recent searches

4. **Contact Links**
   - Hover over "Contact" button
   - Access social media profiles
   - Smooth hover animations

## Troubleshooting

### Common Issues

1. **City Not Found**
   - Check spelling of city name
   - Try different city names
   - Ensure internet connection

2. **Backend Connection Issues**
   - Verify backend URL in configuration
   - Check if backend service is running
   - Review browser console for errors

3. **Styling Issues**
   - Clear browser cache
   - Check CSS file loading
   - Verify font imports

### Browser Support
- Chrome 
- Firefox 
- Safari 
- Edge 


**Built with ❤️ and lots of ☕**

*"Weather shouldn't just be data - it should be an experience"* 