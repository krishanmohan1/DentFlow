# DentaFlow Laptop Runbook

This file explains how to run DentaFlow from zero, how to test every feature as a patient and as a doctor/admin, how to inspect database records, how to test APIs, and how to enable WhatsApp notifications.

## 1. What You Need Installed

Install these first:

- Java JDK 17 or newer
- Maven
- Node.js 20 LTS or newer
- MySQL 8
- Postman
- Google Chrome or any browser

Check versions:

```powershell
java -version
mvn -version
node -v
npm -v
mysql --version
```

If any command is not found, install that tool and restart PowerShell.

## 2. Project Folder

Your project is here:

```powershell
C:\Users\krish\OneDrive\Documents\New project
```

Main folders:

```text
backend/      Spring Boot REST API
frontend/     Angular app
database/     MySQL schema
postman/      Postman API collection
```

## 3. Start MySQL And Create Database

Make sure MySQL Server is running.

Then open PowerShell:

```powershell
cd "C:\Users\krish\OneDrive\Documents\New project"
cmd /c "mysql -u root -p < database\schema.sql"
```

Enter your MySQL password when asked.

To confirm database exists:

```powershell
mysql -u root -p
```

Inside MySQL:

```sql
SHOW DATABASES;
USE dentaflow;
SHOW TABLES;
```

You should see:

```text
patients
appointments
```

Exit MySQL:

```sql
exit;
```

## 4. Configure Backend

Open this file:

```text
backend/src/main/resources/application.properties
```

Important settings:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/dentaflow?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=Asia/Kolkata
spring.datasource.username=root
spring.datasource.password=your_mysql_password

app.admin.username=admin
app.admin.password=admin123

whatsapp.enabled=false
```

Change `spring.datasource.password` to your real MySQL password.

For first local testing, keep:

```properties
whatsapp.enabled=false
```

When WhatsApp is disabled, the backend prints WhatsApp messages in terminal logs instead of sending real messages.

## 5. Run Backend

Open PowerShell window 1:

```powershell
cd "C:\Users\krish\OneDrive\Documents\New project\backend"
mvn spring-boot:run
```

Do not close this window.

Backend runs here:

```text
http://localhost:9090/api
```

Check backend health in browser:

```text
http://localhost:9090/api/actuator/health
```

Expected:

```json
{"status":"UP"}
```

If backend does not start, most common reason is wrong MySQL password or MySQL is not running.

## 6. Run Frontend

Open PowerShell window 2:

```powershell
cd "C:\Users\krish\OneDrive\Documents\New project\frontend"
npm install
npm start
```

Do not close this window.

Frontend runs here:

```text
http://localhost:4200
```

Login page:

```text
http://localhost:4200/doctor/login
```

Doctor/admin login:

```text
Username: admin
Password: admin123
```

Patient public booking page:

```text
http://localhost:4200/book
```

## 7. Use As Doctor/Admin

Go to:

```text
http://localhost:4200/doctor/login
```

Login:

```text
admin / admin123
```

After login, you can use:

- Dashboard
- Appointments
- Patients
- WhatsApp

### 7.1 Check Dashboard

Open Dashboard.

You should see:

- Today's count
- Total patients
- No-show %
- Monthly revenue
- Today's schedule
- Recent bookings
- Conversion funnel

If everything is zero, that is normal before adding data.

### 7.2 Add Patient

Go to Patients.

Click:

```text
Add patient
```

Add example:

```text
Name: Aarav Sharma
Phone: 919876543210
Email: aarav@example.com
Address: Indore
DOB: 1995-05-12
Blood Group: B+
```

Save.

Search by:

```text
Aarav
```

or:

```text
9876
```

You can also edit or delete the patient from the same table.

### 7.3 Add Appointment As Doctor/Admin

First, you need a patient ID.

Check patient ID from the Patients table or from MySQL:

```sql
USE dentaflow;
SELECT id, name, phone FROM patients;
```

Then go to Appointments.

Click:

```text
New appointment
```

Add:

```text
Patient ID: 1
Date: choose a date
Time: 10:00
Treatment: Cleaning
Notes: First visit
```

Save.

### 7.4 Test Double Booking

Try creating another appointment with the same:

```text
Date + Time
```

Example:

```text
Date: same date
Time: 10:00
```

Expected result:

```text
This appointment slot is already booked.
```

This is also protected in the database with a unique constraint.

### 7.5 Update Appointment Status

Go to Appointments.

Click Update on an appointment.

Try each status:

```text
PENDING
CONFIRMED
DONE
CANCELLED
```

When you set status to `DONE`, enter revenue, for example:

```text
2500
```

Then go back to Dashboard.

Monthly revenue should increase.

## 8. Use As Patient

Open the public booking page:

```text
http://localhost:4200/book
```

No login is needed.

Fill:

```text
Name: Meera Iyer
Phone: 919999999999
Date: select future date
Time: 11:00
Treatment: Consultation
```

Submit.

Expected:

```text
Appointment booked. WhatsApp confirmation is on its way.
```

What happens in backend:

1. If phone number is new, it creates a patient.
2. It creates an appointment.
3. It triggers WhatsApp confirmation.
4. If WhatsApp is disabled, it prints the message in backend logs.

Check backend terminal. You should see something like:

```text
WhatsApp disabled. Would send to 919999999999: Namaste Meera Iyer ji...
```

## 9. Check Data In Database

Open MySQL:

```powershell
mysql -u root -p
```

Use database:

```sql
USE dentaflow;
```

### 9.1 See All Patients

```sql
SELECT * FROM patients;
```

Cleaner view:

```sql
SELECT id, name, phone, email, blood_group, created_at
FROM patients
ORDER BY created_at DESC;
```

### 9.2 See All Appointments

```sql
SELECT * FROM appointments;
```

Cleaner joined view:

```sql
SELECT
  a.id,
  p.name AS patient_name,
  p.phone,
  a.appointment_date,
  a.appointment_time,
  a.treatment_type,
  a.status,
  a.revenue,
  a.created_at
