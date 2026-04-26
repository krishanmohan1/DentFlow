# Codex Prompt: Build A Complete Gym Management System

You are a senior full-stack developer and product-minded UI designer. Build a complete premium Gym Management System called **FitFlow**.

Use the Dental Clinic Management System idea as a reference for structure: there should be a beautiful public client-facing website and a separate private management app for the gym owner/admin. Do not make it a single boring admin panel. Build it like a real business website plus a full management system.

Do not use Angular. Use React.

## Stack

Frontend:

- React 18+
- TypeScript
- Vite
- React Router
- Tailwind CSS or CSS modules
- shadcn/ui or Material UI
- Framer Motion for smooth animations
- Recharts for dashboard charts
- React Hook Form + Zod validation

Backend:

- Spring Boot 3.x
- REST APIs
- Spring Security
- JWT authentication
- JPA/Hibernate

Database:

- MySQL 8

Automation:

- Meta WhatsApp Business Cloud API
- Email notification support if simple to add

Payment:

- Add payment-ready architecture.
- Use Razorpay or Stripe integration placeholders/configuration.
- Membership payment flow should be implemented in UI and API shape, even if actual live payment keys are placeholders.

## Core Product Idea

FitFlow has two separate experiences.

### 1. Public Client Website

This is for visitors, leads, and gym members.

URL examples:

- `/`
- `/classes`
- `/trainers`
- `/membership`
- `/gallery`
- `/transformations`
- `/contact`
- `/book-demo`
- `/member-login`

The client website should look premium, energetic, modern, and trustworthy. It should feel like a high-end gym brand, not a basic CRUD app.

Visitors should be able to:

- Read about the gym
- Explore facilities
- View photos and videos
- See class categories
- See trainers
- View membership plans
- Book a free trial/demo session without login
- Become a member by choosing a plan and paying fee
- Submit inquiry/contact form
- See gym timing
- See location/map
- Read testimonials
- View transformation stories
- Optionally login as a member to see membership status and bookings

### 2. Gym Owner/Admin Website

This is private and protected by login.

URL examples:

- `/owner/login`
- `/owner/dashboard`
- `/owner/members`
- `/owner/leads`
- `/owner/bookings`
- `/owner/classes`
- `/owner/trainers`
- `/owner/memberships`
- `/owner/payments`
- `/owner/attendance`
- `/owner/whatsapp`
- `/owner/settings`

Gym owner/admin should be able to:

- Manage members
- Manage leads and inquiries
- Manage free demo bookings
- Manage memberships and renewals
- Manage trainers
- Manage class schedules
- Track attendance
- Track payments/revenue
- Send WhatsApp reminders
- See expiring memberships
- See today’s schedule
- See conversion funnel
- See monthly revenue and active members
- Update booking status
- Update payment status

## Important UI Requirement

The public client website and owner/admin dashboard must feel like two separate products.

Public client side:

- Stunning marketing website
- Full-width immersive sections
- Images/videos
- Strong calls to action
- Smooth animations
- Premium fitness brand feel
- Multi-page navigation

Owner/admin side:

- Practical dashboard
- Tables
- Filters
- Charts
- Forms
- Search
- Management actions
- Protected routes

Do not show owner/admin dashboard links or internal management features prominently to public visitors. Public website can have a small “Owner Login” link in the footer or top-right.

## Design Direction

Brand name:

```text
FitFlow
```

Visual style:

- Premium modern fitness brand
- Dark base with energetic accents
- Strong image/video usage
- Clean typography
- Large headings
- Smooth but not excessive animations
- Layout must be responsive
- Avoid cheap gym-template look

Suggested colors:

- Background: `#070a0f`
- Surface: `#111827`
- Accent: `#ff3d5a`
- Secondary accent: `#21d19f`
- Warning/gold: `#f7c948`
- Text: `#f8fafc`
- Muted text: `#9ca3af`

Fonts:

- Headings: `Sora`, `Montserrat`, or `Bebas Neue`
- Body: `Inter` or `DM Sans`

Use real images from reliable public URLs such as Unsplash where needed. Include different images for:

- Strength training
- Personal training
- Zumba/dance
- Yoga/stretching
- Cardio
- Crossfit/HIIT
- Gym equipment
- Transformation stories

Use video sections as designed blocks. If actual videos are not available, use video placeholders with thumbnail images and play buttons.

## Public Client Website Pages

### Home Page `/`

Build a high-impact homepage.

Sections:

