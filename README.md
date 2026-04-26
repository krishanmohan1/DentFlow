# DentaFlow

DentaFlow is a full-stack Dental Clinic Management System with an Angular 17 admin UI, Spring Boot 3 REST API, MySQL 8 persistence, JWT admin authentication, public booking, and Meta WhatsApp Cloud API automation.

## Stack

- Frontend: Angular 17 standalone components, Angular Material
- Backend: Spring Boot 3, Spring Security, JPA/Hibernate
- Database: MySQL 8
- Automation: Meta WhatsApp Business Cloud API

## Project Layout

```text
backend/    Spring Boot API
frontend/   Angular admin and public booking app
database/   MySQL schema
postman/    API collection
```

## Database Setup

PowerShell:

```powershell
cmd /c "mysql -u root -p < database\schema.sql"
```

Command Prompt:

```cmd
mysql -u root -p < database\schema.sql
```

## Backend Setup

Edit `backend/src/main/resources/application.properties` or export environment variables:

```bash
DB_USERNAME=root
DB_PASSWORD=@Chegg1266
JWT_SECRET=replace-with-a-long-256-bit-secret-value
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
WHATSAPP_ENABLED=false
WHATSAPP_PHONE_NUMBER_ID=your_meta_phone_number_id
WHATSAPP_ACCESS_TOKEN=your_cloud_api_token
WHATSAPP_CLINIC_NAME=SmileCare Clinic
```

Run:

```bash
cd backend
mvn spring-boot:run
```

API base URL: `http://localhost:9090/api`

## Frontend Setup

```bash
cd frontend
npm install
npm start
```

Open the patient website at `http://localhost:4200`.

Doctor/admin login is at `http://localhost:4200/doctor/login`.

Default admin credentials are controlled by backend properties. The template uses:

```text
admin / admin123
```

## Core API Endpoints

- `POST /api/auth/login`
- `GET /api/patients?search=&page=&size=`
- `POST /api/patients`
- `PUT /api/patients/{id}`
- `DELETE /api/patients/{id}`
- `POST /api/appointments`
- `GET /api/appointments?date=2026-04-13&status=CONFIRMED`
- `PUT /api/appointments/{id}/status`
- `POST /api/bookings`
- `GET /api/dashboard`

All endpoints except `/auth/login` and `/bookings` require `Authorization: Bearer <token>`.

## WhatsApp Automation

Set `WHATSAPP_ENABLED=true` after configuring a valid phone number ID and access token. DentaFlow sends:

- Confirmation message immediately after appointment creation.
- 24h reminder from a scheduled Spring job.
- 2h reminder from a scheduled Spring job.

The service posts to:

```text
https://graph.facebook.com/v18.0/{phone_id}/messages
```

## Production Notes

- Replace the default admin password and JWT secret before deployment.
- Use HTTPS and configure `CORS_ALLOWED_ORIGINS` for the production Angular origin.
- Keep WhatsApp tokens in environment variables or a secret manager.
- The schema enforces unique date/time slots to block double-booking even under concurrent requests.

## Full Laptop Runbook

For beginner-to-end setup, feature testing, database checks, API checks, and WhatsApp notification setup, read:

```text
RUNBOOK.md
```

For patient-side versus doctor/admin-side feature explanation, read:

```text
PRODUCT_FEATURES.md
```
