# SaaS Core Pro — Technical Details

## 1. Project Overview

SaaS Core Pro is a frontend SaaS Admin Dashboard Template built with React 19 and Vite.

The project provides a reusable frontend foundation for:

* SaaS applications
* Business dashboards
* CRM systems
* Subscription platforms
* Customer portals
* Billing and order management interfaces
* Customer support systems

The current implementation follows a frontend-first architecture and uses LocalStorage for demo data persistence.

The application is organized around reusable components, React Context, custom hooks, frontend services, routing, configuration, localization, and shared business concepts.

**Important:** SaaS Core Pro is a frontend template, not a complete production SaaS platform. Backend infrastructure and production integrations are not included.

---

## 2. Technology Stack

### Core Technologies

* React 19
* Vite
* JavaScript
* JSX
* React Router DOM

### UI and Styling

* Tailwind CSS
* Framer Motion
* Lucide React
* React Icons
* Responsive layouts
* Light and Dark Mode

### Data Visualization and Interface Libraries

* Recharts
* React Big Calendar

### Application State and Persistence

* React Context
* React Hooks
* LocalStorage
* Browser Storage Events
* Custom Application Events

### Localization

* English
* Arabic
* RTL and LTR layout support

---

## 3. Frontend Architecture

The application follows a modular frontend structure.

Main source directories include:

```text
src/
├── components/
├── config/
├── context/
├── data/
├── hooks/
├── locales/
├── pages/
├── routes/
├── services/
├── styles/
├── translations/
└── utils/
```

Each directory has a specific responsibility.

The structure separates visual components, application state, data operations, routing, localization, and shared utilities.

---

## 4. Components Architecture

The components directory contains reusable visual and functional building blocks.

Typical component areas include:

```text
components/
├── charts/
├── chat/
├── checkout/
├── landing/
├── layout/
├── portal/
├── settings/
├── showcase/
├── stats/
├── tables/
├── testimonials/
├── ui/
└── dashboard-pages/
```

Larger dashboard modules can have dedicated component folders to keep their functionality organized.

---

## 5. Dashboard Pages and Modules

Dashboard page-level functionality is separated from shared UI components.

Larger or more complex sections can be organized under:

```text
src/components/dashboard-pages/
```

For example, CRM-related components can be grouped under:

```text
src/components/dashboard-pages/crm/
```

This organization helps maintain larger modules without requiring changes to the application's overall architecture.

---

## 6. Customer Portal Architecture

The Customer Portal is implemented as a customer-facing extension of the existing application.

Portal pages are located under:

```text
src/pages/Portal/
```

Portal-specific components are located under:

```text
src/components/portal/
```

The portal has its own layout and navigation while reusing existing application concepts and services where appropriate.

This keeps the customer-facing experience separate from the administrative interface without creating an entirely independent business logic layer.

---

## 7. Portal Routes

The current portal route structure includes:

```text
/portal
/portal/account
/portal/products
/portal/orders
/portal/subscription
/portal/billing
/portal/downloads
/portal/notifications
/portal/support
```

The portal index route displays the customer dashboard.

Access to customer-facing pages is handled through the customer route protection system.

---

## 8. Routing Architecture

The project uses React Router DOM.

Routing is organized around different access levels and application areas.

Route protection components include:

* ProtectedRoute
* PermissionRoute
* PublicRoute
* CustomerRoute
* CustomerWorkspaceRoute
* CheckoutAccessRoute

These components handle different responsibilities, including authentication, permissions, customer access, and checkout restrictions.

---

## 9. Authentication Architecture

Authentication is implemented through the existing Auth Context architecture.

The authentication layer manages functionality such as:

* Login
* Registration
* Logout
* Current user
* Session restoration
* Profile updates
* Password updates
* User updates
* User deletion
* Notifications
* Activity logging

The current implementation is intended for frontend demonstration and prototyping.

It should not be treated as production-grade authentication.

---

## 10. Authentication Storage

The main authentication LocalStorage keys include:

```text
saas_users
saas_session
saas_owner_created
```

The session stores the identifier of the currently authenticated user.

When the application starts, the authentication layer restores the session and resolves the corresponding user from the stored users collection.

---

## 11. Account Types

The application distinguishes between different account types.

Common account types include:

```text
owner
normal
customer
employee
```

Account types and roles serve different purposes.