1. Header/navigation
   - FitFlow logo
   - Home
   - Classes
   - Trainers
   - Membership
   - Gallery
   - Transformations
   - Contact
   - Book Free Trial button
   - Owner Login small link

2. Hero section
   - Full-width fitness image/video background
   - Strong headline
   - Subheadline
   - CTA buttons:
     - Book Free Trial
     - View Memberships
   - Trust stats:
     - Active members
     - Certified trainers
     - Weekly classes
     - Years in fitness

3. Facilities section
   - Strength zone
   - Cardio zone
   - Functional training
   - Locker rooms
   - Nutrition guidance
   - Recovery/stretch area

4. Popular programs
   - Personal training
   - Zumba
   - Yoga
   - HIIT
   - Strength training
   - Weight loss program
   - Bodybuilding
   - Senior fitness

5. Why choose FitFlow
   - Certified trainers
   - Flexible batches
   - Progress tracking
   - Clean equipment
   - Personalized plans
   - WhatsApp reminders

6. Trainer highlights
   - Cards with trainer photos, specialization, experience

7. Membership plan preview
   - Monthly
   - Quarterly
   - Yearly
   - Personal training add-on

8. Transformation stories
   - Before/after style cards
   - Client name
   - Goal
   - Duration

9. Testimonials

10. Location and timing
    - Gym hours
    - Address
    - Phone
    - Google Map placeholder/embed

11. Booking CTA
    - Free trial booking form or link to `/book-demo`

### Classes Page `/classes`

Show all gym classes/programs.

Each class should have:

- Name
- Category
- Difficulty
- Duration
- Calories estimate
- Trainer
- Timings
- Image/video thumbnail
- CTA to book demo

Classes:

- Zumba
- Yoga
- HIIT
- CrossFit
- Strength Training
- Personal Training
- Weight Loss Batch
- Muscle Gain Batch
- Functional Training
- Boxing/Cardio Kickboxing

Add filters:

- Morning
- Evening
- Beginner
- Advanced
- Weight loss
- Strength

### Trainers Page `/trainers`

Show trainers with:

- Photo
- Name
- Specialization
- Experience
- Certifications
- Available batches
- Rating
- CTA: Book trial with this trainer

### Membership Page `/membership`

Show pricing plans:

- Free trial
- Monthly
- Quarterly
- Half-yearly
- Yearly
- Personal training package
- Couple/family plan

Each plan:

- Price
- Duration
- Included facilities
- Number of classes
- Personal trainer option
- CTA:
  - Join now
  - Book free demo

Payment flow:

- User chooses plan
- Fills name, phone, email
- Chooses start date
- Clicks Pay/Join
- Backend creates membership request/payment record
- Payment integration can be mocked/config-ready

### Gallery Page `/gallery`

Show media-rich gallery:

- Gym floor
- Equipment
- Group class photos
- Zumba videos
- Yoga videos
- Transformation wall
- Trainer moments
- Events/challenges

Use tabs:

- Photos
- Videos
- Transformations
- Events

### Transformations Page `/transformations`

Show client success stories:

- Name
- Before/after image placeholders
- Duration
- Weight change
- Goal achieved
- Short story
- Program followed

### Contact Page `/contact`

Include:

- Contact form
- Phone
- WhatsApp number
- Email
- Address
- Gym timings
- Map
- Social links

### Book Demo Page `/book-demo`

Public form. No login required.

Fields:

- Name
- Phone
- Email optional
- Preferred date
- Preferred time
- Goal:
  - Weight loss
  - Muscle gain
  - General fitness
  - Zumba
  - Yoga
  - Personal training
- Preferred class/program
- Notes

On submit:

- Create lead
- Create demo booking
- Send WhatsApp confirmation

### Optional Member Login `/member-login`

Add UI and API structure for member login if reasonable.

Member can see:

- Active plan
- Expiry date
- Booked classes
- Payment history
- Attendance count

If full implementation is too large, build the route and UI placeholder cleanly.

## Owner/Admin Features

### Owner Login `/owner/login`

JWT-based login.

Default admin:

```text
admin / admin123
```

Do not show owner dashboard unless logged in.

### Owner Dashboard `/owner/dashboard`

Stats cards:

- Today’s demo bookings
- Active members
- Expiring memberships this week
- Monthly revenue
- Pending payments
- Attendance today
- Lead conversion %

Sections:

- Today’s class schedule
- Today’s demos
- Recent members
- Recent payments
- Expiring memberships
- Conversion funnel:
  - inquiries
  - demo booked
  - demo attended
  - joined

Charts:

- Monthly revenue chart
- Membership growth chart
- Attendance trend
- Class popularity

