# NexaSell AI — Sales Automation Platform

NexaSell AI is a premium Sales Automation landing page and conversational capture engine designed for high-growth B2B teams. It serves as an active lead generation platform, helping businesses reduce lead response times from hours to seconds and convert website traffic into qualified sales opportunities 24/7.

---

## What This Website Does

The platform showcases NexaSell's suite of automation services in a single-page brand experience:
* **Feature Showcases**: Clear breakdowns of lead qualification workflows, WhatsApp campaigns, follow-up scheduling, and calendar bookings.
* **Interactive Spacing**: Highly responsive grids and staggered visual compositions styled with premium custom theme tokens (using Tailwind CDN).
* **Responsive Visuals**: A mockup of the live chatbot interface with floating status cards showing real-time intent scores and response speeds, optimized to prevent layout shift or overflow on mobile screens.

---

## Chatbot Functionality

The floating widget at the bottom right is a persistent, context-aware **AI Sales Consultant** designed to capture, qualify, and convert leads through structured interaction phases:

### 1. Interactive Services Explorer
Visitors can click to instantly view detailed descriptions of available integrations, WhatsApp broadcasts, and appointment booking modules without leaving the page context.

### 2. Live ROI Estimator
An in-chat calculator that lets users input their monthly lead volumes, current conversion rates, and average deal sizes. It outputs:
* Current monthly revenue estimates.
* Projected monthly revenue (modeled with a +25% conversion lift).
* Estimated monthly and annualized net growth.
* A direct action path to discuss these numbers with a sales specialist.

### 3. Solution Finder Quiz
A conversational quiz that asks visitors three key questions:
* What industry they operate in (e.g. Real Estate, SaaS, EdTech, Healthcare).
* Monthly lead volumes.
* Primary sales challenges (e.g. manual follow-ups, slow response times, cold leads).
It generates a tailored automation stack recommendation with a detailed business explanation.

### 4. Demo Booking Form
A clean, input-validated registration form that captures names, emails, business types, and WhatsApp contact details. On submission, it triggers request alerts and guides the visitor back to the conversational assistant.

### 5. Multi-Device Compatibility
* **Fluid Layouts**: The chat window matches desktop dimensions (`370px` width) but automatically scales to full-width or custom-height drawers on mobile devices to prevent off-screen clipping.
* **Zoom Bug Protection**: Form fields use `16px` base fonts on mobile to prevent browser keyboards from triggering viewport-breaking auto-zooms.

---

## Local Development

To run the React application locally:

1. Clone the repository and navigate to the directory:
   ```bash
   cd NexaSell
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Run the local development server:
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the application in the browser.
