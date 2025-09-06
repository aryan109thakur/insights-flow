# Assumptions

This document outlines the assumptions made during the development of the Campaigns & Learnings frontend application.

## Authentication

### Auth Endpoint
- **Assumed**: `POST /api/auth/login` returns `{ token: string, user: User }`
- **If different**: Update `AuthService.login()` method to match your API response format
- **Example**: If your API returns `{ accessToken, userInfo }`, update the service accordingly

### Token Management
- **No refresh token flow**: Implemented basic JWT without automatic token renewal
- **Storage**: JWT stored in localStorage (consider httpOnly cookies for production)
- **Expiration**: Frontend doesn't handle token expiration automatically

## API Design

### Backend Support
- **Query parameters**: Backend supports `page`, `limit`, `search`, `isActive` on `GET /api/campaigns`
- **Pagination**: API returns `{ data: [], meta: { total, page, limit } }` format
- **Error responses**: Standard error format with `{ error: string, code: string }`

### Anonymous Masking
- **Backend enforcement**: Backend already masks anonymous authors in responses
- **Frontend safety**: Frontend still enforces display rules as additional safety measure
- **Display logic**: Non-admin/non-author users see "Anonymous" for anonymous learnings

## Data Models

### User Roles
- **Assumed roles**: `admin` and `member` only
- **If different**: Update role checks in components and guards
- **Example**: If you have `super-admin`, `manager`, `viewer` roles, update accordingly

### Campaign Status
- **Boolean active**: `isActive: boolean` field for campaign status
- **If different**: Update filtering logic in campaigns service
- **Example**: If you use `status: 'active' | 'inactive' | 'archived'`, update accordingly

## UI/UX Decisions

### File Uploads
- **Not implemented**: No file upload functionality in this sprint
- **Future consideration**: Add support for learning attachments, campaign images

### Common Themes
- **Placeholder**: Implemented as placeholder page
- **UX pending**: Waiting for final UX design for aggregated learnings view

### Concurrency
- **No ETag support**: No optimistic locking or conflict resolution
- **Race conditions**: Possible with concurrent edits (documented in TODO)

## Development Environment

### Mock Data
- **Development only**: Mock data provided for local development
- **Production**: Remove `MOCK_API=true` and connect to real backend
- **Data format**: Mock data matches expected API response format

### TypeScript Configuration
- **Strict mode disabled**: For development velocity
- **Production consideration**: Enable strict mode for production builds
- **Type safety**: Services use proper interfaces, components use `any` sparingly

## Performance

### Caching
- **Basic caching**: Campaign list cached in StateService
- **No advanced caching**: No service worker or advanced caching strategies
- **Optimistic updates**: Used for simple operations (delete, update)

### Bundle Size
- **PrimeNG**: Full PrimeNG library included
- **Tree shaking**: Angular's build process should handle unused code
- **Lazy loading**: Components loaded on-demand via routing

## Security

### XSS Protection
- **Angular sanitization**: Angular's built-in XSS protection enabled
- **User input**: All user inputs properly sanitized
- **Content display**: Learning content displayed safely

### CSRF Protection
- **Not implemented**: No CSRF tokens in current implementation
- **Backend responsibility**: CSRF protection should be handled by backend
- **Consideration**: Add CSRF tokens if required by backend

## Browser Compatibility

### Modern Browsers
- **ES2022 target**: TypeScript compiled to ES2022
- **No polyfills**: No additional polyfills for older browsers
- **Progressive enhancement**: Basic functionality should work in older browsers

## Error Handling

### API Errors
- **Standard format**: Expects `{ error: string, code: string }` format
- **User feedback**: All errors shown via toast notifications
- **Fallback**: Generic error messages for unexpected errors

### Network Issues
- **No retry logic**: No automatic retry for failed requests
- **Offline handling**: No offline functionality implemented
- **Loading states**: Basic loading indicators for async operations

## Future Considerations

### Scalability
- **State management**: Consider NgRx for complex state management
- **Virtual scrolling**: For large lists (campaigns, learnings)
- **Infinite scroll**: Alternative to pagination for better UX

### Accessibility
- **Basic ARIA**: PrimeNG components include basic accessibility
- **Keyboard navigation**: Standard keyboard navigation supported
- **Screen readers**: Basic screen reader support via PrimeNG

### Internationalization
- **English only**: No i18n implementation
- **Future ready**: Structure supports easy i18n addition
- **Date formats**: Uses browser's locale for date formatting

## Backend Integration Notes

### API Versioning
- **No versioning**: Assumes `/api/` prefix without version
- **If versioned**: Update `API_BASE_URL` to include version (e.g., `/api/v1/`)

### CORS
- **Development**: CORS configured for `localhost:4200`
- **Production**: Update CORS settings for production domain

### Rate Limiting
- **Not handled**: No rate limiting implementation
- **Backend responsibility**: Rate limiting should be handled by backend
- **User feedback**: Consider showing rate limit errors to users
