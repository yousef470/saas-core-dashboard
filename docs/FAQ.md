# SaaS Core Pro — Frequently Asked Questions (FAQ)

## 1. Is SaaS Core Pro a complete SaaS application?

No.

SaaS Core Pro is a **Frontend React Admin Dashboard & SaaS Template**.

It provides a comprehensive frontend foundation including:

* Admin Dashboard
* CRM
* Analytics
* Billing
* Orders
* Products
* Users and Employees
* Role-Based Permissions
* Kanban
* Calendar
* Internal Chat
* Customer Portal
* Customer Support Chat
* Dynamic Pricing
* Demo Checkout
* Invoice Generation
* Landing Page
* Landing Page Customizer
* Authentication Flows
* Theme and Localization Systems

It does not include a production backend or database infrastructure.

---

## 2. Which technologies are used?

The project is built with:

* React 19
* Vite
* JavaScript
* Tailwind CSS
* Framer Motion
* Lucide React
* React Icons
* Recharts
* React Router DOM
* React Big Calendar
* @hello-pangea/dnd
* React Hot Toast
* React CountUp
* XLSX
* date-fns
* clsx

---

## 3. Does it include authentication?

Yes.

The frontend includes:

* Login
* Registration
* Forgot Password
* Reset Password
* Logout
* Session restoration
* Password updates
* Protected routes
* Permission-based routes
* Customer routes
* Customer workspace routes
* Checkout access protection
* Account management

Authentication is implemented using client-side storage for the demo environment.

For production, it should be connected to a secure server-side authentication system.

---

## 4. Does it include a backend?

No.

The current package is frontend-focused.

It does not include:

* Backend API
* Database server
* Server-side authentication
* Server-side authorization
* WebSocket server
* Production real-time infrastructure
* Production payment processing backend

The included LocalStorage and frontend service architecture are provided for demonstration and frontend development.

---

## 5. Can I connect it to my own backend?

Yes.

The project uses frontend services and reusable abstractions that can be adapted to communicate with a backend or API.

You can integrate it with technologies such as:

* Node.js
* Laravel
* Django
* ASP.NET
* Spring Boot
* Firebase
* Supabase
* REST APIs
* GraphQL APIs

The existing architecture provides a reusable frontend foundation without locking the project to a specific backend technology.

---

## 6. Does it include a Customer Portal?

Yes.

SaaS Core Pro includes a dedicated Customer Portal with separate customer-facing navigation.

The portal includes:

* Customer Dashboard
* My Account
* My Orders
* My Products
* My Subscription
* Billing
* Downloads
* Notifications
* Support

The Customer Portal also supports:

* Customer route protection
* Responsive layouts
* Arabic and English
* RTL and LTR
* Light Mode and Dark Mode
* Dynamic branding

---

## 7. Is the Customer Portal connected to the CRM?

Yes.

The Customer Portal uses the project's existing frontend data architecture and customer relationships.

Customer accounts can be linked to CRM customer records through the customer account identifier.

This supports relationships between:

* Customer accounts
* CRM customer records
* Orders
* Subscription information
* Assigned employees
* Support conversations

---

## 8. Does it include customer support chat?

Yes.

The Customer Portal includes a Support Chat integrated with the Dashboard Chat architecture.

Customers can communicate with:

* Owner
* Assigned employees

The customer support workflow supports:

* Customer-to-owner conversations
* Customer-to-employee conversations
* Customer-specific conversation mapping
* Assigned employee relationships
* Dashboard-to-Portal conversation integration

---

## 9. Does the Chat system support message editing and deletion?

Yes.

The included frontend chat supports:

* Message editing
* Message deletion
* Reactions
* Pinned messages
* Reply-to-message
* Image attachments
* Multiple-image messages
* File attachments
* Conversation read states
* Message delivery states

These features are part of the included frontend/demo implementation.

---

## 10. Is the Chat system real-time?

The included chat system is a frontend/demo implementation.

It does not include a production WebSocket server or external real-time messaging backend.

