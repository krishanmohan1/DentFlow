# DentaFlow Feature Guide

DentaFlow has two sides:

1. Patient website
2. Doctor/Admin management system

## Patient Website

URL:

```text
http://localhost:4200
```

This is what a clinic visitor sees first.

Current patient-side features:

- Clinic landing page
- Dentist/clinic introduction
- Treatment list
- Facilities section
- Photo gallery
- Patient testimonial section
- Location/contact section
- Public appointment booking form
- No login required for booking
- WhatsApp confirmation trigger after booking

Patient flow:

1. Patient opens the website.
2. Patient reads about clinic services.
3. Patient checks facilities, gallery, testimonials, and location.
4. Patient books an appointment from the website.
5. Backend creates patient record if phone number is new.
6. Backend creates appointment.
7. Backend triggers WhatsApp confirmation.

## Doctor/Admin System

URL:

```text
http://localhost:4200/doctor/login
```

Default login:

```text
admin / admin123
```

Current doctor/admin features:

- Secure JWT login
- Dashboard cards
- Today's appointment count
- Total patient count
- No-show percentage
- Monthly revenue
- Today's sorted schedule
- Recent bookings
- Conversion funnel
- Patient CRUD
- Patient search by name or phone
- Appointment calendar-style date selector
- Appointment list
- Appointment creation
- Appointment status update
- Revenue entry when appointment is done
- Double-booking protection
- WhatsApp automation information page

Doctor/admin flow:

1. Doctor or receptionist logs in.
2. Adds or searches patient records.
3. Creates appointment for existing patient.
4. Checks today schedule.
5. Updates appointment status.
6. Marks completed appointments as `DONE`.
7. Adds revenue.
8. Tracks dashboard numbers.

## WhatsApp Automation

Current notification features:

- Confirmation message on appointment create
- 24h reminder scheduler
- 2h reminder scheduler
- Hindi-English message templates
- Meta WhatsApp Cloud API integration

Local testing mode:

```properties
whatsapp.enabled=false
```

In this mode, messages print in backend logs.

Real sending mode:

```properties
whatsapp.enabled=true
whatsapp.phone-number-id=YOUR_PHONE_NUMBER_ID
whatsapp.access-token=YOUR_ACCESS_TOKEN
```

## Current API Modules

Authentication:

- `POST /api/auth/login`

Patients:

- `GET /api/patients`
- `POST /api/patients`
- `PUT /api/patients/{id}`
- `DELETE /api/patients/{id}`

Appointments:

- `POST /api/appointments`
- `GET /api/appointments?date=&status=`
- `PUT /api/appointments/{id}/status`

Public booking:

- `POST /api/bookings`

Dashboard:

- `GET /api/dashboard`

## Not Built Yet But Good Next Features

These are useful improvements for a full clinic product:

- Patient login and patient portal
- Patient appointment history
- Patient can cancel/reschedule from portal
- Doctor notes per visit
- Prescription module
- Dental charting
- Treatment plan estimates
- Invoice and payment receipts
- Staff roles: doctor, receptionist, admin
- WhatsApp inbound replies like `YES`, `RESCHEDULE`, `CANCEL`
- Google Maps embed with real clinic address
- Real uploaded clinic images instead of stock images
- Real testimonial video uploads
- Email notifications
- Reports export to Excel/PDF

## Recommended Next Build Order

1. Add doctor/receptionist role-based users.
2. Add patient login.
3. Add appointment cancellation/reschedule.
4. Add treatment history and doctor notes.
5. Add billing/invoice module.
6. Add WhatsApp webhook for patient replies.
7. Add real media management for gallery and videos.
