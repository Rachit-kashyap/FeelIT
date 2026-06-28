# API Route Documentation

> Base API prefix: `/api/${process.env.APP_VERSION}`
>
> Example default prefix used in this document: `/api/v1`

## Active Routes

### 1. User Authentication Routes

#### POST `/api/v1/user/auth/register`
- Description: Register a new user.
- Request body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "adminCode": "ADMIN_CODE_IF_AVAILABLE"
}
```
- Notes:
  - `adminCode` is optional. If it matches `process.env.ADMIN_REGISTRATION_CODE`, the new account may be created as an admin.
  - The server also returns a verification link in the response for testing.

#### POST `/api/v1/user/auth/login`
- Description: Login with email and password.
- Request body:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

#### GET `/api/v1/user/auth/verify/:token`
- Description: Verify email using the token sent at registration.
- Path parameter:
  - `token`: `abc123tokenexample`
- Example URL:
  - `/api/v1/user/auth/verify/abc123tokenexample`

#### POST `/api/v1/user/auth/newlink`
- Description: Generate a new email verification link.
- Request body:
```json
{
  "email": "john@example.com"
}
```

#### GET `/api/v1/user/auth/logout`
- Description: Logout the current user.
- Request body: none
- Notes: Clears the authentication cookie.

---

### 2. Protected User Routes
> These routes require authentication middleware (`authenticate`).

#### GET `/api/v1/user/profile`
- Description: Get the logged-in user's profile.
- Request body: none
- Notes: Uses the authenticated user from `req.user`.

#### PUT `/api/v1/user/profile`
- Description: Update the logged-in user's profile.
- Request body:
```json
{
  "name": "John Doe Updated",
  "password": "newpassword123",
  "profileImage": "https://example.com/avatar.jpg"
}
```
- Notes:
  - All fields are optional.
  - If `password` is provided, it must be at least 6 characters.

---

### 3. Admin Routes
> These routes require both authentication and admin authorization (`authenticate` + `authenticate.isAdmin`).

#### POST `/api/v1/admin/createAdmin`
- Description: Create an admin profile for the authenticated user.
- Request body:
```json
{
  "phone": "9999999999",
  "shopName": "My Shop",
  "gstNumber": "22AAAAA0000A1Z5",
  "panNumber": "ABCDE1234F",
  "address": {
    "street": "123 Main St",
    "city": "New Delhi",
    "state": "Delhi",
    "zip": "110001"
  },
  "bankDetails": {
    "accountNumber": "1234567890",
    "ifsc": "HDFC0001234",
    "bankName": "HDFC Bank"
  },
  "shopDescription": "Best shop for electronics",
  "shopLogo": "https://example.com/logo.png"
}
```
- Notes:
  - `shopName`, `gstNumber`, and `panNumber` are validated for uniqueness.

#### GET `/api/v1/admin/getAdminProfile`
- Description: Retrieve the admin profile for the authenticated user.
- Request body: none

#### PUT `/api/v1/admin/updateAdminProfile`
- Description: Update the admin profile for the authenticated user.
- Request body:
```json
{
  "phone": "8888888888",
  "shopName": "Updated Shop",
  "gstNumber": "22AAAAA0000A1Z5",
  "panNumber": "ABCDE1234F",
  "address": {
    "street": "456 New Road",
    "city": "New Delhi",
    "state": "Delhi",
    "zip": "110002"
  },
  "bankDetails": {
    "accountNumber": "0987654321",
    "ifsc": "ICIC0005678",
    "bankName": "ICICI Bank"
  },
  "shopDescription": "Updated description",
  "shopLogo": "https://example.com/new-logo.png"
}
```
- Notes:
  - Only the provided fields are updated.
  - Uniqueness checks are performed on `shopName`, `gstNumber`, and `panNumber` if they change.

#### DELETE `/api/v1/admin/deleteAdmin`
- Description: Delete the authenticated user's admin profile.
- Request body: none

---

## Commented / Inactive Routes
> These routes exist in route files but are currently commented out and not mounted in `Server.js`.

- `GET /api/v1/products`
- `GET /api/v1/products/:id`
- `POST /api/v1/products/:productId/buy`
- `POST /api/v1/orders`
- `GET /api/v1/orders/my`
- `GET /api/v1/orders/:id`

---

## Notes
- `process.env.APP_VERSION` is used in `Server.js` as the version segment.
- Authentication is applied at the user route group and admin route group.
- Admin route group also uses `authenticate.isAdmin`.
- Use cookies or the configured token mechanism for protected routes.