### Members Management `/owner/members`

Entity:

- id
- name
- phone
- email
- dob
- gender
- address
- emergency_contact
- fitness_goal
- medical_notes
- joined_at
- status: ACTIVE/INACTIVE/EXPIRED

Features:

- CRUD
- Search by name/phone
- Filter by status
- View member profile
- View attendance history
- View payment history
- View active membership

### Leads/Inquiries `/owner/leads`

Entity:

- id
- name
- phone
- email
- goal
- source
- status: NEW/CONTACTED/DEMO_BOOKED/JOINED/LOST
- notes
- created_at

Features:

- List leads
- Search/filter
- Convert lead to demo booking
- Convert lead to member
- Add follow-up notes
- WhatsApp follow-up action

### Demo Bookings `/owner/bookings`

Entity:

- id
- lead_id or member_id nullable
- name
- phone
- date
- time
- goal
- preferred_program
- status: PENDING/CONFIRMED/ATTENDED/NO_SHOW/CANCELLED
- notes
- created_at

Features:

- Create booking
- Public booking creates booking automatically
- Filter by date/status
- Calendar/list view
- Block double booking for same trainer/time if trainer is selected
- Update booking status
- Send WhatsApp confirmation
- Send reminders

### Class Schedule `/owner/classes`

Entity:

- id
- name
- category
- trainer_id
- day_of_week
- start_time
- end_time
- capacity
- difficulty
- room_or_zone
- status

Features:

- CRUD classes
- Calendar weekly view
- Capacity tracking
- Assign trainer
- View attendees

### Trainers `/owner/trainers`

Entity:

- id
- name
- phone
- email
- specialization
- experience_years
- bio
- certifications
- salary_type
- status
- photo_url

Features:

- CRUD
- Assign trainer to class
- View trainer schedule
- Track trainer demos/classes

### Membership Plans `/owner/memberships`

Plan entity:

- id
- name
- price
- duration_days
- benefits
- includes_personal_training
- status

Member subscription entity:

- id
- member_id
- plan_id
- start_date
- end_date
- status: ACTIVE/EXPIRED/CANCELLED
- amount_paid
- payment_status

Features:

- CRUD plans
- Assign plan to member
- Renew plan
- Show expiring plans
- Auto-mark expired plans using scheduled job

### Payments `/owner/payments`

Entity:

- id
- member_id
- membership_id
- amount
- method: CASH/UPI/CARD/ONLINE
- status: PENDING/PAID/FAILED/REFUNDED
- transaction_id
- paid_at
- created_at

Features:

- Record manual payment
- Online payment placeholder integration
- Filter by date/status
- Monthly revenue summary
- Export-ready data

### Attendance `/owner/attendance`

Entity:

- id
- member_id
- check_in_time
- check_out_time
- date
- mode: MANUAL/QR

Features:

- Manual check-in
- Manual check-out
- Attendance list
- Filter by date/member
- Attendance trend chart

### WhatsApp Automation `/owner/whatsapp`

Features:

- Demo booking confirmation
- Demo reminder 24h before
- Demo reminder 2h before
- Membership expiry reminder 7 days before
- Membership expiry reminder 1 day before
- Payment pending reminder
- Class reminder

Use Meta WhatsApp Cloud API:

```text
POST https://graph.facebook.com/v18.0/{phone_id}/messages
```

Message templates should be friendly Hindi-English mix.

Demo Confirmation:

```text
Namaste {name}! Aapka free gym trial confirm ho gaya hai.
Date: {date}
Time: {time}
Program: {program}

Comfortable workout clothes zaroor laayein.
FitFlow Gym
```

Demo 24h Reminder:

```text
Reminder: {name}, kal aapka free trial hai!
Time: {time}
Program: {program}

YES reply karke confirm karein.
```

Demo 2h Reminder:

```text
{name}, aaj {time} par aapka FitFlow trial hai. See you soon!
```

Membership Expiry:

```text
Hi {name}, aapki gym membership {date} ko expire ho rahi hai.
Renewal ke liye reply karein ya gym reception se contact karein.
```

## Backend Modules

Suggested package structure:

```text
src/main/java/com/fitflow/
  config/
    SecurityConfig
    JwtService
    WhatsAppConfig
  controller/
    AuthController
    PublicController
    MemberController
    LeadController
    BookingController
    ClassController
    TrainerController
    MembershipController
    PaymentController
    AttendanceController
    DashboardController
  service/
    MemberService
    LeadService
    BookingService
    ClassService
    TrainerService
    MembershipService
    PaymentService
    AttendanceService
    DashboardService
    WhatsAppService
    ReminderScheduler
  repository/
  model/
  dto/
  exception/
```