FROM appointments a
JOIN patients p ON p.id = a.patient_id
ORDER BY a.appointment_date, a.appointment_time;
```

### 9.3 Check Today Schedule

```sql
SELECT
  a.id,
  p.name,
  a.appointment_time,
  a.treatment_type,
  a.status
FROM appointments a
JOIN patients p ON p.id = a.patient_id
WHERE a.appointment_date = CURDATE()
ORDER BY a.appointment_time;
```

### 9.4 Check Monthly Revenue

```sql
SELECT SUM(revenue) AS monthly_revenue
FROM appointments
WHERE status = 'DONE'
  AND MONTH(appointment_date) = MONTH(CURDATE())
  AND YEAR(appointment_date) = YEAR(CURDATE());
```

### 9.5 Check Cancelled / No-show Data

```sql
SELECT status, COUNT(*) AS total
FROM appointments
GROUP BY status;
```

## 10. Add Quick Test Data Directly In DB

If you want sample data fast:

```sql
USE dentaflow;

INSERT INTO patients (name, phone, email, address, dob, blood_group)
VALUES
('Aarav Sharma', '919876543210', 'aarav@example.com', 'Indore', '1995-05-12', 'B+'),
('Meera Iyer', '919999999999', 'meera@example.com', 'Bhopal', '1992-08-20', 'O+');

INSERT INTO appointments
(patient_id, appointment_date, appointment_time, treatment_type, status, notes, revenue)
VALUES
(1, CURDATE(), '10:00:00', 'Cleaning', 'CONFIRMED', 'First visit', 0),
(2, CURDATE(), '11:00:00', 'Root Canal', 'DONE', 'Completed', 4500);
```

Refresh frontend dashboard after this.

## 11. Test APIs In Postman

Open Postman.

Import:

```text
postman/DentaFlow.postman_collection.json
```

Collection variable:

```text
baseUrl = http://localhost:9090/api
```

### 11.1 Login API

Run:

```text
Auth - Login
```

Request body:

```json
{
  "username": "admin",
  "password": "admin123"
}
```

Response:

```json
{
  "token": "long.jwt.token",
  "tokenType": "Bearer",
  "expiresInMinutes": 480
}
```

Copy `token`.

Set collection variable:

```text
token = copied_token_here
```

### 11.2 Test Patient APIs

Run:

```text
Patients - Create
Patients - List/Search
Patients - Update
Patients - Delete
```

All admin APIs need header:

```text
Authorization: Bearer {{token}}
```

### 11.3 Test Appointment APIs

Run:

```text
Appointments - Create
Appointments - List by Date/Status
Appointments - Update Status
```

Example appointment create body:

```json
{
  "patientId": 1,
  "date": "2026-04-14",
  "time": "10:00",
  "treatmentType": "Cleaning",
  "notes": "First visit",
  "revenue": 0
}
```

### 11.4 Test Public Booking API

Run:

```text
Public Booking
```

This does not need login token.

Example:

```json
{
  "name": "Meera Iyer",
  "phone": "919999999999",
  "date": "2026-04-15",
  "time": "11:00",
  "treatmentType": "Consultation"
}
```

### 11.5 Test Dashboard API

Run:

```text
Dashboard
```

This needs token.

## 12. WhatsApp Notifications Setup

For local testing, first keep:

```properties
whatsapp.enabled=false
```

This lets you confirm the message content from backend logs without spending API calls.

To send real WhatsApp messages, you need Meta WhatsApp Cloud API.

### 12.1 What You Need From Meta

You need:

- Meta Developer account
- Meta app with WhatsApp product enabled
- WhatsApp Business test number or real business number
- Phone Number ID
- Access Token
- Recipient phone number with country code

Example Indian number format:

```text
919876543210
```

Do not add `+` in DB if you want the simplest API format.

### 12.2 Put Credentials In Backend

Open:

```text
backend/src/main/resources/application.properties
```

Set:

```properties
whatsapp.enabled=true
whatsapp.api-version=v18.0
whatsapp.phone-number-id=YOUR_PHONE_NUMBER_ID
whatsapp.access-token=YOUR_META_ACCESS_TOKEN
whatsapp.clinic-name=SmileCare Clinic
```

Restart backend:

```powershell
cd "C:\Users\krish\OneDrive\Documents\New project\backend"
mvn spring-boot:run
```

### 12.3 How Confirmation Notification Works

When appointment is created from:

- Admin appointment form
- Public patient booking form

Backend calls:

```text
POST https://graph.facebook.com/v18.0/{phone_id}/messages
```

Message:

```text
Namaste {name} ji! Aapki appointment confirm ho gayi hai.
Date Time
Treatment: treatment