* **Account type:** Represents the general account category and lifecycle.
* **Role:** Defines administrative permissions where applicable.

This separation allows the application to manage different account categories without treating every account as an administrative user.

---

## 12. Owner Account

The first registered account follows the owner account flow.

The owner account acts as the primary administrative account and has privileged access within the application's frontend permission model.

---

## 13. Normal Account

Additional registered accounts initially follow the normal-account flow.

A normal account can later become associated with customer functionality through the supported purchase and account-conversion workflows.

This approach allows the application to reuse an existing authenticated account instead of creating an unnecessary duplicate identity.

---

## 14. Customer Account

Customer accounts are customer-facing accounts with access to the Customer Portal.

A customer account can be associated with CRM customer data through the account relationship.

The relationship is represented using:

```js
accountUserId
```

This allows the CRM record and authenticated customer account to reference the same user identity.

---

## 15. Employee Accounts

Employees are created through the administrative user management system.

Employee information can include:

* Name
* Email
* Password
* Job title
* Role
* Status
* Salary information
* Activity information

Employees can be assigned different roles and permissions according to the application's permission configuration.

---

## 16. Normal-to-Employee Conversion

An existing normal account can be converted into an employee account through the supported account-management workflow.

The conversion can preserve the existing account identity, including:

* User ID
* Email
* Password

Additional employee information is then applied to the same account.

This avoids creating unnecessary duplicate identities.

---

## 17. Role-Based Access Control

Permissions are handled through the permission context and protected routes.

The permission model follows this general structure:

```text
User
  ↓
Role
  ↓
Module
  ↓
Action
```

Supported permission actions can include:

```text
view
create
edit
delete
```

This provides a foundation for module-level access control within the frontend application.

For production systems, permission enforcement must also be implemented on the backend.

---

## 18. Protected Route Behavior

The protected route system performs authentication and permission checks before displaying protected dashboard content.

General flow:

```text
Request Protected Page
        ↓
Authentication Check
        ↓
Authenticated?
   ├── No → Login
   └── Yes
        ↓
Permission Check
        ↓
Allowed?
   ├── No → Dashboard / Access Denied
   └── Yes → Display Page
```

The exact redirect behavior depends on the route protection component being used.

---

## 19. Customer Route Protection

The Customer Portal uses customer-specific route protection.

General flow:

```text
Portal Request
      ↓
Authentication
      ↓
Customer Eligibility
      ↓
Customer Portal
```

This prevents accounts that do not meet the customer access requirements from opening protected customer-facing pages through normal navigation.

Client-side route protection is not a substitute for server-side authorization.

---

## 20. Checkout Access Architecture

Checkout access is protected separately from regular dashboard access.

The checkout route uses:

```text
CheckoutAccessRoute
```

The current frontend logic restricts regular employees from accessing checkout.

Privileged owner/admin accounts and eligible normal/customer accounts can use supported checkout flows according to the application's checkout rules.

These restrictions are frontend behavior and must be validated again on the server in production.

---

## 21. Checkout Context

Checkout state is managed through the checkout context/provider architecture.

The checkout layer can manage information such as:

* Selected plan
* Customer information
* Billing information
* Payment method selection
* Promo code
* Processing state
* Checkout result

The checkout provider can reuse the authenticated account where appropriate.

---

## 22. Customer Account Linking During Checkout

Checkout customer information can be associated with the authenticated user.

A customer record may contain:

```js
{
  accountUserId: user.id
}
```

This relationship helps connect the purchase flow with:

* Customer Portal
* CRM
* Orders
* Support conversations
* Subscription-related interfaces

---

## 23. CRM Architecture

CRM functionality is provided through frontend service and page layers.

CRM records can contain customer-specific information, account relationships, and assignment data.

Customer assignment can include:

```js
primaryEmployeeId
assignedEmployeeIds
```

These fields support customer-to-employee relationships.

---

## 24. CRM and Account Relationship

A CRM customer can be linked to an authenticated user through:

```js
customer.accountUserId
```

The account ID connects the administrative CRM record with the customer's authenticated portal account.

General relationship:

```text
Authenticated User
       │
       │ id
       ↓
accountUserId
       │
       ↓
CRM Customer
```

This shared relationship helps avoid maintaining separate customer identities for the administrative and customer-facing interfaces.

---

## 25. Customer Support Team

The Customer Portal Support page determines the available support team using the customer's CRM relationships and assignment configuration.

