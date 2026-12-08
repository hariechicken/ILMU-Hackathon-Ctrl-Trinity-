# ILMU-Hackathon-Ctrl-Trinity-

# AutoPulse Workshop Pro

A zero-paperwork automotive workshop management and customer portal built for **ILMUcode: Jom Bina** (Team Ctrl-Trinity).

🔗 **Live Working Product:** [https://hariechicken.github.io/ILMU-Hackathon-Ctrl-Trinity-/](https://hariechicken.github.io/ILMU-Hackathon-Ctrl-Trinity-/)

---

## Who It's For
Built for a **part-time automotive foreman** managing vehicle repairs solo—replacing manual WhatsApp spare-parts messages, paper receipts, and forgotten oil-change intervals with instant PDF spec sheets, automated dual-trigger service reminders, and online slot booking for car owners.

---

## Quick Test Guide (For Judges)
Use the **1-Click Role Switcher** bar at the top of the live site to test both portals immediately, or log in manually:

* **Foreman / Admin Account:** `foreman@autopulse.my` | Password: `demo123`
* **Customer Account (2 Linked Vehicles):** `ali@example.com` | Password: `demo123`
* **Reset Demo Data:** Click **Reset Demo Data** in the top bar at any time to restore the default vehicles, invoices, and slots.

---

## Key Features

### 1. Foreman / Workshop Admin Dashboard
* **AI Service & Parts Advisor:** Enter a vehicle complaint (e.g., *"brake noise"* or *"overheating + coolant leak"*), detect likely faults, select OEM equipment grades and tier pricing, and push checked items directly into an invoice.
* **Vehicle Registration & Supplier Parts PDF:** Record plate number, make/model, odometer mileage, VIN, engine code, and mandatory owner phone/email once; export a formatted **Spare Parts Spec Sheet PDF** (`jsPDF`) or share directly to parts suppliers via WhatsApp.
* **Dynamic Invoice Generator & Dual-Trigger Reminders:** Auto-fills workshop details, invoice number, and date; supports unlimited line items with optional **Next-Service Reminders** triggered by **mileage (KM) or duration (months), whichever comes first**.
* **Workshop Slot Calendar & Live Job Status:** Publish available date/time slots; customer bookings automatically display the vehicle plate on the calendar and allow 1-click status updates (`Booked` → `In Progress` → `Ready for Pickup`).
* **Vehicle History Search:** Search any car plate number to inspect past PDF invoices, replaced parts, and active service reminders.

### 2. Multi-Car Customer Portal
* **Automatic Email-Based Vehicle Linking:** Signing up or logging in with the email registered by the workshop automatically links all vehicles owned by that customer (`VKA 4821` and `WXY 7390` in the demo).
* **Receipts & Upcoming Reminders:** View and download past invoice PDFs and track upcoming mileage/date service reminders per vehicle.
* **Online Slot Booking & Notifications:** Book open workshop slots in one click and receive in-app + email notifications for invoices, job status updates, and due reminders.

---

## Tech Stack & Project Structure
* **Frontend:** HTML5, Tailwind CSS, Vanilla JavaScript (ES6+)
* **PDF Generation:** `jsPDF` (client-side Spare Parts Spec Sheets & Service Invoices)
* **Storage:** Browser `localStorage` for instant persistence across sessions

```text
├── index.html   # Main application layout (Auth, Foreman Admin, Customer Portal)
├── style.css    # Custom styling and plate badges
├── app.js       # State management, AI parts advisor, PDF export, and booking logic
└── README.md    # Project overview and testing guide
