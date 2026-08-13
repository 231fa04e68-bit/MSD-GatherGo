# GatherGO Frontend

React frontend application for GatherGO Event Management Platform.

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm start
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## 📁 Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/   # Reusable components
│   ├── context/      # React Context API
│   ├── data/         # Static data
│   ├── pages/        # Page components
│   ├── App.js        # Main app component
│   ├── index.js      # Entry point
│   └── index.css     # Global styles
└── package.json
```

## 🎨 Tech Stack

- React 18
- React Router v6
- Context API
- Tailwind CSS
- Font Awesome

## 🔗 API Integration

Update the API base URL in your components to connect to the backend:
```javascript
const API_URL = 'http://localhost:5000/api';
```

## 📝 Notes

- Tailwind CSS is loaded via CDN
- State management uses React Context API
- Routing handled by React Router