Depending on the account and assignment setup, support conversations can include:

```text
Customer ↔ Owner
Customer ↔ Assigned Employee
```

This allows customer communication to be accessed from the relevant sides of the application, subject to the existing conversation and access rules.

---

## 26. Chat Storage

The chat system uses LocalStorage in the demo environment.

The main conversation storage key is:

```text
saas_conversations
```

Conversations contain participant information and message collections.

---

## 27. Conversation Model

A simplified conversation structure is:

```js
{
  id,
  participants: [userId1, userId2],
  messages: [],
  createdAt,
  updatedAt
}
```

The actual stored structure may contain additional fields depending on the conversation functionality.

---

## 28. Conversation ID

The application uses a deterministic conversation ID based on the participant IDs.

Conceptually:

```js
[String(userId1), String(userId2)]
  .sort()
  .join("__");
```

This allows the same two participants to resolve to the same conversation identifier.

---

## 29. Message Model

A message can contain fields such as:

```js
{
  id,
  senderId,
  receiverId,
  type,
  text,
  createdAt,
  updatedAt,
  read,
  delivered,
  attachment,
  attachments,
  replyTo,
  reactions,
  edited,
  pinned
}
```

Not every field is required for every message.

The exact message structure depends on the message type and the operation being performed.

---

## 30. Chat Message Types

The chat system supports different message types depending on the active feature.

Examples include:

```text
text
image
attachment
location
```

The exact supported message types depend on the corresponding component and service implementation.

---

## 31. Grouped Image Messages

Multiple image uploads can be represented as a single message using:

```js
attachments
```

The first image may also be copied to the legacy:

```js
attachment
```

field for compatibility with older message handling.

This allows grouped-image functionality to coexist with the existing message structure.

---

## 32. Message Operations

The chat services provide message operations such as:

```text
sendMessage
sendMessageToConversation
editMessage
deleteMessage
markConversationAsRead
```

Additional chat functionality includes:

* Reactions
* Message pinning
* Replies
* Image attachments
* Multiple-image messages
* File attachments
* Read and delivery states

Availability depends on the conversation type and the corresponding UI/service flow.

---

## 33. Chat Visibility Rules

Customer chat visibility depends on account type, employee assignment, and conversation participants.

Privileged dashboard users such as owners and administrators can access broader customer communication according to the application's access rules.

Employees may be limited to conversations associated with customers assigned to them.

This keeps customer communication aligned with the existing permission and assignment model.

---

## 34. Pricing Architecture

Pricing data is managed through the pricing functionality and stored in LocalStorage for the demo environment.

Plans can include fields such as:

```js
{
  id,
  name,
  price,
  features,
  popular,
  premium
}
```

The exact structure may vary according to the current implementation.

---

## 35. Pricing Consumers

Pricing information can be used by multiple parts of the application, including:

* Landing Page
* Pricing Management
* Chat customer categories
* Checkout
* Customer Portal
* Subscription-related interfaces

The goal is to keep pricing information centralized rather than duplicating plan definitions across unrelated pages.

---

## 36. Checkout Services

Checkout-related logic is separated into frontend service modules.

The project includes a checkout service area:

```text
src/services/checkout/
```

Important service areas include payment-related and order-related operations.

The exact service responsibilities are defined by the current implementation.

---

## 37. Payment Service

The current payment service provides frontend/demo checkout processing behavior.

Depending on the checkout flow, it can handle operations such as:

* Validating checkout access
* Resolving the checkout user
* Checking recent completed orders
* Detecting duplicate plans
* Creating or updating order information
* Updating customer account state
* Connecting customer records to CRM

**Production payment processing is not included.**

A real payment integration must use a secure backend and a supported payment provider.

---

## 38. Duplicate Plan Validation

The checkout service checks the most recent completed order for the current account.

The selected plan is compared with the user's latest completed plan.

Conceptually:

```text
Latest Completed Order
        ↓
Same Plan?
   ├── Yes → Block Checkout
   └── No  → Continue
```

This is a frontend validation mechanism.

The same rule must be enforced server-side in a production application to prevent bypassing client-side restrictions.

---

## 39. Order Service

Order functionality is centralized through the order service.

The service supports operations such as:

```text
getOrders
addOrder
updateOrder
deleteOrder
```

Orders can be consumed by both dashboard and customer-facing pages where supported.

