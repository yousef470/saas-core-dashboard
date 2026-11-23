# SaaS Core Pro — Admin Dashboard & SaaS Template

A modern, responsive, and customizable **React Admin Dashboard & SaaS Template** built for startups, SaaS products, agencies, freelancers, and developers.

SaaS Core Pro provides a frontend foundation featuring authentication, role-based permissions, CRM, analytics, billing, orders, products, users, Kanban, calendar, internal chat, customer management, a dedicated customer portal, support chat, settings, customizable landing pages, dynamic pricing, and a demo checkout workflow.

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- React Router DOM
- Framer Motion
- Recharts
- React Big Calendar
- Lucide React
- React Icons
- LocalStorage

---

## Live Preview

**Demo:**
https://dist-pi-nine-99.vercel.app/

The demo uses browser-based LocalStorage data to demonstrate the template's interface, workflows, account flows, customer portal, chat integration, pricing, checkout, and frontend functionality.

---

## Overview

SaaS Core Pro is a **frontend Admin Dashboard and SaaS Template**, not a complete SaaS backend or hosted SaaS product.

It provides a structured frontend foundation that developers can customize and connect to their own:

- Backend services
- REST or GraphQL APIs
- Databases
- Authentication providers
- Payment gateways
- Cloud infrastructure

The project includes reusable components, Context providers, custom hooks, services, configuration, localization, theme management, permissions, customer portal functionality, checkout workflows, CRM, chat, and LocalStorage-based demo persistence.

---

## Key Features

### 1. Admin Dashboard

- Modern dashboard overview
- Statistics and business metrics
- Revenue overview
- Recent transactions
- Team members
- Activity timeline
- Subscription plan overview
- Responsive layouts
- Light and dark themes
- Permission-aware navigation

### 2. CRM

- Customer management
- Customer directory
- Add, edit, and delete customers
- Customer details and profiles
- Search and status filtering
- Pricing-plan filtering
- Subscription information
- Revenue tracking by plan
- Invoice information
- Next billing date
- Customer assignments
- Primary and multiple employee assignments
- CSV export
- Pagination
- Responsive layouts

CRM is integrated with the customer account lifecycle and Customer Portal.

### 3. Customer Account Lifecycle

The frontend account model supports:

- Owner accounts
- Normal accounts
- Employee accounts
- Customer accounts

**Registration:**

- The first registered account becomes the Owner.
- Additional registrations create Normal accounts.
- Registration does not automatically create employees.

**Employee Accounts:**

- Employee creation from the Users area
- Role and job title assignment
- Status and contact information
- Salary, allowances, and deductions
- Login credentials
- Activity history
- Permissions
- Conversion of existing Normal accounts into Employee accounts while preserving their account identity and credentials

**Customer Accounts:**

- Dedicated customer accounts
- Customer account creation through supported customer workflows
- Access to the dedicated Customer Portal

### 4. Customer Portal

A dedicated customer-facing interface with separate navigation from the Admin Dashboard.

Portal pages include:

- Customer Dashboard
- My Account
- My Orders
- My Products
- My Subscription
- Billing
- Downloads
- Notifications
- Support

Features include:

- Customer profile management
- Order history
- Product information
- Subscription information
- Billing information
- Downloads area
- Customer notifications
- Customer support
- Arabic and English
- RTL and LTR layouts
- Light and dark themes
- Responsive layouts
- Dynamic branding

The portal reuses the project's existing account, CRM, order, pricing, notification, and chat architecture where appropriate.

### 5. Customer Support Chat

The Customer Portal includes a support chat connected to the Admin Dashboard chat system.

Customers can communicate with:

- Owner
- Assigned employees

The conversation architecture maintains relationships between customer accounts, CRM records, and support conversations.

The included chat is a frontend/demo implementation. It does not include an external WebSocket server or hosted real-time messaging backend.

### 6. Internal Chat

- Team conversations
- Customer conversations
- Lead conversations
- Conversation lists and categories
- Lead and customer filtering
- Lead and customer details
- Message editing and deletion
- Message reactions
- Pinned messages
- Reply-to-message functionality
- Image messages
- Multiple-image messages
- File attachments
- Message previews
- Employee-specific customer conversations
- Owner/Admin customer conversation visibility
- Conversation read state
- Message delivery state

