# Changelog

All notable changes to **SaaS Core Pro** will be documented in this file.

The changelog follows a simplified semantic versioning structure.

---

# Version 1.1.0

**Release Date:** October 2026

Major frontend feature update focused on customer-facing workflows, commerce, chat integration, branding, and application consistency.

---

## Added

### Customer Portal

* Customer Portal
* Customer Dashboard
* My Account
* My Orders
* My Products
* My Subscription
* Billing
* Downloads
* Notifications
* Customer Support
* Customer-specific route protection
* Responsive Customer Portal layout
* Light/Dark theme support
* English/Arabic localization
* RTL/LTR support

### Customer Accounts

* Customer account type
* Customer account authentication
* Customer account lifecycle
* CRM customer account linking
* Customer account profile management
* Customer account identification through `accountUserId`

### CRM Improvements

* Customer account linking
* Primary employee assignment
* Multiple assigned employees
* Customer-specific conversation relationships
* Improved customer/account relationship handling
* Customer Portal integration

### Customer Support Chat

* Customer-to-owner conversations
* Customer-to-assigned-employee conversations
* Customer Portal Support Chat
* Dashboard Customer Chat integration
* Employee-specific customer conversations
* Owner/Admin customer conversation visibility
* Message editing
* Message deletion
* Message reactions
* Message pinning
* Reply-to-message functionality
* File attachments
* Image attachments
* Multiple-image message support
* Conversation read state
* Message delivery state

### Checkout

* Dynamic plan selection
* Customer information
* Billing information
* Payment method interface
* Coupon support
* Discount calculation
* Checkout validation
* Processing state
* Success page
* Cancellation page
* Order creation
* Transaction information
* Invoice information
* Invoice PDF generation

### Checkout Protection

* Employee checkout restriction
* Account-aware checkout validation
* Consecutive duplicate-plan protection
* Customer account linking during checkout
* CRM synchronization after supported checkout completion

**Note:** Checkout and payment functionality is frontend/demo functionality. A live payment gateway and secure server-side payment processing are not included.

### Dynamic Branding

* Dynamic logo configuration
* Dynamic brand name
* Dynamic company/subtitle
* Navbar branding management
* Shared branding across supported application interfaces
* Customer Portal branding synchronization

### Theme Improvements

* Improved Light Mode colors
* Improved Dark Mode colors
* Theme-aware Customer Portal
* Theme-aware sidebar elements
* Improved navigation hover states
* Improved active navigation states
* More consistent branding colors

### Authentication Improvements

* Customer route protection
* Checkout access protection
* Improved account-type handling
* Improved customer authentication flow
* Logout navigation improvements
* Reduced logout UI flicker on the landing page

---

## Improved

* Customer account and CRM data relationships
* Chat conversation mapping
* Dashboard and Customer Portal chat synchronization
* Checkout account mapping
* Dynamic branding consistency
* Responsive mobile navigation
* Sidebar theme consistency
* Customer Portal navigation
* Frontend architecture consistency
* Reuse of existing services and context providers
* Separation between administrative and customer-facing interfaces

---

## Fixed

* Customer Portal chat account mismatch
* Dashboard Chat ↔ Portal Support conversation mismatch
* Customer account linking issues
* Portal sidebar Light Mode color issues
* Portal sidebar Dark Mode color issues
* Portal branding fallback issues
* Customer conversation visibility issues
* Checkout account relationship issues
* Landing page logout flicker
* Customer conversation routing issues

---

## Performance & Structure

* Preserved the existing frontend architecture
* Reused existing services and context providers where possible
* Improved separation between Admin Dashboard and Customer Portal
* Improved reusable frontend workflows
* Maintained LocalStorage-based demo persistence
* Improved consistency across shared frontend modules

---

# Version 1.0.0

**Release Date:** July 2026

Initial commercial release of SaaS Core Pro.

---

## Added

### Dashboard

* Admin Dashboard
* CRM
* Analytics
* Products Management
* Orders Management
* Users Management
* Billing
* Chat
* Calendar
* Notifications
* Settings

### Authentication

* Login
* Registration
* Forgot Password
* Reset Password
* Session handling
* Logout

### Core Features

* Dark Mode
* Light Mode
* RTL support
* Responsive layouts
* Role-based permissions
* Charts
* Tables
* Modals
* LocalStorage persistence
* Search
* Filtering
* Pagination
* Export functionality
* Dynamic forms
* Reusable components

---

## Fixed

* Responsive layout improvements
* Sidebar behavior
* Mobile navigation
* Theme persistence
* Translation issues
* Product modal issues
* Billing responsive issues
* Chat hydration issues

---

## Notes

Version 1.0.0 established the initial commercial frontend foundation of SaaS Core Pro.

Version 1.1.0 expanded the template with customer-facing functionality, Customer Portal workflows, customer support chat integration, improved checkout protection, dynamic branding, and stronger integration between CRM, customer accounts, and portal workflows.

SaaS Core Pro remains a **frontend dashboard and SaaS template**. Backend infrastructure, production authentication, live payment processing, production databases, WebSocket servers, and other production services are not included.

Future releases may introduce additional frontend improvements, refinements, and integration-ready capabilities.