---

## 40. Order Data

Order records may contain information such as:

* Order ID
* Invoice ID
* Customer
* Account User ID
* Plan
* Plan ID
* Amount
* Status
* Date

The exact record fields depend on the current order implementation.

---

## 41. Order Status

The current application supports order states such as:

```text
Completed
Pending
Cancelled
```

These statuses are used by dashboard order management and related customer-facing interfaces.

---

## 42. Invoice IDs

Invoices can receive generated identifiers during the frontend checkout process.

A common invoice format is:

```text
INV-{timestamp}
```

The exact generation mechanism is frontend/demo behavior and can be replaced by a server-side invoice generator.

---

## 43. LocalStorage Architecture

The application currently uses LocalStorage instead of a backend database.

Relevant storage keys include:

```text
saas_users
saas_session
saas_owner_created
saas_conversations
crm_customers
orders
```

Additional modules may use their own storage keys.

LocalStorage is used to demonstrate data persistence and frontend workflows.

---

## 44. Storage Events and Application Events

The frontend can react to LocalStorage changes and application-level events.

Examples include:

```text
storage
chat-update
contact-update
crm:customers-updated
pricing-updated
notificationsUpdated
```

These events can be used to refresh dependent views when shared data changes.

Event names and responsibilities depend on the corresponding feature implementation.

---

## 45. Authentication Context

The authentication context is responsible for shared account state.

Typical responsibilities include:

* Current user
* Authentication state
* Loading state
* Login
* Registration
* Logout
* Profile updates
* User updates
* User deletion
* Password changes
* Notifications

Pages and components access this functionality through the authentication hook.

---

## 46. Theme Context

The theme architecture provides shared application preferences such as:

* Language
* Translation access
* Theme mode
* Layout direction

Common values include:

```text
lang
darkMode
t
toggleLanguage
toggleDarkMode
```

This helps maintain consistent visual and localization behavior throughout supported application areas.

---

## 47. Checkout Context

The checkout context provides shared checkout state across checkout pages and components.

This avoids requiring individual checkout components to independently manage the complete checkout process.

---

## 48. Permission Context

Permission state is centralized through the permission provider/context.

Protected components and routes can query whether the current user can access a specific module or perform a specific action.

---

## 49. Custom Hooks

Custom hooks expose shared functionality to pages and components.

Examples include:

```text
useAuth
useTheme
useCheckout
useNavbar
useChatTyping
```

Hooks reduce duplicated access logic and help keep components easier to maintain.

---

## 50. Localization Structure

The project uses localization resources in two locations:

```text
src/locales/
src/translations/
```

Different parts of the application may use different localization structures.

When extending or modifying a feature, developers should inspect the relevant module to identify which localization system it uses before adding or changing translation strings.

---

## 51. Arabic Localization

Arabic localization provides Arabic translations for supported interface elements.

When Arabic is selected, supported layouts can switch to RTL direction.

Translation coverage depends on the localization resources implemented for each application area.

---

## 52. English Localization

English localization provides English interface strings for supported application areas.

Additional languages can be added by extending the relevant localization structure and connecting the new language to the application's language-selection flow.

---

## 53. RTL / LTR Architecture

Layout direction is determined by the active language.

General behavior:

```text
English → LTR
Arabic  → RTL
```

Components should use direction-aware layout utilities and avoid hard-coded assumptions about text direction.

---

## 54. Navbar Configuration

Navbar-related branding and configuration are managed through the Navbar Management functionality.

Relevant values can include:

```text
logoText
brandName
company
```

These values can be consumed by supported navbar and branding components.

---

## 55. Dynamic Branding Flow

The branding flow is conceptually:

```text
Navbar Management
        ↓
Stored Configuration
        ↓
useNavbar()
        ↓
Supported Landing / Dashboard / Portal Branding
```

This allows branding changes to be reflected across supported components without manually editing hard-coded text in every location.

---

## 56. Landing Page Architecture

The landing page is built from reusable sections.

Typical sections include:

* Navbar
* Hero
* Features
* Statistics
* Showcase
* Testimonials
* Pricing
* FAQ
* Footer

Additional sections may include integrations, CTA, and landing chat.

Individual sections can be managed or reused independently through the existing landing page architecture.

---

## 57. Dashboard Layout

The dashboard uses a shared layout architecture.

Core layout components include areas such as:

