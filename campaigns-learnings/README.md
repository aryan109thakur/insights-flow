# Campaigns & Learnings Frontend

An Angular + PrimeNG application for managing campaigns and learning insights with role-based access control.

## Features

- **Authentication**: JWT-based login with role-based access
- **Admin Dashboard**: Campaign and user management
- **Member App**: Learning logging and AAR (After Action Review) themes
- **Responsive Design**: Modern UI with PrimeNG components
- **Mock API**: Development-ready with mock data

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd campaigns-learnings

# Install dependencies
npm install

# Start development server
ng serve
```

The application will be available at `http://localhost:4200`

### Environment Configuration

Create environment files in `src/environments/`:

**environment.ts** (development):
```typescript
export const environment = {
  production: false,
  API_BASE_URL: 'http://localhost:3000',
  MOCK_AUTH: true,
  MOCK_API: true
};
```

**environment.prod.ts** (production):
```typescript
export const environment = {
  production: true,
  API_BASE_URL: 'https://api.yourdomain.com',
  MOCK_AUTH: false,
  MOCK_API: false
};
```

## Demo Script

### 1. Login
- Navigate to `http://localhost:4200`
- Use demo credentials: `admin@example.com` / `password`
- You'll be redirected to the admin dashboard

### 2. Admin Features
- **Campaigns Tab**: Create, edit, and manage campaigns
- **Users Tab**: View and manage user accounts
- Create a new campaign to test the functionality

### 3. Member Features
- Navigate to `/app/log-learning`
- Select a campaign from the dropdown
- Create a learning entry (try both named and anonymous)
- Visit `/app/aar-themes` to view all learnings
- Test edit/delete permissions

### 4. Role Testing
- Try accessing admin features as a non-admin user
- Verify proper error handling and redirects

## Project Structure

```
src/
├── app/
│   ├── admin/                 # Admin dashboard components
│   │   ├── admin-page/        # Main admin page with tabs
│   │   ├── campaigns-tab/     # Campaign management
│   │   └── users-tab/         # User management
│   ├── auth/                  # Authentication
│   │   ├── login/             # Login component
│   │   ├── auth.guard.ts      # Route protection
│   │   └── admin.guard.ts     # Admin-only routes
│   ├── app-shell/             # Main app layout
│   ├── core/services/         # Core services
│   │   ├── api.service.ts     # HTTP client wrapper
│   │   ├── auth.service.ts    # Authentication logic
│   │   ├── campaigns.service.ts
│   │   ├── users.service.ts
│   │   ├── membership.service.ts
│   │   ├── learnings.service.ts
│   │   ├── state.service.ts   # App state management
│   │   ├── toast.service.ts   # Notifications
│   │   └── confirm.service.ts # Confirmation dialogs
│   ├── learnings/             # Learning management
│   │   ├── log-learning/      # Create learning entries
│   │   ├── aar-themes/        # View and manage learnings
│   │   └── common-themes/     # Shared themes (placeholder)
│   └── shared/                # Shared components
├── environments/              # Environment configuration
└── mocks/                     # Mock data for development
```

## API Integration

The application is designed to work with the following API endpoints:

### Authentication
- `POST /api/auth/login` - User login

### Users
- `GET /api/users/:userId` - Get user details
- `PUT /api/users/:userId` - Update user

### Campaigns
- `GET /api/campaigns` - List campaigns (with pagination, search, filters)
- `GET /api/campaigns/:campaignId` - Get campaign details
- `POST /api/campaigns` - Create campaign
- `PUT /api/campaigns/:campaignId` - Update campaign
- `GET /api/campaigns/user/:userId` - Get user's campaigns

### Membership
- `GET /api/campaigns/:campaignId/members` - Get campaign members
- `POST /api/campaigns/:campaignId/members` - Add member
- `PUT /api/campaigns/:campaignId/members/:userId` - Update member role
- `DELETE /api/campaigns/:campaignId/members/:userId` - Remove member

### Learnings
- `POST /api/campaigns/:campaignId/learnings` - Create learning
- `GET /api/campaigns/:campaignId/learnings` - List campaign learnings
- `GET /api/campaigns/:campaignId/learnings/:id` - Get learning details
- `PUT /api/campaigns/:campaignId/learnings/:id` - Update learning
- `DELETE /api/campaigns/:campaignId/learnings/:id` - Delete learning
- `GET /api/learnings/group/:groupId` - Get group learnings
- `GET /api/learnings/user/:userId` - Get user learnings

## Development

### Running Tests

```bash
# Unit tests
ng test

# E2E tests (when implemented)
ng e2e
```

### Building for Production

```bash
ng build --configuration production
```

### Mock Mode

When `MOCK_API=true` in environment, the application uses mock data instead of making real API calls. This is useful for:
- Development without backend
- Testing UI components
- Demo purposes

## Key Features

### Authentication & Authorization
- JWT token stored in localStorage
- Automatic token attachment to API requests
- Route guards for protected areas
- Role-based UI elements

### User Experience
- Toast notifications for user feedback
- Confirmation dialogs for destructive actions
- Loading states for async operations
- Responsive design for mobile/desktop

### Data Management
- Optimistic UI updates
- Error handling with user-friendly messages
- Pagination for large datasets
- Search and filtering capabilities

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Follow Angular style guide
2. Use TypeScript strict mode (disabled for velocity)
3. Write unit tests for services
4. Update documentation for new features

## License

[Add your license here]