# System Requirements

Before installing **SaaS Core Pro**, make sure your development environment meets the following requirements.

---

## 1. Node.js

### Minimum

Node.js 18.x or higher.

### Recommended

Node.js 20.x LTS or later.

The project uses a modern React and Vite toolchain. Using a supported Node.js LTS version is recommended for better compatibility and stability.

You can download Node.js from the official website:

https://nodejs.org/

---

## 2. Package Manager

The project is configured to use:

**npm**

Other package managers, such as:

* pnpm
* yarn

may also work, but npm is the package manager used in the included project configuration.

---

## 3. Operating Systems

The project can be developed and run on:

* Windows 10 / 11
* macOS
* Linux

No operating-system-specific configuration is required for the standard development workflow.

---

## 4. Code Editor

Any modern code editor can be used.

### Recommended

**Visual Studio Code**

Useful optional extensions include:

* ESLint
* Prettier
* Tailwind CSS IntelliSense
* Auto Rename Tag
* Path IntelliSense

These extensions are optional and are not required to install or run the project.

---

## 5. Browser Requirements

The application is designed for modern browsers.

Recommended browsers:

* Google Chrome
* Microsoft Edge
* Mozilla Firefox
* Safari

Recent browser versions are recommended for the best compatibility.

The browser should support:

* Modern JavaScript features
* LocalStorage
* ES Modules
* Standard browser APIs used by the frontend
* Modern CSS features

---

## 6. Hardware Requirements

No specialized hardware is required.

### Recommended Development Environment

* 8 GB RAM or more
* Modern multi-core processor
* Several GB of available storage for project dependencies and development tools
* Stable internet connection for installing dependencies and accessing external resources when needed

Actual requirements may vary depending on the operating system and other applications running on the machine.

---

## 7. Installation Requirements

Before installing the project, make sure that:

1. Node.js is installed.
2. npm is available.
3. The project files have been extracted or cloned.
4. A terminal is available in the project directory.

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## 8. Backend and Database Requirements

**No backend or database is required to run the included frontend demo.**

SaaS Core Pro uses client-side functionality and LocalStorage to demonstrate its application workflows and data persistence.

The following are not included:

* Production backend server
* Database infrastructure
* Production authentication service
* Live payment gateway integration
* WebSocket server
* Cloud file storage

These services can be integrated separately when adapting the template for a production application.

---

## 9. Internet Connection

An internet connection is recommended for:

* Installing npm dependencies
* Accessing external resources used by the application
* Development and deployment workflows

After dependencies are installed, the local frontend can run without requiring a backend connection for its included demo functionality.

---

## 10. Summary

SaaS Core Pro is designed to be easy to install and customize.

**Minimum setup:**

* Node.js 18.x or higher
* npm
* Modern web browser
* Code editor
* 8 GB RAM recommended

No specialized hardware, backend server, or database is required to run the included frontend demo.