```text
DashboardLayout
Sidebar
Navbar
```

The layout handles the primary administrative application shell.

---

## 58. Customer Portal Layout

The Customer Portal has its own layout.

The portal layout provides:

* Customer navigation
* Customer branding
* Portal content area
* Responsive behavior
* Light and Dark Mode support

This keeps customer navigation visually and structurally separate from the Admin Dashboard.

---

## 59. Shared Business Concepts

The portal and dashboard are not designed as two completely independent applications.

Where appropriate, they share concepts such as:

* Users
* Customers
* Orders
* Pricing
* Conversations
* Notifications
* Authentication

This approach reduces duplicated business definitions and supports connected customer and administrative workflows.

---

## 60. Separation of User Interfaces

Although business concepts can be shared, the customer interface remains separate from the administrative interface.

General structure:

```text
Admin Dashboard
       │
       ├── Administrative UI
       ├── CRM
       ├── Users
       ├── Orders
       ├── Chat
       └── Settings

Customer Portal
       │
       ├── Customer UI
       ├── Account
       ├── Orders
       ├── Subscription
       ├── Billing
       └── Support
```

This separation provides different navigation and user experiences while preserving shared application concepts.

---

## 61. Responsive Navigation

Both dashboard and customer navigation support responsive behavior.

The navigation systems are designed to work with desktop and mobile layouts.

---

## 62. Chat Refresh Architecture

Chat-related views can listen for application updates.

Examples include:

```text
chat-update
storage
crm:customers-updated
pricing-updated
contact-update
```

This allows the UI to refresh when relevant shared frontend data changes.

---

## 63. Customer Conversation Resolution

Customer conversations use the authenticated customer user ID and the selected support user ID.

Conceptually:

```text
getConversation(customerUserId, supportUserId)
```

or:

```text
getOrCreateConversation(customerUserId, supportUserId)
```

This maintains a consistent two-user conversation model where that model is used by the corresponding conversation flow.

---

## 64. Dashboard Customer Conversation Resolution

On the Admin Dashboard, CRM customers can be resolved through:

```js
customer.accountUserId
```

The CRM record ID may be available as a fallback in relevant flows.

This helps dashboard chat connect to the same authenticated customer identity used by the portal.

---

## 65. Customer Portal Support Resolution

The Customer Portal Support page identifies the authenticated customer and resolves the corresponding CRM customer.

The support team can then be determined from the customer's ownership and employee assignment information.

---

## 66. Data Flow Example

A typical customer communication flow is:

```text
Customer Login
      ↓
Customer Portal
      ↓
Support
      ↓
CRM Customer
      ↓
Support Team
      ↓
Conversation
      ↓
Message
      ↓
LocalStorage
      ↓
Dashboard Chat
```

The exact flow depends on the selected support conversation and the existing account assignment configuration.

---

## 67. Application Events

The project uses custom browser/application events in several areas.

Examples include:

```text
pricing-updated
chat-update
contact-update
crm:customers-updated
notificationsUpdated
```

These events provide lightweight synchronization between components using shared frontend storage.

They do not provide cross-device or server-based real-time synchronization.

---

## 68. Error Handling

Frontend services can expose structured result codes.

For example, checkout-related service results can include codes representing:

```text
CHECKOUT_NOT_ALLOWED
DUPLICATE_PLAN
```

UI components can map these codes to localized messages.

The exact result codes depend on the relevant service implementation.

---

## 69. Demo Environment

The current project is designed to run without a backend.

The general demo data flow is:

```text
React Application
       ↓
Frontend Services
       ↓
LocalStorage
       ↓
Demo Data
```

The service layer can later be adapted so application features communicate with a backend API instead.

---

## 70. Production Security Considerations

The current frontend implementation should not be considered a production security boundary.

Production applications should move sensitive operations to the backend, including:

* Password validation and secure password storage
* Authentication
* Authorization
* Payment verification
* Order validation
* Subscription validation
* File handling
* Customer data access
* Role and permission enforcement

LocalStorage must not be treated as a secure database.

Client-side route protection and permission checks improve the user experience but cannot replace server-side security.

---

## 71. Production Payment Integration

A production payment integration should:

1. Create the payment intent or checkout session on the server.
2. Validate the authenticated customer server-side.
3. Validate the selected plan server-side.
4. Process payment through the selected provider.
5. Verify payment status through provider callbacks or webhooks.
6. Create the order server-side.
7. Update subscription and customer status server-side.

