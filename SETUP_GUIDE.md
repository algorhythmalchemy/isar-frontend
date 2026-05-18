# Dynamic Question Bank System - Setup Guide

This guide provides step-by-step instructions for getting the entire Dynamic Question Bank system (Backend + Frontend) up and running locally.

## Prerequisites
- **Java 17+** (For Spring Boot)
- **Maven** (For building the backend)
- **Node.js v18+** (For Next.js frontend)
- **MongoDB** (Running locally on default port `27017`)

---

## Step 1: Start the Database
Ensure your local MongoDB instance is running. The backend defaults to `mongodb://localhost:27017/onlineconsultation` (or your configured database name in `application.yml`).

---

## Step 2: Start the Backend (Spring Boot)
1. Open a terminal and navigate to the backend repository:
   ```bash
   cd path/to/naac
   ```
2. Build and run the application:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```
3. The backend will start on **http://localhost:8080**.

---

## Step 3: Seed the Dynamic Database
Before the frontend can render the forms, the Item Bank and Templates must be populated.
1. Open your terminal or a tool like Postman.
2. Send an empty POST request to trigger the dynamic seeder:
   ```bash
   curl -X POST http://localhost:8080/api/v1/admin/seed/dynamic-bank
   ```
3. You should receive a response confirming the insertion of `questionItems` and `templates`.

---

## Step 4: Start the Frontend (Next.js)
1. Open a new terminal and navigate to the frontend repository:
   ```bash
   cd path/to/isar-frontend
   ```
2. Install the necessary dependencies (if not already done):
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. The frontend will start on **http://localhost:3000**.

---

## Step 5: Test the System End-to-End
1. Open your web browser.
2. Navigate to the new dynamic ISAR testing route for the **University** variant:
   [http://localhost:3000/dynamic-isar?variant=UNIVERSITY](http://localhost:3000/dynamic-isar?variant=UNIVERSITY)
3. Navigate to the **Affiliated** variant to observe how the exact same questions are loaded, but with dynamically overridden marks:
   [http://localhost:3000/dynamic-isar?variant=AFFILIATED](http://localhost:3000/dynamic-isar?variant=AFFILIATED)

---

## Troubleshooting
- **API Errors / Loading Spinner:** If the frontend is stuck loading, ensure the backend is running on port `8080` and CORS is properly configured in Spring Boot.
- **Empty Form:** If the form renders but has no sections, ensure you have successfully hit the seeding endpoint (Step 3).