It uses the project's client-side data architecture and LocalStorage-based demo persistence.

For production, you can connect the chat interface to a WebSocket server or another real-time messaging service.

---

## 11. Does it include a real payment gateway?

No.

The package includes a frontend/demo checkout flow with:

* Dynamic plan selection
* Customer information
* Billing information
* Payment method interface
* Promo codes
* Discount calculation
* Checkout validation
* Processing state
* Success page
* Cancellation page
* Order creation
* Transaction information
* Invoice information

A real payment provider and secure server-side payment processing must be integrated separately.

---

## 12. Can employees use the checkout?

No.

Employee accounts are restricted from performing customer subscription purchases through the checkout workflow.

The checkout includes account-aware validation before processing a purchase.

---

## 13. Can the same account purchase the same plan repeatedly?

The checkout includes consecutive duplicate-plan protection.

When the latest completed order for an account already uses the selected plan, another consecutive purchase of that same plan is prevented.

This helps reduce accidental duplicate purchases in the included demo workflow.

---

## 14. Does the checkout connect purchases to the Customer Portal?

Yes.

The checkout maintains relationships between the authenticated account, customer data, CRM information, and the resulting order.

This connects the purchase workflow with the customer's account and Customer Portal experience.

---

## 15. Does it include invoice generation?

Yes.

The checkout flow includes invoice-related functionality.

Invoice information can include:

* Invoice ID
* Order ID
* Transaction ID
* Customer information
* Selected plan
* Payment method
* Subtotal
* Discount
* Tax
* Total
* Purchase date
* Purchase time

Invoice information can be exported as PDF.

---

## 16. Does it include CRM?

Yes.

The CRM module includes:

* Customer management
* Add customers
* Edit customers
* Delete customers
* Customer details
* Search
* Status filtering
* Plan filtering
* Subscription information
* Revenue information
* Invoice information
* Notes
* Next billing date
* Customer assignments
* Primary employee assignment
* Multiple employee assignments
* Customer account linking
* CSV export
* Pagination

---

## 17. Does it include role-based permissions?

Yes.

The project includes a configurable role and permission system.

Default roles include:

* Owner
* Admin
* Editor
* User

Permissions are organized by application modules and can include:

* View
* Create
* Edit
* Delete
* Manage

The project also supports:

* Custom roles
* Permission management
* Permission-based navigation
* Permission-based route protection
* Owner-level protection

**Note:** Production authorization must also be enforced on the backend. Frontend permissions alone are not a security boundary.

---

## 18. Does it support different account types?

Yes.

The frontend account architecture supports:

* Owner
* Normal
* Employee
* Customer

The account lifecycle includes:

* First registration as Owner
* Additional registrations as Normal accounts
* Employee creation
* Conversion of Normal accounts into Employees
* Customer account creation
* Customer authentication

---

## 19. Does it support Arabic?

Yes.

Arabic is included alongside English.

The project supports:

* English
* Arabic
* RTL
* LTR
* Localized dashboard content
* Localized landing page
* Localized pricing
* Localized checkout
* Localized Customer Portal

Localization resources are organized across:

* `src/locales/`
* `src/translations/`

Different application areas may use different localization structures.

---

## 20. Does it support Light Mode and Dark Mode?

Yes.

The template includes a theme system supporting:

* Light Mode
* Dark Mode
* Theme-aware components
* Dashboard theme support
* Landing page theme support
* Customer Portal theme support
* Persistent client-side theme preferences

---

## 21. Is the dashboard responsive?

Yes.

The interface is designed to adapt to:

* Desktop
* Laptop
* Tablet
* Mobile

Responsive layouts are included across the major dashboard, landing page, checkout, chat, and Customer Portal interfaces.

---

## 22. Can I customize the landing page?

Yes.

The template includes a Landing Page Customizer that allows you to manage supported landing page sections, including:

* Hero
* Navbar
* Features
* Pricing
* Showcase
* Statistics
* Testimonials
* FAQ
* Integrations
* CTA
* Footer