The included frontend checkout is intended as a foundation rather than a production payment processor.

---

## 72. Production Chat Integration

For production chat, the frontend can be connected to:

* REST APIs
* WebSocket services
* Database-backed conversations
* File storage
* Real-time notification services

The existing conversation and message concepts can serve as a starting point for designing the backend API contract.

---

## 73. Production Database Integration

The LocalStorage services can be replaced or adapted to communicate with a production database through an API.

Possible backend technologies include:

* Node.js
* Express
* NestJS
* Laravel
* Django
* .NET
* Supabase
* Firebase
* Custom APIs

These are possible integration choices, not included dependencies or bundled backend implementations.

The choice of backend is outside the scope of the current frontend template.

---

## 74. Scalability Considerations

The current project is intended as a frontend template rather than a complete distributed SaaS infrastructure.

For larger production systems, developers should consider implementing:

* Server-side persistence
* API caching
* Pagination
* Database indexing
* Server-side authorization
* Background jobs
* Real-time infrastructure
* Object and file storage
* Monitoring
* Logging
* Error reporting

These capabilities require additional backend and infrastructure work.

---

## 75. Maintainability

The project structure encourages maintainability by separating:

* UI components
* Application state
* Services
* Routes
* Configuration
* Localization
* Utilities

This makes it easier to update individual features without unnecessarily changing unrelated modules.

---

## 76. Extension Strategy

The recommended extension approach is to build on the existing architecture.

For a new feature, a typical workflow is:

```text
Requirement
    ↓
Existing Page / Service / Context
    ↓
Reusable Component
    ↓
Route / Permission
    ↓
Localization
    ↓
Testing
```

Developers can extend the existing structures instead of introducing duplicate business logic.

---

## 77. Current Architectural Principle

The project follows a simple architectural principle:

**Reuse existing business concepts and services whenever possible.**

For example, the Customer Portal uses existing authentication, CRM, order, pricing, and conversation concepts instead of maintaining a completely independent set of customer business logic.

---

## 78. Browser Compatibility

The project targets modern browsers capable of supporting:

* ES Modules
* Modern JavaScript
* React 19
* LocalStorage
* CSS features used by Tailwind CSS
* Browser APIs used by the application

Current versions of Chrome, Edge, Firefox, and Safari are recommended.

---

## 79. Build System

The project uses Vite as the frontend build tool.

Typical development commands are:

```bash
npm install
npm run dev
```

Generate a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The exact scripts available are defined in `package.json`.

---

## 80. Deployment

The frontend can be deployed to static hosting platforms that support Vite builds.

Possible platforms include:

* Vercel
* Netlify
* Cloudflare Pages
* GitHub Pages with suitable configuration
* Traditional static hosting

Backend-dependent production functionality requires additional infrastructure.

---

## 81. Environment Configuration

Frontend environment variables can be introduced when integrating:

* API endpoints
* Authentication providers
* Payment providers
* Analytics services
* Storage providers
* Other external services

Any secret credentials or private API keys must remain on the server and must not be exposed through frontend environment variables.

---

## 82. Important Production Limitation

LocalStorage is suitable for:

* Demonstrations
* Prototyping
* Frontend development
* UI previews

It is not suitable as the primary production database for:

* Sensitive user information
* Payment records
* Secure authentication
* Financial transactions
* Authorization enforcement
* Large-scale messaging

Production applications should use appropriate backend services and secure data storage.

---

## 83. Summary

SaaS Core Pro uses a modular React architecture built around:

```text
React 19
    +
Vite
    +
Tailwind CSS
    +
Framer Motion
    +
React Router DOM
    +
React Context
    +
Custom Hooks
    +
Frontend Services
    +
LocalStorage
    +
Localization
```

The application combines:

```text
Landing Page
      +
Authentication
      +
Admin Dashboard
      +
CRM
      +
Users & Employees
      +
Roles & Permissions
      +
Products
      +
Pricing
      +
Checkout
      +
Orders & Billing
      +
Chat
      +
Customer Portal
      +
Customer Support
```

The architecture provides a reusable frontend foundation that can later be connected to backend APIs, databases, payment providers, real-time infrastructure, and production authentication systems.

**SaaS Core Pro is a frontend template. Production backend services and integrations must be implemented separately.**
