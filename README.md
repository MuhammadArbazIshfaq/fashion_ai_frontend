# Fashion AI Frontend

A modern React + TypeScript frontend application for AI-powered fashion recommendations.

## Features

- 🤖 **AI Fashion Recommendations**: Upload a selfie or take a photo to get personalized fashion recommendations
- 📸 **Camera Integration**: Built-in webcam support for taking selfies
- 👗 **Product Management**: Create, edit, and delete fashion products
- 🎨 **Modern UI**: Beautiful, responsive design with SCSS modules
- 🧭 **Navigation**: Clean routing with React Router

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: SCSS Modules + CSS3
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Build Tool**: Vite
- **Package Manager**: npm

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd fashion-ai-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Update the `.env` file with your backend API URL:
```
VITE_API_URL=http://localhost:3000/api
```

5. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Layout/          # Main layout wrapper
│   ├── Navbar/          # Navigation bar
│   ├── ProductCreateForm/  # Product creation form
│   ├── ProductList/     # Product listing and management
│   └── UploadSelfie/    # Selfie upload and AI recommendations
├── pages/               # Page components
│   ├── HomePage/        # Landing page with AI recommendations
│   ├── ProductsPage/    # Product gallery page
│   └── ProductCreatePage/  # Product creation page
├── api.ts              # API client configuration
├── types.ts            # TypeScript type definitions
├── App.tsx             # Main app component with routing
└── main.tsx            # Application entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Features Overview

### AI Fashion Recommendations
- Upload photos or use webcam to take selfies
- Get AI-powered fashion recommendations based on your style
- View recommended products with details and pricing

### Product Management
- Create new fashion products with images
- Edit existing products inline
- Delete products with confirmation
- View all products in a responsive grid layout

### Modern UI/UX
- Responsive design that works on all devices
- SCSS modules for organized styling
- Smooth animations and transitions
- Intuitive navigation with active states

## Backend Integration

This frontend expects a Rails backend API with the following endpoints:

- `GET /api/products` - Get all products
- `POST /api/products` - Create a new product
- `PUT /api/products/:id` - Update a product
- `DELETE /api/products/:id` - Delete a product
- `POST /api/users/1/recommendations` - Get AI recommendations

## Environment Variables

- `VITE_API_URL` - Backend API base URL (required)

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License.