You can also manage supported branding values and section visibility.

---

## 23. Can I customize the pricing plans?

Yes.

The included pricing management interface supports:

* Adding plans
* Editing plans
* Deleting plans
* Plan names
* English and Arabic content
* Descriptions
* Prices
* Features
* Popular plan status
* Premium status
* Resetting pricing data

Pricing data is persisted locally using the included demo architecture.

---

## 24. Does it include a Kanban board and Calendar?

Yes.

The template includes:

**Kanban:**

* Boards
* Columns
* Task cards
* Task creation and editing
* Task deletion
* Assignee selection
* Drag-and-drop workflow

**Calendar:**

* Calendar interface
* Calendar views
* Event-oriented UI
* Event handling

---

## 25. Does it support data persistence?

Yes.

The demo uses browser LocalStorage to persist supported client-side data, including:

* Users
* Sessions
* Customers
* CRM records
* Orders
* Pricing plans
* Roles and permissions
* Notifications
* Conversations
* Chat messages
* Calendar data
* Settings
* Landing page configuration

LocalStorage is intended for frontend demonstration and development. It is not a replacement for a production database or secure server-side storage.

---

## 26. Can I use it for commercial projects?

The template is intended to provide a frontend starting point for personal and commercial development, subject to the applicable license.

Please review the included `LICENSE.txt` and the license terms of the marketplace where you purchase the product before using or redistributing it.

---

## 27. Is it easy to customize?

Yes.

The project uses a modular React structure with reusable:

* Components
* Pages
* Context providers
* Hooks
* Services
* Configuration
* Data modules
* Localization resources
* Routing

You can customize the branding, layouts, colors, content, dashboard modules, and supported workflows.

---

## 28. What do I need to run the project?

You need:

* Node.js
* npm
* A modern web browser
* A code editor such as Visual Studio Code

You can find the installation and setup instructions in `docs/INSTALLATION_GUIDE.md`.

---

## 29. Does it include installation documentation?

Yes.

The package includes documentation covering:

* Installation
* Package contents
* Technical details
* Product highlights
* Frequently Asked Questions
* Support policy
* System requirements
* Marketplace information
* SEO keywords
* Changelog
* Roadmap

---

## 30. Is hosting included?

No.

The package includes frontend source code and assets.

Hosting, domain registration, backend infrastructure, databases, and third-party service subscriptions must be arranged separately.

---

## 31. Can I deploy it?

Yes.

You can build and deploy the frontend using a compatible static hosting or frontend deployment service.

For production applications that require authentication, customer data, payments, or real-time communication, you must also integrate the necessary backend infrastructure and secure services.

---

## 32. Who is this template designed for?

SaaS Core Pro is suitable for:

* React Developers
* Frontend Developers
* SaaS Startups
* Freelancers
* Software Agencies
* Business Application Developers
* CRM Developers
* Dashboard Template Buyers
* Developers building customer portals
* Developers building internal management tools

---

## 33. Where can I get support?

Please refer to the included `docs/SUPPORT_POLICY.md` for information about support scope, supported issues, and contact procedures.

---

## 34. Where can I find the live demo?

You can explore the live demo here:

**Live Demo:** https://dist-pi-nine-99.vercel.app/

---

## 35. Where can I find the source code?

The project repository is available here:

**GitHub Repository:** https://github.com/yousef470/saas-core-pro

---

## 36. What is the main purpose of SaaS Core Pro?

SaaS Core Pro is designed to save frontend development time by providing a reusable foundation for building:

* SaaS dashboards
* Admin panels
* CRM systems
* Customer portals
* Business management applications
* Subscription interfaces
* Internal tools
* Custom React applications

It gives developers a broad collection of frontend modules and reusable UI foundations that they can customize and connect to their own backend services.

---

**Important:** SaaS Core Pro is a frontend template. Backend infrastructure, production authentication, secure server-side authorization, live payment processing, and production real-time services are not included.