The chat architecture supports integration between Admin Dashboard Chat and Customer Portal Support.

### 7. Analytics

- Analytics dashboard
- Revenue analysis
- Customer statistics
- Plan-based metrics
- Activity metrics
- Performance-oriented dashboard views
- Responsive charts and data visualization

Analytics use the application's existing frontend demo data.

### 8. Billing

- Billing overview
- Billing metrics
- Billing history
- Payment card interface
- Billing goals
- Customer financial information
- Subscription information
- Employee payroll information
- Withdrawal interface
- Transaction information
- Responsive billing dashboard

### 9. Orders

- Order management
- Order status tracking
- Search and filtering
- Date filtering
- Bulk selection and deletion
- Export functionality
- Order details
- Customer and plan information
- Payment and transaction information
- Invoice information
- Responsive tables and cards

Orders are also used by the Customer Portal to display customer order history.

### 10. Products

- Product management
- Product listing
- Product administration workflows
- Product details
- Product status management
- Responsive product layouts

Products can also be displayed in the Customer Portal.

### 11. Users & Employees

- User directory
- Employee management
- Add employees
- Convert Normal accounts into employees
- Edit and delete users
- User details
- Role assignment
- Job title management
- Employee status management
- Employee credentials
- Salary, allowances, and deductions
- Activity history
- Owner account protection
- Customer account creation

The system prevents deleting the currently logged-in account.

### 12. Role-Based Access Control

Default roles:

- Owner
- Admin
- Editor
- User

Permission features:

- Module-based permissions
- View, Create, Edit, Delete, and Manage permissions
- Custom roles
- Permission management
- Owner-level protection
- Permission-based navigation
- Permission-based route protection

Permissions can be configured from the Settings area.

### 13. Kanban

- Kanban board
- Task columns and cards
- Add, edit, and delete tasks
- Assignee selection
- Drag-and-drop workflow
- Responsive task layouts

### 14. Calendar

- Calendar dashboard
- Month-based calendar views
- Event-oriented interface
- Event management
- Responsive calendar layout

### 15. Customizable Landing Page

Includes the following sections:

- Navbar
- Hero
- Statistics
- Features
- Showcase
- Pricing
- Testimonials
- FAQ
- Integrations
- CTA
- Footer
- Landing chat

Landing sections can be enabled or disabled through the Landing Page Customizer.

### 16. Landing Page Customizer & Branding

Manage and customize:

- Hero content and buttons
- Hero image
- Hero statistics
- Hero technology stack
- Navbar branding and links
- Authentication controls
- Features
- Showcase
- Pricing
- Statistics
- Testimonials
- FAQ
- CTA
- Footer
- Integrations

Navbar branding supports configurable logos, brand names, company subtitles, navigation links, and authentication controls.

Branding configuration can also be reused across authenticated interfaces, including the Customer Portal.

### 17. Dynamic Pricing

Plan management includes:

- Plan name
- English and Arabic content
- Plan description
- Price
- Features
- Popular plan flag
- Premium plan flag
- Add, edit, and delete plans
- Reset pricing
- LocalStorage persistence

Pricing changes can be reflected across the Landing Page, Chat categories, Checkout, and customer purchase workflows.

### 18. Checkout

A frontend demo checkout workflow featuring:

- Dynamic plan selection
- Customer information
- Billing information
- Payment method interface
- Coupon codes
- Discount calculation
- Checkout validation
- Processing state
- Success and cancellation pages
- Order ID
- Transaction ID
- Invoice ID
- Invoice information
- Invoice PDF generation

**Checkout restrictions:**

- Employee accounts cannot perform customer subscription purchases.
- The system prevents consecutive duplicate purchases of the same plan when the latest completed order already belongs to that plan.

### 19. Demo Payment Architecture

The payment system is intentionally implemented as a frontend/demo workflow.

It includes service-level abstractions that can later be connected to a real payment provider.

**No live payment gateway, real payment processing, or payment credentials are included.**

### 20. Invoices

