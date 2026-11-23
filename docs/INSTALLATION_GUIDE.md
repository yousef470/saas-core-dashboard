# SaaS Core Pro — Installation Guide

**Version:** 1.0.0

---

## 1. Introduction

Thank you for purchasing **SaaS Core Pro**.

SaaS Core Pro is a modern React Admin Dashboard and SaaS frontend template designed for startups, SaaS products, agencies, freelancers, and developers.

This guide explains how to install, run, build, and customize the project.

---

## 2. Requirements

Before installing the project, make sure you have:

* Node.js installed
* npm installed
* A code editor (Visual Studio Code recommended)
* A modern web browser

You can verify your Node.js and npm installations using:

```bash
node -v
npm -v
```

---

## 3. Technology Stack

The project uses:

* React 19
* Vite
* JavaScript (ES Modules)
* Tailwind CSS
* Framer Motion
* React Router DOM
* Recharts
* React Big Calendar
* Lucide React
* React Icons
* LocalStorage

---

## 4. Project Structure

The main project structure is organized as follows:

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

## 5. Installation

### Step 1: Extract the Package

Extract the downloaded ZIP archive into your preferred project directory.

### Step 2: Open the Project

Open the extracted project folder in Visual Studio Code or your preferred code editor.

### Step 3: Install Dependencies

Open a terminal inside the project directory and run:

```bash
npm install
```

Wait until all dependencies have been installed.

### Step 4: Start the Development Server

Run:

```bash
npm run dev
```

Vite will start the local development server.

Open the local URL displayed in your terminal.

---

## 6. Production Build

To generate an optimized production build, run:

```bash
npm run build
```

The generated production files will be available inside:

```text
dist/
```

### Preview the Production Build

To preview the generated build locally, run:

```bash
npm run preview
```

---

## 7. Authentication

SaaS Core Pro includes frontend authentication workflows:

* Login
* Registration
* Forgot Password
* Reset Password
* Session handling
* Protected routes
* Role-based access
* Customer Portal access

Authentication and session data currently use browser LocalStorage.

The authentication implementation is intended for frontend demonstration and customization.

**Important:** No production authentication backend is included. For production applications, connect the authentication workflows to a secure backend or authentication provider.

To customize the authentication implementation, explore:

```text
src/context/
src/services/
src/hooks/
src/pages/
```

The exact implementation is distributed across the existing authentication architecture.

---

## 8. Account Types

The frontend account model supports:

* Owner
* Normal User
* Employee
* Customer

The first registered account becomes the Owner.

Additional registrations create Normal accounts.

Employees can be created or assigned through the Users management area.

Customer accounts can access the dedicated Customer Portal.

---

## 9. Default Demo Data

The application uses its existing frontend demo data and LocalStorage persistence.

Account availability and initial data may depend on the included project configuration and the browser's existing LocalStorage state.

There is no universal default login credential guaranteed by this installation guide.

If you want to test the application with a fresh state, use a clean browser profile or clear the application's LocalStorage before starting a new registration flow.

---

## 10. Theme & Appearance

The template supports:

* Light Mode
* Dark Mode
* Arabic
* English
* RTL layouts
* LTR layouts

Theme and language preferences are managed through the application's existing context and preference architecture.

---

## 11. Available Application Modules

The project includes the following major modules:

* Admin Dashboard
* CRM
* Analytics
* Products
* Orders
* Users & Employees
* Billing
* Internal Chat
* Customer Portal
* Customer Support Chat
* Calendar
* Kanban
* Notifications
* Landing Page
* Landing Page Customizer
* Dynamic Pricing
* Checkout
* Settings
* Authentication

Available pages and navigation items depend on the current account permissions and application configuration.

---

## 12. Data Storage

The current version uses browser LocalStorage for frontend data persistence.

Stored demo data may include:

* Users
* Sessions
* Notifications
* CRM customers
* Orders
* Pricing plans
* Conversations
* Chat messages
* Roles and permissions
* Landing page configuration
* Application settings

Service files are organized inside:

```text
src/services/
```

The frontend architecture is structured to make future backend and API integration easier.

**Important:** LocalStorage is not a secure database and should not be used as the storage solution for sensitive production data.

---

## 13. Customization

You can customize the template through its existing components, configuration, contexts, services, and styles.

Common customization areas include:

* Colors
* Typography
* Themes
* Sidebar
* Navigation
* Dashboard cards
* Charts
* Tables
* Forms
* Icons
* Landing page sections
* Branding
* Pricing plans
* Localization
* Permissions

Explore the following directories:

```text
src/components/
src/config/
src/context/
src/data/
src/locales/
src/services/
src/styles/
```

---

## 14. Localization

The project includes English and Arabic localization with RTL and LTR layout support.

Translation files are organized across the following directories:

```text
src/locales/
src/translations/
```

Different parts of the application may use different localization structures depending on their implementation.

When adding or modifying translations, make sure to update the appropriate translation files used by the relevant components and pages.

The existing localization architecture should be preserved when extending the project or adding new languages.


---

## 15. Landing Page Customization

The Landing Page Customizer allows you to manage supported landing page sections, including:

* Hero
* Navbar
* Features
* Showcase
* Pricing
* Statistics
* Testimonials
* FAQ
* Integrations
* CTA
* Footer

You can also customize supported branding settings, such as the logo, brand name, and navigation content.

---

## 16. Customer Portal

The Customer Portal provides a separate customer-facing interface.

Available areas include:

* Customer Dashboard
* Account
* Products
* Subscription
* Billing
* Orders
* Downloads
* Notifications
* Support

The portal uses the existing frontend account and data architecture.

---

## 17. Browser Support

The template is designed for modern browsers:

* Google Chrome
* Microsoft Edge
* Mozilla Firefox
* Safari

Use recent browser versions for the best experience.

---

## 18. Troubleshooting

### Dependencies Installation Issues

If dependency installation fails, verify your Node.js and npm versions.

You can also remove the installed dependencies and reinstall them:

```bash
npm install
```

### Development Server Issues

Make sure the required dependencies are installed and that the terminal is running inside the project directory.

### Build Issues

Run:

```bash
npm run build
```

Review the terminal output to identify missing dependencies, syntax errors, or configuration problems.

### LocalStorage Issues

If old demo data causes unexpected behavior, clear the application's LocalStorage using your browser's developer tools.

**Warning:** Clearing LocalStorage removes the application's locally stored demo data.

---

## 19. Production Integration

SaaS Core Pro is a frontend template.

The following production services are not included:

* Backend server
* Database
* Production authentication service
* Real payment gateway
* Hosted real-time messaging server
* Cloud storage

You are responsible for connecting the template to your preferred production infrastructure.

---

## 20. Support

For installation questions or technical assistance, contact the author through the official marketplace support channel where you purchased the product.

---

**SaaS Core Pro — Installation Guide**

Copyright (c) 2026 Yousef Ahmed. All Rights Reserved.