Koi sawaal? Reply karein!
SmileCare Clinic
```

### 12.4 How Reminder Notifications Work

Spring scheduled jobs run automatically.

They send:

- 24 hours before appointment
- 2 hours before appointment

Only active appointments get reminders:

```text
PENDING
CONFIRMED
```

Cancelled and done appointments do not get reminders.

### 12.5 How To Check WhatsApp Was Triggered

Check these columns:

```sql
SELECT
  id,
  confirmation_sent_at,
  reminder_24h_sent_at,
  reminder_2h_sent_at
FROM appointments
ORDER BY id DESC;
```

If `confirmation_sent_at` has a timestamp, confirmation was triggered.

If reminders have timestamps, reminder jobs triggered.

### 12.6 Important WhatsApp Notes

For Meta test mode, the recipient number may need to be added as a test recipient.

If you use a temporary Meta access token, it expires. If messages stop sending later, generate a new token or configure a permanent token.

If WhatsApp sending fails, check backend terminal logs. The app logs Meta API errors.

## 13. Troubleshooting

### Frontend Shows Invalid Admin

Check:

```text
http://localhost:9090/api/actuator/health
```

If backend is down, login cannot work.

Use:

```text
admin / admin123
```

Also prefer:

```text
http://localhost:4200/doctor/login
```

instead of:

```text
http://127.0.0.1:4200/login
```

Both are allowed now, but `localhost` is simpler.

### Backend Fails On Startup

Most common issue:

```text
Access denied for user root
```

Fix MySQL password in:

```text
backend/src/main/resources/application.properties
```

Then restart backend.

### Tables Not Found

Run schema again:

```powershell
cd "C:\Users\krish\OneDrive\Documents\New project"
cmd /c "mysql -u root -p < database\schema.sql"
```

### Appointment Creation Fails

Check:

- Patient ID exists.
- Date is not in the past.
- Same date/time is not already booked.

Query:

```sql
SELECT id, name FROM patients;
SELECT appointment_date, appointment_time FROM appointments;
```

### WhatsApp Not Sending

Check:

```properties
whatsapp.enabled=true
whatsapp.phone-number-id=...
whatsapp.access-token=...
```

Then check backend logs.

If using Meta test mode, confirm the recipient phone number is allowed in your Meta WhatsApp setup.

## 14. Daily Development Commands

Backend:

```powershell
cd "C:\Users\krish\OneDrive\Documents\New project\backend"
mvn spring-boot:run
```

Frontend:

```powershell
cd "C:\Users\krish\OneDrive\Documents\New project\frontend"
npm start
```

Backend compile check:

```powershell
cd "C:\Users\krish\OneDrive\Documents\New project\backend"
mvn -DskipTests compile
```

Frontend build check:

```powershell
cd "C:\Users\krish\OneDrive\Documents\New project\frontend"
npm run build
```

MySQL:

```powershell
mysql -u root -p
```

## 15. Recommended Full Test Order

Follow this exact order:

1. Start MySQL.
2. Run `database/schema.sql`.
3. Start backend.
4. Open `/api/actuator/health`.
5. Start frontend.
6. Login as admin.
7. Add patient.
8. Create appointment for that patient.
9. Try duplicate appointment slot.
10. Update appointment to `DONE` with revenue.
11. Check dashboard.
12. Open public booking page.
13. Book appointment as patient.
14. Check backend WhatsApp log.
15. Check MySQL tables.
16. Test APIs from Postman.
17. Enable WhatsApp credentials only after local flow works.