Invoice information can include:

- Invoice ID
- Order ID
- Transaction ID
- Customer information
- Selected plan
- Payment method
- Subtotal
- Discount
- Tax
- Total
- Purchase date and time

Invoice information can be displayed and exported as PDF.

### 21. Authentication

- Login
- Registration
- Forgot password
- Reset password
- Session handling
- Protected routes
- Permission-based routes
- Customer routes
- Customer workspace access
- User profile management
- Password update
- Logout
- Account deletion

Authentication is implemented for frontend/demo purposes using LocalStorage. Production applications should connect these workflows to secure server-side authentication and authorization infrastructure.

### 22. Settings

**Profile:**

- Name
- Email
- Phone
- Company
- Job title
- Country
- Bio
- Avatar

**Appearance & Preferences:**

- Light and dark mode
- Language switching
- Notification preferences
- Browser notification preference
- Security alerts
- Product update preference
- Marketing email preference
- Maintenance mode

**Security:**

- Security score
- Profile/security checklist
- Password update
- Password strength validation
- Two-factor authentication setting
- Logout session action
- Account deletion

**Administration:**

- Roles management
- Permissions management
- Job titles management

Security and authentication features are frontend/demo implementations. Production applications require secure server-side authentication and authorization.

---

## Localization & RTL

- English and Arabic
- RTL and LTR layouts
- Localized dashboard content
- Localized landing page content
- Localized pricing
- Localized checkout
- Localized Customer Portal
- Localized interface controls

The localization structure is designed to make additional languages easier to add.

## Theme System

- Light theme
- Dark theme
- Centralized theme handling
- Theme-aware dashboard components
- Theme-aware landing components
- Theme-aware Customer Portal
- Persistent client-side preferences

## UI & Animation

- Tailwind CSS
- Framer Motion
- Lucide React
- React Icons
- Responsive layouts
- Animated transitions
- Reusable cards
- Modals
- Filters
- Forms
- Tables
- Dashboard widgets
- Responsive navigation
- Hover states
- Interactive controls

---

## Data & Persistence

The current demo architecture uses **LocalStorage** for client-side persistence.

Examples include:

- Users and sessions
- Notifications
- Pricing
- CRM customers
- Orders
- Conversations and chat messages
- Landing page configuration
- Roles and permissions
- Settings
- Calendar events
- Other dashboard data

The project uses service abstractions and React Context providers to organize frontend logic and make future backend integration easier.

### Data Relationships

The current frontend architecture maintains relationships between major business concepts:

**User Account → CRM Customer → Orders → Pricing / Plan → Customer Portal → Conversations → Support Team Assignment**

Customer accounts can be associated with CRM records through the customer account identifier.

---

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── charts/
│   ├── checkout/
│   ├── dashboard-pages/
│   ├── landing/
│   ├── landing-customizer/
│   ├── layout/
│   ├── portal/
│   ├── tables/
│   └── ui/
├── config/
├── context/
├── data/
├── hooks/
├── locales/
├── pages/
├── routes/
├── services/
├── styles/
├── App.jsx
└── index.css

public/
├── products/
├── favicon.svg
└── icons.svg

branding/
docs/
```

---

## Installation

### Requirements

- Node.js
- npm

### Setup

1. Extract the downloaded package.
2. Open the project folder in a terminal.
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in the terminal.

### Production Build

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## Important Notes

SaaS Core Pro is a frontend template, not a production-ready hosted SaaS application.

The included demo architecture uses LocalStorage and client-side services.

The following are not included:

- Production backend
- Database server
- Real payment gateway integration
- Hosted authentication service
- External WebSocket messaging server
- Cloud storage infrastructure

Developers should integrate their own backend, database, authentication, payment, and infrastructure services before using the template as a production SaaS application.

---

## License

This product is provided under the license terms included in `LICENSE.txt` and the applicable marketplace license terms.

The original template and its source code remain the intellectual property of Yousef Ahmed.

---

## Support

For product support, installation questions, or technical assistance, use the official support channel provided through the marketplace where the product was purchased.

---

**SaaS Core Pro — A frontend foundation for building modern SaaS applications.**
