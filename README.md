# Trezzo Web Admin Dashboard

A modern, responsive admin dashboard for the Trezzo Nigerian fintech platform built with React, TypeScript, and Vite.

## 🚀 Features

- **Modern React Stack**: Built with React 18, TypeScript, and Vite
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Dark Mode**: Built-in dark/light theme support
- **Authentication**: JWT-based authentication with role-based access control
- **Real-time Updates**: WebSocket integration for live data updates
- **Data Visualization**: Charts and analytics with Recharts
- **Form Handling**: React Hook Form with Zod validation
- **State Management**: TanStack Query for server state
- **Testing**: Comprehensive test suite with Vitest and Testing Library
- **Performance**: Code splitting, lazy loading, and optimization

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, CSS Modules
- **State Management**: TanStack Query, React Context
- **Forms**: React Hook Form, Zod validation
- **UI Components**: Lucide React icons, custom components
- **Charts**: Recharts
- **Testing**: Vitest, Testing Library
- **Linting**: ESLint, Prettier
- **Git Hooks**: Husky, lint-staged

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd web-admin-repo
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp env.example .env
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3001`.

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run typecheck` - Run TypeScript type checking
- `npm test` - Run tests

## 🏗️ Project Structure

```
src/
├── app/                    # App-level components and providers
│   ├── providers/         # Context providers
│   ├── routes.tsx         # Route configuration
│   └── rbac.ts           # Role-based access control
├── components/            # Reusable UI components
├── pages/                # Page components
├── hooks/                # Custom React hooks
├── lib/                  # Utility libraries
│   ├── api.ts           # API client
│   ├── storage.ts       # Storage utilities
│   └── utils.ts         # General utilities
├── styles/               # Global styles
└── test/                 # Test setup
```

## 🛣️ Routes

- `/login` - Authentication page
- `/dashboard` - Main dashboard with KPIs and analytics
- `/users` - User management list
- `/users/:id` - Individual user details
- `/kyc/review` - KYC submission review
- `/savings/templates` - Savings plan templates management
- `/investments/products` - Investment products management
- `/transactions` - Transaction history and monitoring
- `/reports` - Analytics and reporting dashboard
- `/settings` - System configuration
  - `/settings/roles` - Roles and permissions management
  - `/settings/limits` - Transaction limits and fees configuration

## 🔐 Authentication

The admin dashboard uses JWT-based authentication with the following features:

- Access and refresh tokens
- Automatic token refresh
- Role-based access control (RBAC)
- Protected routes
- Session management

## 🎨 Theming

The application supports both light and dark themes:

- Automatic theme detection
- Manual theme toggle
- Persistent theme preference
- Tailwind CSS integration

## 📊 Data Management

- **TanStack Query**: For server state management
- **Optimistic Updates**: For better UX
- **Error Handling**: Comprehensive error boundaries
- **Loading States**: Skeleton loaders and spinners
- **Caching**: Intelligent caching strategies

## 🧪 Testing

The project includes comprehensive testing:

- **Unit Tests**: Component and utility testing
- **Integration Tests**: API integration testing
- **E2E Tests**: End-to-end user flows
- **Test Coverage**: Coverage reporting

## 🚀 Deployment

### Production Build

```bash
npm run build
```

### Environment Variables

Required environment variables:

```env
VITE_API_BASE_URL=http://localhost:3000/api/v1
VITE_JWT_STORAGE_KEY=trezzo_admin_token
VITE_REFRESH_TOKEN_KEY=trezzo_admin_refresh_token
VITE_APP_NAME=Trezzo Admin
VITE_APP_VERSION=1.0.0
VITE_APP_ENVIRONMENT=production
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🇳🇬 Nigerian Context

This admin dashboard is specifically designed for the Nigerian fintech market:

- **Currency**: Nigerian Naira (₦) formatting
- **Phone Numbers**: Nigerian phone number validation and formatting
- **KYC**: BVN and NIN integration
- **Localization**: Nigerian-specific content and examples
- **Compliance**: Nigerian financial regulations compliance

## 🆘 Support

For support and questions:

- Create an issue in the repository
- Contact the development team
- Check the documentation

---

Built with ❤️ for the Nigerian fintech ecosystem