## Required Database Tables

Create MySQL schema for:

- users
- members
- leads
- demo_bookings
- trainers
- gym_classes
- class_enrollments
- membership_plans
- member_memberships
- payments
- attendance
- whatsapp_message_logs

Use proper:

- primary keys
- foreign keys
- indexes
- enum columns or string enum fields
- created_at
- updated_at

## Authentication

Owner/admin:

- JWT login
- Protected `/owner/**` APIs
- Single admin user can be hardcoded first or stored in DB

Public:

- Public website should not require login
- Public demo booking should not require login
- Public membership join form should not require login initially

Member login:

- Optional but preferred
- Can be phone + OTP-ready structure
- If OTP is too large, create placeholder with phone login flow and clean UI

## API Requirements

Public APIs:

- `POST /api/public/demo-bookings`
- `POST /api/public/inquiries`
- `GET /api/public/classes`
- `GET /api/public/trainers`
- `GET /api/public/membership-plans`
- `POST /api/public/membership-requests`

Auth APIs:

- `POST /api/auth/login`

Owner APIs:

- `GET /api/owner/dashboard`
- `GET /api/owner/members`
- `POST /api/owner/members`
- `PUT /api/owner/members/{id}`
- `DELETE /api/owner/members/{id}`
- `GET /api/owner/leads`
- `PUT /api/owner/leads/{id}/status`
- `GET /api/owner/bookings?date=&status=`
- `PUT /api/owner/bookings/{id}/status`
- `GET /api/owner/classes`
- `POST /api/owner/classes`
- `GET /api/owner/trainers`
- `POST /api/owner/trainers`
- `GET /api/owner/membership-plans`
- `POST /api/owner/membership-plans`
- `POST /api/owner/member-memberships`
- `GET /api/owner/payments`
- `POST /api/owner/payments`
- `GET /api/owner/attendance`
- `POST /api/owner/attendance/check-in`
- `POST /api/owner/attendance/check-out`

## Frontend Folder Structure

Use this React structure:

```text
src/
  app/
    router.tsx
    App.tsx
  public-site/
    pages/
      HomePage.tsx
      ClassesPage.tsx
      TrainersPage.tsx
      MembershipPage.tsx
      GalleryPage.tsx
      TransformationsPage.tsx
      ContactPage.tsx
      BookDemoPage.tsx
    components/
      PublicHeader.tsx
      PublicFooter.tsx
      Hero.tsx
      ProgramCard.tsx
      TrainerCard.tsx
      PricingCard.tsx
      TestimonialCard.tsx
      GalleryGrid.tsx
      DemoBookingForm.tsx
  owner/
    pages/
      OwnerLoginPage.tsx
      DashboardPage.tsx
      MembersPage.tsx
      LeadsPage.tsx
      BookingsPage.tsx
      ClassesPage.tsx
      TrainersPage.tsx
      MembershipsPage.tsx
      PaymentsPage.tsx
      AttendancePage.tsx
      WhatsAppPage.tsx
      SettingsPage.tsx
    components/
      OwnerLayout.tsx
      Sidebar.tsx
      StatCard.tsx
      DataTable.tsx
      StatusBadge.tsx
  shared/
    api/
      apiClient.ts
      authApi.ts
      publicApi.ts
      ownerApi.ts
    hooks/
    types/
    utils/
```

## Deliverables

Create:

1. Full Spring Boot backend files
2. Full React frontend files
3. MySQL schema SQL
4. `application.properties` template
5. README with setup steps
6. Postman collection JSON
7. Seed SQL with sample gym data
8. Feature guide explaining public side and owner side

## Quality Requirements

- Production-ready folder structure
- Good error handling
- Form validation
- Loading states
- Empty states
- Responsive design
- Protected owner routes
- Clean API services
- No fake broken buttons
- Every visible primary action should either work or show a clear coming-soon state
- Use realistic sample data
- Keep public website separate from owner dashboard

## Final Verification

After implementation:

- Run backend compile/test
- Run frontend build
- Confirm public website loads at `/`
- Confirm demo booking works without login
- Confirm owner login works
- Confirm owner dashboard loads only after login
- Confirm database tables are created
- Confirm Postman APIs work
- Confirm WhatsApp disabled mode logs messages

## Important Product Rule

The public client website should sell the gym experience.

The owner/admin website should manage the gym business.

Do not mix these two experiences.
