# Person Registration Web App

A simple, clean web application built with React.js to register and manage persons efficiently.

## 🎯 Features

### ✅ Core Functionality
- **Register Person**: Add new persons with first name, last name, email, phone, age, and gender
- **Display List**: View all registered persons in an organized list
- **Data Persistence**: Automatically saves data to browser's localStorage
- **Delete Person**: Remove registered persons from the list
- **Form Validation**: Real-time validation with clear error messages

### 📋 Validation Rules
- **First Name** - Required, text only
- **Last Name** - Required, text only
- **Email** - Required, valid email format (user@domain.com)
- **Phone** - Optional, must be 10 digits if provided
- **Age** - Optional, must be numeric (1-150)
- **Gender** - Optional (Male / Female / Other)

## 🛠 Tech Stack

- **Framework**: React.js 18+
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: React Hooks (useState, useEffect, useMemo)
- **Storage**: Browser LocalStorage

## 📁 Project Structure

```
TASK_08/
├── src/
│   ├── components/
│   │   ├── PersonForm.jsx      # Form component with validation
│   │   └── PersonList.jsx      # List/Table display component
│   ├── App.jsx                 # Main app component with state
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles + Tailwind
├── index.html                  # HTML template
├── package.json                # Dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone or navigate to the project**
   ```bash
   cd TASK_08
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 📖 Usage

### Registering a Person

1. Fill in the registration form:
   - Enter first and last name (required)
   - Enter valid email (required)
   - Optionally enter phone (10 digits) and age
   - Select gender from dropdown
2. Click the "Submit" button
3. See the success message
4. New person appears in the list instantly

### Viewing Persons

- **Card View** (Right panel): See all persons with their details
- **Table View** (Bottom): Detailed table with all information
- Persons are sorted by registration time (newest first)

### Deleting a Person

- Click the "Delete" button on any person card or table row
- Person is removed instantly

## ✨ Key Features & Highlights

### Component Architecture
```
App (State Management)
├── PersonForm (Registration & Validation)
└── PersonList (Display & Delete)
```

### Validation Features
- ✓ Real-time error clearing as user types
- ✓ Clear error messages for each field
- ✓ Email format validation using regex
- ✓ Phone format validation (10 digits only)
- ✓ Age range validation (1-150)
- ✓ Visual error indicators (red borders & backgrounds)

### Performance Optimizations
- ✓ useMemo for sorted persons list
- ✓ Efficient re-renders using React hooks
- ✓ localStorage integration for data persistence
- ✓ No unnecessary component re-renders

### UI/UX Features
- ✓ Responsive design (mobile, tablet, desktop)
- ✓ Clean, modern interface with Tailwind CSS
- ✓ Success notification with auto-dismiss
- ✓ Smooth transitions and hover effects
- ✓ Two view modes: Cards and Table
- ✓ Intuitive form layout

## 🧪 Acceptance Criteria Met

### AC1 — Register Person
✅ **Given** I am on the registration page  
✅ **When** I fill all required fields and submit  
✅ **Then** The person is added to the list and a success message appears

### AC2 — Show Person List
✅ **Given** persons have been added  
✅ **When** I open the person list  
✅ **Then** I see all person details in both card and table views

### AC3 — Validation
✅ **Given** the form is empty  
✅ **When** I click submit  
✅ **Then** I see validation errors for required fields

## 📝 Code Quality

- ✓ Functional components with React hooks
- ✓ Comprehensive code comments
- ✓ Reusable component structure
- ✓ Clean folder organization
- ✓ Follows React best practices
- ✓ Proper error handling
- ✓ State management with hooks

## 🔧 Configuration Files Explained

| File | Purpose |
|------|---------|
| `vite.config.js` | Vite build configuration with React plugin |
| `tailwind.config.js` | Tailwind CSS theming and customization |
| `postcss.config.js` | PostCSS plugins for Tailwind processing |
| `package.json` | Dependencies and scripts |

## 📦 Dependencies

### Production
- `react@18.2.0` - UI library
- `react-dom@18.2.0` - DOM rendering

### Development
- `vite@5.0.2` - Build tool
- `tailwindcss@3.3.5` - Utility-first CSS framework
- `postcss@8.4.31` & `autoprefixer@10.4.16` - CSS processing
- `@vitejs/plugin-react@4.2.0` - React support for Vite

## 🎨 Customization

### Add More Fields
Edit `src/components/PersonForm.jsx`:
1. Add new field to `formData` state
2. Add input element to form
3. Add validation logic
4. Update `personData` object

### Change Styling
- Modify Tailwind classes in JSX files
- Update `tailwind.config.js` for theme customization
- Edit `src/index.css` for global styles

### Change Storage
Replace localStorage with:
- Mock API endpoint
- JSON Server
- Firebase
- Any backend service

## 🚨 Troubleshooting

### Port 5173 Already in Use
```bash
npm run dev -- --port 3000
```

### Dependencies Not Installing
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Styles Not Applying
Ensure Tailwind is properly configured:
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔐 Data Privacy

- All data stored locally in browser
- No data sent to external servers
- Clear localStorage manually if needed: `localStorage.removeItem('persons')`

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

## ❓ FAQ

**Q: How do I clear all data?**
A: Open browser console and run: `localStorage.removeItem('persons')`

**Q: Can I export the data?**
A: You can access data via: `JSON.parse(localStorage.getItem('persons'))`

**Q: Is this production-ready?**
A: For learning purposes, yes. For production, consider adding authentication, backend API, and database.

---

**Happy registering! 🎉**
