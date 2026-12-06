const EMAILJS_PUBLIC_KEY = "CdUoDQpw9BwjA2dGY";
const EMAILJS_SERVICE_ID = "service_hecmqkd";
const EMAILJS_TEMPLATE_ID = "template_yl6atdn";

if (window.emailjs && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

function sendRealEmail(toEmail, toName, subject, message) {
  if (!window.emailjs || EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY" || EMAILJS_TEMPLATE_ID === "YOUR_TEMPLATE_ID") {
    showToast("EmailJS keys not set yet; showing preview modal only.", "warning");
    return;
  }
  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
    to_email: toEmail,
    to_name: toName,
    subject: subject,
    message: message
  }).then(
    () => showToast("Real email sent to " + toEmail + "!", "success"),
    (err) => {
      console.error("EmailJS error:", err);
      showToast("EmailJS send failed — check service/template IDs.", "warning");
    }
  );
}

/*************************************************************************
 * 1. STATE MANAGEMENT & REALISTIC MALAYSIAN WORKSHOP SEED DATA
 *************************************************************************/
const STORAGE_KEY = 'autopulse_workshop_pro_v1';

const WORKSHOP_INFO = {
  name: 'Apex Auto Garage Sdn Bhd',
  tagline: 'Precision Diagnostics, Servicing & Spare Parts',
  address: 'No. 18, Jalan Teknokrat 5, Cyber 5, 63000 Cyberjaya, Selangor',
  phone: '+60 3-8322 8890',
  email: 'service@apexautogarage.my',
  sstNo: 'W10-2604-32000192'
};

// Helper to get relative date strings YYYY-MM-DD
function getRelativeDate(daysOffset) {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split('T')[0];
}

function getDefaultData() {
  const today = getRelativeDate(0);
  const tomorrow = getRelativeDate(1);
  const dayAfter = getRelativeDate(2);
  const nextWeek = getRelativeDate(5);

  return {
    currentUser: null, // { role: 'foreman' | 'customer', name, email }
    users: [
      {
        id: 'u-foreman-1',
        role: 'foreman',
        name: 'Master Foreman Hafiz',
        email: 'foreman@apexauto.my',
        password: '123'
      },
      {
        id: 'u-cust-1',
        role: 'customer',
        name: 'Ahmad Ali bin Razak',
        email: 'ali@example.com',
        password: '123'
      }
    ],
    vehicles: [
      {
        id: 'veh-1',
        plate: 'VKA 4821',
        make: 'Toyota',
        model: 'Camry 2.0G',
        year: '2021',
        mileage: 64500,
        chassis: 'MR053BK4007192834',
        engineCode: '6AR-FSE 2.0L',
        ownerName: 'Ahmad Ali bin Razak',
        ownerPhone: '+60 12-345 6789',
        ownerEmail: 'ali@example.com',
        sparePartsNotes: 'Uses 0W-20 Fully Synthetic EO, Denso Iridium spark plugs, original Toyota oil filter 90915-YZZD2.',
        createdAt: getRelativeDate(-120)
      },
      {
        id: 'veh-2',
        plate: 'WXY 7390',
        make: 'Perodua',
        model: 'Myvi 1.5 AV',
        year: '2022',
        mileage: 41200,
        chassis: 'PM2M800S00291847',
        engineCode: '2NR-VE 1.5L Dual VVT-i',
        ownerName: 'Ahmad Ali bin Razak',
        ownerPhone: '+60 12-345 6789',
        ownerEmail: 'ali@example.com',
        sparePartsNotes: 'Perodua Genuine 0W-20, ATF D3-SP transmission fluid, front brake pad OEM 04465-BZ170.',
        createdAt: getRelativeDate(-90)
      },
      {
        id: 'veh-3',
        plate: 'BQM 9012',
        make: 'Honda',
        model: 'Civic FE 1.5 Turbo',
        year: '2023',
        mileage: 29800,
        chassis: 'MRHFE1650PT041122',
        engineCode: 'L15B7 VTEC Turbo',
        ownerName: 'Sarah Lim Wei Ling',
        ownerPhone: '+60 17-889 2210',
        ownerEmail: 'sarah.lim@example.com',
        sparePartsNotes: 'Honda HCF-2 CVT fluid required every 40,000 km. Air filter OEM 17220-64A-A00.',
        createdAt: getRelativeDate(-45)
      }
    ],
    invoices: [
      {
        id: 'INV-2026-001',
        date: getRelativeDate(-95),
        plate: 'VKA 4821',
        mileageAtService: 55000,
        ownerName: 'Ahmad Ali bin Razak',
        ownerEmail: 'ali@example.com',
        items: [
          {
            name: 'Toyota Genuine 0W-20 Fully Synthetic Oil (4L)',
            qty: 1,
            price: 215.00,
            reminder: {
              enabled: true,
              intervalKm: 10000,
              intervalMonths: 6
            }
          },
          {
            name: 'Original Oil Filter & Drain Plug Washer',
            qty: 1,
            price: 48.00,
            reminder: { enabled: false }
          },
          {
            name: '24-Point Safety & OBD2 Diagnostic Scan',
            qty: 1,
            price: 60.00,
            reminder: { enabled: false }
          }
        ],
        total: 323.00
      },
      {
        id: 'INV-2026-002',
        date: getRelativeDate(-40),
        plate: 'WXY 7390',
        mileageAtService: 36500,
        ownerName: 'Ahmad Ali bin Razak',
        ownerEmail: 'ali@example.com',
        items: [
          {
            name: 'Perodua Genuine 0W-20 Engine Oil + Oil Filter',
            qty: 1,
            price: 168.00,
            reminder: {
              enabled: true,
              intervalKm: 5000,
              intervalMonths: 3
            }
          },
          {
            name: 'Front Disc Brake Pad Set (OEM)',
            qty: 1,
            price: 145.00,
            reminder: {
              enabled: true,
              intervalKm: 25000,
              intervalMonths: 18
            }
          }
        ],
        total: 313.00
      },
      {
        id: 'INV-2026-003',
        date: getRelativeDate(-15),
        plate: 'BQM 9012',
        mileageAtService: 29800,
        ownerName: 'Sarah Lim Wei Ling',
        ownerEmail: 'sarah.lim@example.com',
        items: [
          {
            name: 'Honda Fully Synthetic 0W-20 Service Package',
            qty: 1,
            price: 280.00,
            reminder: {
              enabled: true,
              intervalKm: 10000,
              intervalMonths: 6
            }
          },
          {
            name: 'Cabin & Engine Air Filter Replacement',
            qty: 1,
            price: 115.00,
            reminder: { enabled: false }
          }
        ],
        total: 395.00
      }
    ],
    reminders: [
      {
        id: 'rem-1',
        invoiceId: 'INV-2026-001',
        plate: 'VKA 4821',
        ownerEmail: 'ali@example.com',
        itemName: 'Toyota Genuine 0W-20 Fully Synthetic Oil (4L)',
        serviceDate: getRelativeDate(-95),
        serviceMileage: 55000,
        intervalKm: 10000,
        intervalMonths: 6,
        dueMileage: 65000, // Current is 64,500 -> almost due!
        dueDate: getRelativeDate(85),
        status: 'Upcoming', // 'Upcoming' | 'Due Soon' | 'Overdue'
        notified: false
      },
      {
        id: 'rem-2',
        invoiceId: 'INV-2026-002',
        plate: 'WXY 7390',
        ownerEmail: 'ali@example.com',
        itemName: 'Perodua Genuine 0W-20 Engine Oil + Oil Filter',
        serviceDate: getRelativeDate(-40),
        serviceMileage: 36500,
        intervalKm: 5000,
        intervalMonths: 3,
        dueMileage: 41500, // Current is 41,200 -> 300km left!
        dueDate: getRelativeDate(50),
        status: 'Due Soon',
        notified: true
      },
      {
        id: 'rem-3',
        invoiceId: 'INV-2026-002',
        plate: 'WXY 7390',
        ownerEmail: 'ali@example.com',
        itemName: 'Front Disc Brake Pad Set (OEM)',
        serviceDate: getRelativeDate(-40),
        serviceMileage: 36500,
        intervalKm: 25000,
        intervalMonths: 18,
        dueMileage: 61500,
        dueDate: getRelativeDate(500),
        status: 'Upcoming',
        notified: false
      }
    ],
    slots: [
      {
        id: 'slot-1',
        date: today,
        time: '09:00 AM',
        status: 'Booked', // 'Available' | 'Booked' | 'In Progress' | 'Ready for Pickup'
        bookedPlate: 'BQM 9012',
        ownerEmail: 'sarah.lim@example.com',
        ownerPhone: '+60 17-889 2210',
        serviceNote: 'Check rattling sound near front left suspension over bumps.'
      },
      {
        id: 'slot-2',
        date: today,
        time: '11:30 AM',
        status: 'Available',
        bookedPlate: '',
        ownerEmail: '',
        ownerPhone: '',
        serviceNote: ''
      },
      {
        id: 'slot-3',
        date: today,
        time: '02:30 PM',
        status: 'Available',
        bookedPlate: '',
        ownerEmail: '',
        ownerPhone: '',
        serviceNote: ''
      },
      {
        id: 'slot-4',
        date: tomorrow,
        time: '09:00 AM',
        status: 'Available',
        bookedPlate: '',
        ownerEmail: '',
        ownerPhone: '',
        serviceNote: ''
      },
      {
        id: 'slot-5',
        date: tomorrow,
        time: '11:30 AM',
        status: 'Available',
        bookedPlate: '',
        ownerEmail: '',
        ownerPhone: '',
        serviceNote: ''
      },
      {
        id: 'slot-6',
        date: tomorrow,
        time: '03:00 PM',
        status: 'Available',
        bookedPlate: '',
        ownerEmail: '',
        ownerPhone: '',
        serviceNote: ''
      },
      {
        id: 'slot-7',
        date: dayAfter,
        time: '10:00 AM',
        status: 'Available',
        bookedPlate: '',
        ownerEmail: '',
        ownerPhone: '',
        serviceNote: ''
      },
      {
        id: 'slot-8',
        date: nextWeek,
        time: '09:30 AM',
        status: 'Available',
        bookedPlate: '',
        ownerEmail: '',
        ownerPhone: '',
        serviceNote: ''
      }
    ],
    notifications: [
      {
        id: 'notif-1',
        targetRole: 'foreman',
        targetEmail: 'foreman@apexauto.my',
        title: 'New Slot Booking: BQM 9012',
        message: 'Sarah Lim booked today at 09:00 AM (Front left suspension check).',
        time: '25 mins ago',
        read: false,
        type: 'booking'
      },
      {
        id: 'notif-2',
        targetRole: 'customer',
        targetEmail: 'ali@example.com',
        title: 'Service Reminder: WXY 7390 (300 km left)',
        message: 'Your Perodua Myvi (WXY 7390) is approaching 41,500 km for Engine Oil service (whichever comes first). Copy sent to ali@example.com.',
        time: '1 hour ago',
        read: false,
        type: 'reminder'
      },
      {
        id: 'notif-3',
        targetRole: 'customer',
        targetEmail: 'ali@example.com',
        title: 'Invoice INV-2026-002 Generated',
        message: 'Invoice RM 313.00 for WXY 7390 has been emailed to ali@example.com.',
        time: '40 days ago',
        read: true,
        type: 'invoice'
      }
    ]
  };
}

let state = loadState();

// UI transient state
let uiState = {
  authMode: 'login', // 'login' | 'signup'
  authRole: 'foreman', // 'foreman' | 'customer'
  foremanTab: 'vehicles', // 'vehicles' | 'invoice' | 'calendar' | 'history'
  showNotifDropdown: false,
  historySearchQuery: '',
  selectedCustomerPlate: null,
  selectedBookingDate: getRelativeDate(0),
  aiAdvisorQuery: '',
  aiAdvisorResults: null,
  // Invoice Builder draft state
  invoiceDraft: {
    plate: '',
    currentMileage: '',
    items: [
      { name: '', qty: 1, price: '', reminderEnabled: false, intervalKm: 10000, intervalMonths: 6 }
    ]
  }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = getDefaultData();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw);
  } catch (e) {
    return getDefaultData();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save state:', e);
  }
}

function resetDemoData() {
  state = getDefaultData();
  saveState();
  uiState.foremanTab = 'vehicles';
  uiState.selectedCustomerPlate = null;
  uiState.showNotifDropdown = false;
  uiState.aiAdvisorQuery = '';
  uiState.aiAdvisorResults = null;
  showToast('Demo data reset to clean initial state!', 'info');
  render();
}

/*************************************************************************
 * 2. TOAST & EMAIL SIMULATION HELPERS
 *************************************************************************/
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const id = 'toast-' + Date.now();
  const colors = {
    success: 'bg-emerald-900 border-emerald-700 text-white',
    info: 'bg-slate-900 border-slate-700 text-white',
    warning: 'bg-amber-600 border-amber-500 text-white',
    error: 'bg-rose-600 border-rose-500 text-white'
  };
  const icons = {
    success: 'fa-circle-check text-emerald-400',
    info: 'fa-circle-info text-blue-400',
    warning: 'fa-triangle-exclamation text-amber-200',
    error: 'fa-circle-xmark text-rose-200'
  };

  const toast = document.createElement('div');
  toast.id = id;
  toast.className = `pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-xl border shadow-xl text-sm animate-fade ${colors[type] || colors.info}`;
  toast.innerHTML = `
    <i class="fa-solid ${icons[type] || icons.info} mt-0.5 text-base"></i>
    <div class="flex-1 font-medium leading-snug">${message}</div>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    if (toast.parentNode) toast.remove();
  }, 4200);
}

function openEmailModal(to, subject, body) {
  document.getElementById('email-modal-to').textContent = to;
  document.getElementById('email-modal-subject').textContent = subject;
  document.getElementById('email-modal-body').textContent = body;
  document.getElementById('email-modal').classList.remove('hidden');
}

function closeEmailModal() {
  document.getElementById('email-modal').classList.add('hidden');
}

function pushNotification({ targetRole, targetEmail, title, message, type = 'info' }) {
  state.notifications.unshift({
    id: 'notif-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
    targetRole,
    targetEmail: targetEmail.toLowerCase(),
    title,
    message,
    time: 'Just now',
    read: false,
    type
  });
  saveState();
}

/*************************************************************************
 * 3. PDF GENERATION ENGINE (jsPDF) — SPARE PARTS SPEC & INVOICE PDF
 *************************************************************************/
function generateSparePartsPDF(vehicleId) {
  const v = state.vehicles.find(item => item.id === vehicleId);
  if (!v) return;

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // Header Banner
  doc.setFillColor(15, 23, 42); // Slate 900
  doc.rect(0, 0, 210, 38, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text(WORKSHOP_INFO.name.toUpperCase(), 14, 16);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(203, 213, 225);
  doc.text('SPARE PARTS PROCUREMENT & VEHICLE SPECIFICATION SHEET', 14, 24);
  doc.text(`Tel: ${WORKSHOP_INFO.phone}  |  Generated: ${new Date().toLocaleDateString('en-MY')}`, 14, 31);

  // Plate Number Box
  doc.setFillColor(245, 158, 11); // Amber 500
  doc.roundedRect(148, 10, 48, 18, 3, 3, 'F');
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text(v.plate, 172, 21.5, { align: 'center' });

  // Vehicle Technical Details Section
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.text('1. VEHICLE IDENTIFICATION & TECHNICAL SPECS', 14, 52);
  doc.setDrawColor(226, 232, 240);
  doc.line(14, 55, 196, 55);

  const specs = [
    ['Registration Plate:', v.plate],
    ['Make & Model:', `${v.make} ${v.model}`],
    ['Manufacturing Year:', v.year || 'N/A'],
    ['Chassis / VIN No.:', v.chassis || 'Not Recorded'],
    ['Engine Code / Spec:', v.engineCode || 'Standard OEM'],
    ['Recorded Mileage:', `${Number(v.mileage).toLocaleString()} km`]
  ];

  let y = 65;
  specs.forEach(([label, val]) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(71, 85, 105);
    doc.text(label, 16, y);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(15, 23, 42);
    doc.text(String(val), 75, y);
    y += 9;
  });

  // Spare Parts Notes Box
  y += 6;
  doc.setFontSize(13);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('2. REQUIRED SPARE PARTS & FOREMAN NOTES', 14, y);
  doc.line(14, y + 3, 196, y + 3);

  y += 10;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(14, y, 182, 42, 3, 3, 'FD');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(30, 41, 59);
  const splitNotes = doc.splitTextToSize(v.sparePartsNotes || 'Standard OEM replacement parts required. Please verify with Chassis/VIN number above.', 172);
  doc.text(splitNotes, 19, y + 9);

  // Footer instruction for Spare Parts Supplier
  y += 55;
  doc.setFillColor(239, 246, 255);
  doc.roundedRect(14, y, 182, 24, 3, 3, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(29, 78, 216);
  doc.text('FOR SPARE PARTS SUPPLIER USE:', 19, y + 9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(30, 58, 138);
  doc.text(`Please quote availability & workshop trade price referencing Plate ${v.plate} (${v.make} ${v.model}).`, 19, y + 17);

  doc.save(`SpareParts_Spec_${v.plate.replace(/\s+/g, '_')}.pdf`);
  showToast(`Spare Parts PDF downloaded for ${v.plate}!`, 'success');
}

function generateInvoicePDF(invoiceId) {
  const inv = state.invoices.find(i => i.id === invoiceId);
  if (!inv) return;
  const veh = state.vehicles.find(v => v.plate === inv.plate);

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // Top Header
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, 210, 42, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text(WORKSHOP_INFO.name, 14, 16);

  doc.setFontSize(9.5);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(203, 213, 225);
  doc.text(WORKSHOP_INFO.address, 14, 23);
  doc.text(`Tel: ${WORKSHOP_INFO.phone}  |  Email: ${WORKSHOP_INFO.email}`, 14, 29);
  doc.text(`SST Reg: ${WORKSHOP_INFO.sstNo}`, 14, 35);

  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(245, 158, 11);
  doc.text('INVOICE', 196, 20, { align: 'right' });

  doc.setFontSize(10);
  doc.setTextColor(255, 255, 255);
  doc.text(`# ${inv.id}`, 196, 28, { align: 'right' });
  doc.text(`Date: ${inv.date}`, 196, 34, { align: 'right' });

  // Bill To & Vehicle Info Box
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('BILLED TO:', 14, 53);
  doc.setFont('helvetica', 'normal');
  doc.text(inv.ownerName, 14, 59);
  doc.text(`Email: ${inv.ownerEmail}`, 14, 65);
  if (veh) {
    doc.text(`Phone: ${veh.ownerPhone}`, 14, 71);
  }

  doc.setFont('helvetica', 'bold');
  doc.text('VEHICLE DETAILS:', 120, 53);
  doc.setFont('helvetica', 'normal');
  doc.text(`Plate No.: ${inv.plate}`, 120, 59);
  doc.text(`Vehicle: ${veh ? `${veh.make} ${veh.model} (${veh.year})` : 'Registered Vehicle'}`, 120, 65);
  doc.text(`Service Mileage: ${Number(inv.mileageAtService).toLocaleString()} km`, 120, 71);

  // Table Header
  let y = 83;
  doc.setFillColor(241, 245, 249);
  doc.rect(14, y, 182, 10, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85);
  doc.text('#', 17, y + 6.5);
  doc.text('PART / SERVICE DESCRIPTION', 26, y + 6.5);
  doc.text('QTY', 132, y + 6.5, { align: 'right' });
  doc.text('UNIT (RM)', 162, y + 6.5, { align: 'right' });
  doc.text('TOTAL (RM)', 193, y + 6.5, { align: 'right' });

  y += 16;
  inv.items.forEach((item, idx) => {
    const lineTotal = (Number(item.qty) * Number(item.price)).toFixed(2);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(String(idx + 1), 17, y);
    doc.text(item.name, 26, y);

    doc.setFont('helvetica', 'normal');
    doc.text(String(item.qty), 132, y, { align: 'right' });
    doc.text(Number(item.price).toFixed(2), 162, y, { align: 'right' });
    doc.setFont('helvetica', 'bold');
    doc.text(lineTotal, 193, y, { align: 'right' });

    // Check if item has a reminder attached
    if (item.reminder && item.reminder.enabled) {
      y += 5.5;
      const nextKm = Number(inv.mileageAtService) + Number(item.reminder.intervalKm);
      const d = new Date(inv.date);
      d.setMonth(d.getMonth() + Number(item.reminder.intervalMonths));
      const nextDateStr = d.toISOString().split('T')[0];

      doc.setFontSize(8.5);
      doc.setFont('helvetica', 'italic');
      doc.setTextColor(180, 83, 9); // Amber 700
      doc.text(
        `↳ Next Service Reminder: Every ${Number(item.reminder.intervalKm).toLocaleString()} km (${nextKm.toLocaleString()} km) OR ${item.reminder.intervalMonths} mos (${nextDateStr}) — whichever comes first.`,
        26,
        y
      );
    }

    y += 9;
    doc.setDrawColor(241, 245, 249);
    doc.line(14, y - 3, 196, y - 3);
  });

  // Grand Total Box
  y += 6;
  doc.setFillColor(15, 23, 42);
  doc.roundedRect(124, y, 72, 16, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('GRAND TOTAL:', 129, y + 10);
  doc.setFontSize(12);
  doc.setTextColor(245, 158, 11);
  doc.text(`RM ${Number(inv.total).toFixed(2)}`, 191, y + 10, { align: 'right' });

  // Footer
  y += 30;
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('Thank you for trusting Apex Auto Garage with your vehicle!', 14, y);
  doc.text('Automated service reminders have been scheduled and linked to your customer portal.', 14, y + 5);

  doc.save(`${inv.id}_${inv.plate.replace(/\s+/g, '_')}.pdf`);
  showToast(`Invoice PDF (${inv.id}) downloaded!`, 'success');
}

/*************************************************************************
 * 4. AUTHENTICATION & MULTI-CAR EMAIL LINKING
 *************************************************************************/
function quickLogin(role) {
  if (role === 'foreman') {
    state.currentUser = {
      role: 'foreman',
      name: 'Master Foreman Hafiz',
      email: 'foreman@apexauto.my'
    };
    showToast('Logged in as Foreman (Workshop Admin)', 'info');
  } else {
    state.currentUser = {
      role: 'customer',
      name: 'Ahmad Ali bin Razak',
      email: 'ali@example.com'
    };
    const cars = getCustomerVehicles('ali@example.com');
    uiState.selectedCustomerPlate = cars.length ? cars[0].plate : null;
    showToast(`Logged in as Customer (${cars.length} vehicles linked to ali@example.com)`, 'success');
  }
  uiState.showNotifDropdown = false;
  saveState();
  render();
}

function handleAuthSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const email = form.email.value.trim().toLowerCase();
  const password = form.password.value.trim();
  const role = uiState.authRole;

  if (!email || !password) {
    showToast('Please enter your email and password.', 'error');
    return;
  }

  if (uiState.authMode === 'signup') {
    const name = form.fullName.value.trim();
    if (!name) {
      showToast('Please enter your full name.', 'error');
      return;
    }
    const existing = state.users.find(u => u.email === email && u.role === role);
    if (existing) {
      showToast('Account already exists with this email. Please log in.', 'warning');
      uiState.authMode = 'login';
      render();
      return;
    }
    const newUser = {
      id: 'u-' + Date.now(),
      role,
      name,
      email,
      password
    };
    state.users.push(newUser);
    state.currentUser = { role, name, email };
    saveState();

    if (role === 'customer') {
      const linkedCars = getCustomerVehicles(email);
      uiState.selectedCustomerPlate = linkedCars.length ? linkedCars[0].plate : null;
      if (linkedCars.length > 0) {
        showToast(`Welcome ${name}! Automatically linked ${linkedCars.length} vehicle(s) registered under ${email}.`, 'success');
      } else {
        showToast(`Account created! No vehicles found under ${email} yet—ask your workshop foreman to register your car with this email.`, 'info');
      }
    } else {
      showToast(`Foreman account created for ${name}!`, 'success');
    }
    render();
  } else {
    // Login mode
    let user = state.users.find(u => u.email === email && u.role === role);
    if (!user) {
      const vehMatch = state.vehicles.find(v => v.ownerEmail.toLowerCase() === email);
      if (role === 'customer' && vehMatch) {
        user = { id: 'u-' + Date.now(), role: 'customer', name: vehMatch.ownerName, email, password };
        state.users.push(user);
      } else {
        showToast('Invalid credentials or role. Try the 1-click Demo buttons at the top or Sign Up!', 'error');
        return;
      }
    }
    state.currentUser = { role: user.role, name: user.name, email: user.email };
    if (role === 'customer') {
      const linkedCars = getCustomerVehicles(email);
      uiState.selectedCustomerPlate = linkedCars.length ? linkedCars[0].plate : null;
    }
    saveState();
    showToast(`Welcome back, ${user.name}!`, 'success');
    render();
  }
}

function logout() {
  state.currentUser = null;
  uiState.showNotifDropdown = false;
  saveState();
  render();
}

function getCustomerVehicles(email) {
  if (!email) return [];
  return state.vehicles.filter(v => v.ownerEmail.toLowerCase() === email.toLowerCase());
}

/*************************************************************************
 * 5. AI SERVICE & PARTS ADVISOR (WITH CHECKBOXES & TIERED PRICING)
 *************************************************************************/
const AI_QUICK_SUGGESTIONS = [
  'grinding noise when braking + steering pull',
  'engine overheating + coolant leak',
  'car won’t start + clicking sound',
  'aircond blowing warm air + musty smell',
  'engine jerking + rough idle + high fuel consumption',
  'hard gear shifting + transmission slipping',
  'humming noise from wheel at high speed',
  'heavy steering + whining noise when turning'
];

const AI_DIAGNOSTIC_KB = [
  {
    keywords: ['grind', 'grinding', 'squeal', 'brake', 'braking', 'stopping', 'pad', 'rotor', 'disc'],
    diagnosis: 'Worn Brake Friction Material / Scored Disc Rotor',
    confidence: '96%',
    parts: [
      {
        selected: true,
        selectedTier: 1,
        qty: 1,
        reminderEnabled: true,
        intervalKm: 25000,
        intervalMonths: 18,
        options: [
          { tier: 'Budget / Aftermarket', name: 'Front Ceramic Brake Pad Set (Standard)', price: 95.00 },
          { tier: 'OEM Genuine', name: 'Front Disc Brake Pad Set (OEM)', price: 155.00 },
          { tier: 'Heavy-Duty / Performance', name: 'Brembo / Akebono Performance Brake Pad Set', price: 245.00 }
        ]
      },
      {
        selected: true,
        selectedTier: 1,
        qty: 1,
        reminderEnabled: false,
        intervalKm: 10000,
        intervalMonths: 6,
        options: [
          { tier: 'Resurface Service', name: 'Brake Rotor Skimming / Resurfacing (Pair)', price: 90.00 },
          { tier: 'OEM Replacement', name: 'New OEM Ventilated Front Brake Rotors (Pair)', price: 320.00 },
          { tier: 'Slotted Performance', name: 'High-Carbon Slotted Brake Rotors (Pair)', price: 460.00 }
        ]
      },
      {
        selected: true,
        selectedTier: 1,
        qty: 1,
        reminderEnabled: true,
        intervalKm: 40000,
        intervalMonths: 24,
        options: [
          { tier: 'Standard DOT 3', name: 'DOT 3 Brake Fluid Top-Up & Bleed', price: 45.00 },
          { tier: 'OEM DOT 4', name: 'DOT 4 Synthetic Brake Fluid Full Flush', price: 65.00 },
          { tier: 'Racing DOT 5.1', name: 'Motul RBF 600 High-Temp Brake Fluid Flush', price: 115.00 }
        ]
      }
    ]
  },
  {
    keywords: ['pull', 'pulling', 'steer', 'steering', 'alignment', 'vibrate', 'vibration', 'wobble', 'rattle', 'knock', 'bump', 'suspension', 'absorber'],
    diagnosis: 'Suspension Geometry / Tie-Rod or Lower Arm Wear',
    confidence: '92%',
    parts: [
      {
        selected: true,
        selectedTier: 1,
        qty: 1,
        reminderEnabled: false,
        intervalKm: 10000,
        intervalMonths: 6,
        options: [
          { tier: 'Aftermarket', name: 'Lower Control Arm Bushings Replacement', price: 140.00 },
          { tier: 'OEM Genuine', name: 'Lower Control Arm & Ball Joint Assembly', price: 240.00 },
          { tier: 'Heavy-Duty Pair', name: 'Complete Left & Right Lower Arm Set (Heavy-Duty)', price: 450.00 }
        ]
      },
      {
        selected: true,
        selectedTier: 1,
        qty: 1,
        reminderEnabled: false,
        intervalKm: 10000,
        intervalMonths: 6,
        options: [
          { tier: 'Standard', name: 'Outer Tie Rod End Replacement', price: 95.00 },
          { tier: 'OEM Complete', name: 'Rack End & Tie Rod End Complete Set', price: 165.00 },
          { tier: 'Japanese 555 OEM', name: '555 Japan Heavy-Duty Steering Linkage Kit', price: 230.00 }
        ]
      },
      {
        selected: true,
        selectedTier: 1,
        qty: 1,
        reminderEnabled: true,
        intervalKm: 10000,
        intervalMonths: 6,
        options: [
          { tier: 'Front Toe Only', name: '2-Wheel Front Toe Alignment', price: 45.00 },
          { tier: '3D 4-Wheel Standard', name: 'Computerized 3D 4-Wheel Alignment & Balancing', price: 85.00 },
          { tier: 'Full Camber + Road Force', name: '3D Alignment + Camber Bolts + Road-Force Balance', price: 145.00 }
        ]
      }
    ]
  },
  {
    keywords: ['overheat', 'overheating', 'hot', 'temperature', 'coolant', 'radiator', 'water', 'leak', 'fan'],
    diagnosis: 'Cooling System / Thermostat or Radiator Flow Restriction',
    confidence: '94%',
    parts: [
      {
        selected: true,
        selectedTier: 1,
        qty: 1,
        reminderEnabled: false,
        intervalKm: 10000,
        intervalMonths: 6,
        options: [
          { tier: 'Aftermarket', name: 'Replacement Thermostat Valve', price: 68.00 },
          { tier: 'OEM Genuine', name: 'OEM Thermostat & Rubber Gasket Seal', price: 110.00 },
          { tier: 'OEM + Water Pump', name: 'OEM Thermostat + AISIN Water Pump Assembly', price: 340.00 }
        ]
      },
      {
        selected: true,
        selectedTier: 1,
        qty: 1,
        reminderEnabled: true,
        intervalKm: 40000,
        intervalMonths: 24,
        options: [
          { tier: 'Standard Concentrate', name: 'Standard Green Radiator Coolant (4L)', price: 48.00 },
          { tier: 'OEM Long-Life', name: 'OEM Super Long-Life Pre-Mixed Coolant (4L)', price: 78.00 },
          { tier: 'Flush + OEM Coolant', name: 'Chemical Radiator Flush + OEM Coolant (4L)', price: 135.00 }
        ]
      }
    ]
  },
  {
    keywords: ['start', 'starting', 'crank', 'battery', 'click', 'dead', 'alternator', 'dim', 'voltage'],
    diagnosis: 'Weak Cranking Voltage / Charging System Fault',
    confidence: '95%',
    parts: [
      {
        selected: true,
        selectedTier: 1,
        qty: 1,
        reminderEnabled: true,
        intervalKm: 45000,
        intervalMonths: 24,
        options: [
          { tier: 'Standard Wet/MF', name: 'Maintenance-Free Standard Battery (NS40ZL/NS60)', price: 210.00 },
          { tier: 'OEM EFB/AGM', name: 'Amaron / Varta EFB Start-Stop Battery (NS60/DIN55)', price: 295.00 },
          { tier: 'High-CCA AGM Pro', name: 'Varta Silver Dynamic AGM Heavy-Duty Battery', price: 440.00 }
        ]
      },
      {
        selected: true,
        selectedTier: 0,
        qty: 1,
        reminderEnabled: false,
        intervalKm: 10000,
        intervalMonths: 6,
        options: [
          { tier: 'Diagnostic Test', name: 'Alternator & Starter Cranking Load Diagnostic', price: 45.00 },
          { tier: 'Reconditioned Unit', name: 'Reconditioned OEM Alternator Replacement', price: 420.00 },
          { tier: 'Brand New OEM', name: 'Brand New Denso / Bosch OEM Alternator', price: 780.00 }
        ]
      }
    ]
  },
  {
    keywords: ['aircond', 'aircon', 'ac', 'warm', 'cold', 'compressor', 'cabin', 'smell', 'cooling'],
    diagnosis: 'A/C Refrigerant Depletion / Clogged Cabin Filtration',
    confidence: '91%',
    parts: [
      {
        selected: true,
        selectedTier: 1,
        qty: 1,
        reminderEnabled: true,
        intervalKm: 20000,
        intervalMonths: 12,
        options: [
          { tier: 'Gas Top-Up Only', name: 'R134a A/C Refrigerant Gas Top-Up', price: 65.00 },
          { tier: 'Full Vacuum + Oil', name: 'Automated R134a Recovery, Vacuum & Compressor Oil', price: 115.00 },
          { tier: 'Full Flushing Package', name: 'A/C System Flushing + Denso Compressor Oil + Gas', price: 220.00 }
        ]
      },
      {
        selected: true,
        selectedTier: 1,
        qty: 1,
        reminderEnabled: true,
        intervalKm: 15000,
        intervalMonths: 12,
        options: [
          { tier: 'Standard Paper', name: 'Standard Cabin Air Filter', price: 32.00 },
          { tier: 'Activated Carbon', name: 'Activated Carbon Anti-Odor Cabin Filter', price: 55.00 },
          { tier: 'HEPA + Anti-Bacterial', name: 'HEPA PM2.5 Cabin Filter + Evaporator Mist Sanitizer', price: 95.00 }
        ]
      }
    ]
  },
  {
    keywords: ['jerk', 'jerking', 'misfire', 'rough', 'idle', 'power', 'sluggish', 'fuel', 'plug', 'oil', 'service', 'consumption'],
    diagnosis: 'Ignition / Air-Fuel Combustion & Lubrication Service',
    confidence: '90%',
    parts: [
      {
        selected: true,
        selectedTier: 1,
        qty: 1,
        reminderEnabled: true,
        intervalKm: 10000,
        intervalMonths: 6,
        options: [
          { tier: 'Semi-Synthetic 10W-40', name: 'Semi-Synthetic 10W-40 Engine Oil (4L) + Filter', price: 145.00 },
          { tier: 'Fully Synthetic 0W-20/5W-30', name: 'Fully Synthetic 0W-20/5W-30 Engine Oil (4L) + OEM Filter', price: 225.00 },
          { tier: 'Ester Racing / Liqui Moly', name: 'Liqui Moly / Motul Ester Fully Synthetic (4L) + OEM Filter', price: 330.00 }
        ]
      },
      {
        selected: true,
        selectedTier: 1,
        qty: 1,
        reminderEnabled: true,
        intervalKm: 40000,
        intervalMonths: 24,
        options: [
          { tier: 'Standard Nickel', name: 'NGK Standard Nickel Spark Plug Set (4 pcs)', price: 75.00 },
          { tier: 'Denso Iridium Power', name: 'Denso / NGK Iridium Spark Plug Set (4 pcs)', price: 180.00 },
          { tier: 'Laser Iridium Long-Life', name: 'NGK Laser Iridium 100k-km Spark Plug Set (4 pcs)', price: 280.00 }
        ]
      },
      {
        selected: false,
        selectedTier: 0,
        qty: 1,
        reminderEnabled: false,
        intervalKm: 10000,
        intervalMonths: 6,
        options: [
          { tier: 'Throttle Clean + Reset', name: 'Electronic Throttle Body Cleaning & OBD2 Idle Relearn', price: 75.00 },
          { tier: 'Injector Ultrasonic', name: 'Fuel Injector Ultrasonic Cleaning + Throttle Service', price: 165.00 }
        ]
      }
    ]
  },
  {
    keywords: ['gear', 'transmission', 'cvt', 'atf', 'shift', 'shifting', 'slip', 'slipping', 'clutch', 'gearbox'],
    diagnosis: 'Transmission Fluid Degradation / Clutch Pack Wear',
    confidence: '91%',
    parts: [
      {
        selected: true,
        selectedTier: 1,
        qty: 1,
        reminderEnabled: true,
        intervalKm: 40000,
        intervalMonths: 24,
        options: [
          { tier: 'Standard ATF Drain & Fill', name: 'Multi-Vehicle ATF Drain & Fill (4L)', price: 140.00 },
          { tier: 'OEM ATF / CVT Fluid', name: 'Genuine OEM ATF / CVT Fluid (4L) + Drain Washer', price: 235.00 },
          { tier: 'Full Machine Flush + Filter', name: 'ATF/CVT Dialysis Flush (8L) + Internal Gearbox Filter', price: 440.00 }
        ]
      }
    ]
  },
  {
    keywords: ['hum', 'humming', 'bearing', 'hub', 'wheel', 'cv', 'driveshaft', 'turn', 'turning'],
    diagnosis: 'Wheel Hub Bearing Fatigue / CV Axle Joint Wear',
    confidence: '89%',
    parts: [
      {
        selected: true,
        selectedTier: 1,
        qty: 1,
        reminderEnabled: false,
        intervalKm: 10000,
        intervalMonths: 6,
        options: [
          { tier: 'Standard Replacement', name: 'Front Wheel Bearing Kit (1 Side)', price: 150.00 },
          { tier: 'NSK / Koyo Japan OEM', name: 'NSK / Koyo Japan Complete Hub Bearing Assembly', price: 265.00 },
          { tier: 'Hub + CV Driveshaft', name: 'OEM Hub Bearing + Complete CV Driveshaft Assembly', price: 540.00 }
        ]
      }
    ]
  }
];

function updateAiAdvisorInput(val) {
  uiState.aiAdvisorQuery = val;
  const dropdown = document.getElementById('ai-live-suggestions');
  if (!dropdown) return;

  const trimmed = val.trim().toLowerCase();
  if (!trimmed) {
    dropdown.innerHTML = '';
    dropdown.classList.add('hidden');
    return;
  }

  const matches = AI_QUICK_SUGGESTIONS.filter(s => s.toLowerCase().includes(trimmed));
  if (matches.length === 0) {
    dropdown.innerHTML = '';
    dropdown.classList.add('hidden');
    return;
  }

  dropdown.classList.remove('hidden');
  dropdown.innerHTML = matches.slice(0, 4).map(m => `
    <button type="button"
      onmousedown="event.preventDefault(); runAiServiceAdvisor('${m.replace(/'/g, "\\'")}')"
      class="w-full text-left px-3.5 py-2 text-xs text-slate-800 hover:bg-indigo-50 flex items-center justify-between gap-2 border-b border-slate-100 last:border-0">
      <span><i class="fa-solid fa-magnifying-glass text-indigo-500 mr-2"></i>${m}</span>
      <span class="text-[10px] font-bold text-indigo-600">Select ↵</span>
    </button>
  `).join('');
}

function runAiServiceAdvisor(customPrompt) {
  const inputEl = document.getElementById('ai-advisor-input');
  const query = (customPrompt !== undefined ? customPrompt : (inputEl ? inputEl.value : uiState.aiAdvisorQuery)).trim();
  if (!query) {
    showToast('Enter a customer complaint or symptom first.', 'warning');
    return;
  }
  uiState.aiAdvisorQuery = query;
  const lower = query.toLowerCase();

  const matchedClusters = AI_DIAGNOSTIC_KB.filter(entry =>
    entry.keywords.some(kw => lower.includes(kw))
  );

  const clustersToUse = matchedClusters.length > 0 ? matchedClusters : [
    {
      diagnosis: 'General Mechanical & OBD2 Multi-System Fault',
      confidence: '85%',
      parts: [
        {
          selected: true,
          selectedTier: 0,
          qty: 1,
          reminderEnabled: false,
          intervalKm: 10000,
          intervalMonths: 6,
          options: [
            { tier: 'Standard OBD2 Scan', name: 'Full OBD2 Computerized Fault Code & Live Data Scan', price: 65.00 },
            { tier: 'Deep Oscilloscope + Smoke', name: 'Advanced Live-Telemetry + EVAP/Intake Smoke Leak Test', price: 140.00 }
          ]
        },
        {
          selected: true,
          selectedTier: 0,
          qty: 1,
          reminderEnabled: false,
          intervalKm: 10000,
          intervalMonths: 6,
          options: [
            { tier: '32-Point Check', name: '32-Point Undercarriage & Road-Test Inspection', price: 50.00 },
            { tier: 'Pre-Purchase / Full Audit', name: '60-Point Comprehensive Mechanical & Compression Audit', price: 120.00 }
          ]
        }
      ]
    }
  ];

  const seenFirstNames = new Set();
  const suggestedParts = [];
  clustersToUse.forEach(cluster => {
    cluster.parts.forEach(p => {
      const key = p.options[0].name;
      if (!seenFirstNames.has(key)) {
        seenFirstNames.add(key);
        suggestedParts.push({
          selected: p.selected,
          selectedTier: p.selectedTier,
          qty: p.qty,
          reminderEnabled: p.reminderEnabled,
          intervalKm: p.intervalKm,
          intervalMonths: p.intervalMonths,
          options: p.options.map(o => ({ ...o }))
        });
      }
    });
  });

  uiState.aiAdvisorResults = {
    query,
    diagnoses: clustersToUse.map(c => ({ title: c.diagnosis, confidence: c.confidence })),
    parts: suggestedParts
  };

  render();
}

function toggleAiPartSelection(partIdx, isChecked) {
  if (!uiState.aiAdvisorResults || !uiState.aiAdvisorResults.parts[partIdx]) return;
  uiState.aiAdvisorResults.parts[partIdx].selected = isChecked;
  render();
}

function toggleAllAiParts(selectAll) {
  if (!uiState.aiAdvisorResults) return;
  uiState.aiAdvisorResults.parts.forEach(p => {
    p.selected = selectAll;
  });
  render();
}

function changeAiPartTier(partIdx, tierIdx) {
  if (!uiState.aiAdvisorResults || !uiState.aiAdvisorResults.parts[partIdx]) return;
  uiState.aiAdvisorResults.parts[partIdx].selectedTier = parseInt(tierIdx, 10) || 0;
  uiState.aiAdvisorResults.parts[partIdx].selected = true;
  render();
}

function changeAiPartQty(partIdx, qtyVal) {
  if (!uiState.aiAdvisorResults || !uiState.aiAdvisorResults.parts[partIdx]) return;
  uiState.aiAdvisorResults.parts[partIdx].qty = Math.max(1, parseInt(qtyVal, 10) || 1);
  render();
}

function applyAiPartsToInvoice(singleIndex = null) {
  if (!uiState.aiAdvisorResults || !uiState.aiAdvisorResults.parts.length) return;

  const rawList = singleIndex !== null
    ? [uiState.aiAdvisorResults.parts[singleIndex]]
    : uiState.aiAdvisorResults.parts.filter(p => p.selected);

  if (rawList.length === 0) {
    showToast('Please tick at least one suggested part checkbox first!', 'warning');
    return;
  }

  if (
    uiState.invoiceDraft.items.length === 1 &&
    uiState.invoiceDraft.items[0].name.trim() === '' &&
    uiState.invoiceDraft.items[0].price === ''
  ) {
    uiState.invoiceDraft.items = [];
  }

  rawList.forEach(part => {
    const chosenOption = part.options[part.selectedTier] || part.options[0];
    uiState.invoiceDraft.items.push({
      name: chosenOption.name,
      qty: part.qty || 1,
      price: chosenOption.price,
      reminderEnabled: part.reminderEnabled,
      intervalKm: part.intervalKm,
      intervalMonths: part.intervalMonths
    });
  });

  if (!uiState.invoiceDraft.plate && state.vehicles.length > 0) {
    uiState.invoiceDraft.plate = state.vehicles[0].plate;
    uiState.invoiceDraft.currentMileage = state.vehicles[0].mileage;
  }

  uiState.foremanTab = 'invoice';
  showToast(`Added ${rawList.length} checked part(s) with selected equipment pricing to Invoice!`, 'success');
  render();
}

function renderAiServiceAdvisorBox() {
  const res = uiState.aiAdvisorResults;
  const selectedParts = res ? res.parts.filter(p => p.selected) : [];
  const selectedTotal = selectedParts.reduce((sum, p) => {
    const opt = p.options[p.selectedTier] || p.options[0];
    return sum + (p.qty || 1) * opt.price;
  }, 0);

  return `
    <div class="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl border border-indigo-500/30 shadow-lg p-5 sm:p-6">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div class="flex items-center gap-2.5">
          <div class="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shadow">
            <i class="fa-solid fa-wand-magic-sparkles text-base"></i>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <h2 class="font-extrabold text-base tracking-tight">AI Service & Parts Advisor</h2>
              <span class="px-2 py-0.5 rounded-full bg-indigo-500/30 border border-indigo-400/40 text-indigo-200 text-[10px] font-bold uppercase tracking-wider">
                Smart Parts & Tier Pricing
              </span>
            </div>
            <p class="text-xs text-slate-300">Type a complaint, select equipment grade/pricing, check desired items & push to invoice</p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span class="text-slate-400 mr-1">Quick Presets:</span>
          <button type="button" onclick="runAiServiceAdvisor('grinding noise when braking + steering pull')"
            class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-amber-300 font-medium transition">
            "grinding noise when braking + steering pull"
          </button>
          <button type="button" onclick="runAiServiceAdvisor('engine overheating + coolant leak')"
            class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 font-medium transition hidden sm:inline-block">
            "overheating + coolant leak"
          </button>
          <button type="button" onclick="runAiServiceAdvisor('engine jerking + rough idle')"
            class="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 font-medium transition hidden xl:inline-block">
            "jerking + rough idle"
          </button>
        </div>
      </div>

      <div class="flex flex-col sm:flex-row gap-2.5 relative">
        <div class="relative flex-1">
          <i class="fa-solid fa-stethoscope absolute left-3.5 top-1/2 -translate-y-1/2 text-indigo-300 text-sm"></i>
          <input type="text" id="ai-advisor-input" autocomplete="off"
            value="${uiState.aiAdvisorQuery.replace(/"/g, '&quot;')}"
            oninput="updateAiAdvisorInput(this.value)"
            onblur="setTimeout(() => { const d = document.getElementById('ai-live-suggestions'); if(d) d.classList.add('hidden'); }, 150)"
            onkeydown="if(event.key === 'Enter'){ event.preventDefault(); runAiServiceAdvisor(); }"
            placeholder='Type complaint e.g. "grinding noise when braking + steering pull"...'
            class="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-400 text-sm focus:bg-white/15 focus:border-amber-400 outline-none transition" />
          <div id="ai-live-suggestions" class="hidden absolute left-0 right-0 mt-1.5 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-30"></div>
        </div>
        <button type="button" onclick="runAiServiceAdvisor()"
          class="px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-sm shadow-md transition flex items-center justify-center gap-2 whitespace-nowrap">
          <i class="fa-solid fa-bolt"></i> Analyze & Suggest Parts
        </button>
      </div>

      ${res ? `
        <div class="mt-4 pt-4 border-t border-white/15 space-y-3.5 animate-fade">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-bold uppercase tracking-wider text-indigo-300">Detected Faults:</span>
              ${res.diagnoses.map(d => `
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-500/25 border border-indigo-400/30 text-xs font-semibold text-white">
                  <i class="fa-solid fa-circle-exclamation text-amber-400"></i> ${d.title}
                  <span class="text-[10px] text-emerald-300 font-mono">(${d.confidence})</span>
                </span>
              `).join('')}
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <button type="button" onclick="toggleAllAiParts(true)"
                class="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] text-emerald-300 font-semibold transition">
                <i class="fa-solid fa-check-double mr-1"></i>Check All
              </button>
              <button type="button" onclick="toggleAllAiParts(false)"
                class="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] text-slate-300 font-semibold transition">
                Uncheck All
              </button>
              <button type="button" onclick="uiState.aiAdvisorResults = null; uiState.aiAdvisorQuery = ''; render();"
                class="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-rose-500/30 text-[11px] text-slate-300 font-semibold transition">
                Clear
              </button>
              <button type="button" onclick="applyAiPartsToInvoice()"
                class="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs shadow-lg transition flex items-center gap-1.5">
                <i class="fa-solid fa-file-circle-plus"></i>
                Add ${selectedParts.length} Checked Item(s) to Invoice (RM ${selectedTotal.toFixed(2)})
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            ${res.parts.map((part, idx) => {
              const activeOpt = part.options[part.selectedTier] || part.options[0];
              const lineSub = (part.qty || 1) * activeOpt.price;
              return `
                <div class="p-3.5 rounded-xl border transition flex flex-col justify-between gap-2.5 ${
                  part.selected
                    ? 'bg-indigo-900/45 border-amber-400/70 shadow-md'
                    : 'bg-white/5 border-white/10 opacity-70'
                }">
                  <div class="flex items-start gap-2.5">
                    <input type="checkbox" ${part.selected ? 'checked' : ''}
                      onchange="toggleAiPartSelection(${idx}, this.checked)"
                      class="mt-1 w-4 h-4 rounded accent-amber-400 cursor-pointer flex-shrink-0" />
                    <div class="min-w-0 flex-1">
                      <p class="text-xs font-bold text-white leading-snug">${activeOpt.name}</p>
                      <div class="flex flex-wrap items-center gap-2 mt-1">
                        <span class="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-indigo-200 font-semibold">
                          ${activeOpt.tier}
                        </span>
                        ${part.reminderEnabled ? `
                          <span class="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-semibold">
                            <i class="fa-solid fa-bell mr-0.5"></i> ${part.intervalKm.toLocaleString()} km
                          </span>
                        ` : ''}
                      </div>
                    </div>
                  </div>

                  <!-- Equipment Grade / Pricing Option Selector -->
                  <div class="space-y-2 pt-2 border-t border-white/10">
                    <div>
                      <label class="block text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">
                        Equipment Grade & Pricing Option:
                      </label>
                      <select onchange="changeAiPartTier(${idx}, this.value)"
                        class="w-full px-2.5 py-1.5 rounded-lg bg-slate-950/90 border border-white/20 text-white text-[11px] font-semibold focus:border-amber-400 outline-none">
                        ${part.options.map((opt, oIdx) => `
                          <option value="${oIdx}" ${part.selectedTier === oIdx ? 'selected' : ''}>
                            ${opt.tier} — RM ${opt.price.toFixed(2)}
                          </option>
                        `).join('')}
                      </select>
                    </div>

                    <div class="flex items-center justify-between gap-2">
                      <div class="flex items-center gap-1.5">
                        <span class="text-[11px] text-slate-400">Qty:</span>
                        <input type="number" min="1" max="20" value="${part.qty || 1}"
                          onchange="changeAiPartQty(${idx}, this.value)"
                          class="w-12 px-1.5 py-1 rounded bg-slate-950/90 border border-white/20 text-center text-xs font-bold text-white" />
                      </div>
                      <div class="flex items-center gap-2">
                        <span class="font-mono font-extrabold text-xs text-amber-300">RM ${lineSub.toFixed(2)}</span>
                        <button type="button" onclick="applyAiPartsToInvoice(${idx})"
                          class="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold transition"
                          title="Add only this option to invoice">
                          + Add
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

/*************************************************************************
 * 6. FOREMAN ACTIONS (Vehicles, Invoices + Reminders, Calendar, Cron)
 *************************************************************************/
function handleRegisterVehicle(e) {
  e.preventDefault();
  const f = e.target;
  const plate = f.plate.value.trim().toUpperCase();
  const make = f.make.value.trim();
  const model = f.model.value.trim();
  const year = f.year.value.trim();
  const mileage = parseInt(f.mileage.value, 10) || 0;
  const chassis = f.chassis.value.trim().toUpperCase();
  const engineCode = f.engineCode.value.trim();
  const ownerName = f.ownerName.value.trim();
  const ownerPhone = f.ownerPhone.value.trim();
  const ownerEmail = f.ownerEmail.value.trim().toLowerCase();
  const sparePartsNotes = f.sparePartsNotes.value.trim();

  if (!plate || !make || !model || !ownerPhone || !ownerEmail) {
    showToast('Please fill all required fields including Owner Phone & Email.', 'error');
    return;
  }

  if (state.vehicles.some(v => v.plate.replace(/\s+/g, '') === plate.replace(/\s+/g, ''))) {
    showToast(`Vehicle ${plate} is already registered in the system!`, 'warning');
    return;
  }

  const newVeh = {
    id: 'veh-' + Date.now(),
    plate,
    make,
    model,
    year: year || '2024',
    mileage,
    chassis,
    engineCode,
    ownerName: ownerName || 'Valued Customer',
    ownerPhone,
    ownerEmail,
    sparePartsNotes,
    createdAt: getRelativeDate(0)
  };

  state.vehicles.unshift(newVeh);
  saveState();
  f.reset();
  showToast(`Vehicle ${plate} (${make} ${model}) registered & linked to ${ownerEmail}!`, 'success');
  render();
}

function shareWhatsAppSpareParts(vehicleId) {
  const v = state.vehicles.find(item => item.id === vehicleId);
  if (!v) return;
  const text = encodeURIComponent(
    `*SPARE PARTS REQUEST — ${WORKSHOP_INFO.name}*\n` +
    `Plate: *${v.plate}*\n` +
    `Car: ${v.make} ${v.model} (${v.year})\n` +
    `Chassis/VIN: ${v.chassis || 'N/A'}\n` +
    `Engine: ${v.engineCode || 'N/A'}\n` +
    `Notes: ${v.sparePartsNotes || 'Standard OEM parts'}\n` +
    `Please quote availability & price.`
  );
  window.open(`https://wa.me/?text=${text}`, '_blank');
}

// Invoice Draft Management
function getNextInvoiceNumber() {
  const nextNum = state.invoices.length + 1;
  return `INV-2026-${String(nextNum).padStart(3, '0')}`;
}

function selectInvoiceVehicle(plate) {
  uiState.invoiceDraft.plate = plate;
  const v = state.vehicles.find(item => item.plate === plate);
  uiState.invoiceDraft.currentMileage = v ? v.mileage : '';
  render();
}

function addInvoiceRow() {
  uiState.invoiceDraft.items.push({
    name: '',
    qty: 1,
    price: '',
    reminderEnabled: false,
    intervalKm: 10000,
    intervalMonths: 6
  });
  render();
}

function removeInvoiceRow(index) {
  if (uiState.invoiceDraft.items.length <= 1) return;
  uiState.invoiceDraft.items.splice(index, 1);
  render();
}

function updateInvoiceItemField(index, field, value) {
  const item = uiState.invoiceDraft.items[index];
  if (!item) return;
  item[field] = value;
  if (field === 'reminderEnabled') {
    render();
  } else {
    updateInvoiceTotalsDOM();
  }
}

function updateInvoiceTotalsDOM() {
  let total = 0;
  uiState.invoiceDraft.items.forEach((item, idx) => {
    const sub = (parseFloat(item.qty) || 0) * (parseFloat(item.price) || 0);
    total += sub;
    const subEl = document.getElementById(`inv-row-sub-${idx}`);
    if (subEl) subEl.textContent = `RM ${sub.toFixed(2)}`;
  });
  const grandEl = document.getElementById('inv-grand-total');
  if (grandEl) grandEl.textContent = `RM ${total.toFixed(2)}`;
}

function handleGenerateInvoice(e) {
  e.preventDefault();
  const plate = uiState.invoiceDraft.plate;
  const veh = state.vehicles.find(v => v.plate === plate);
  if (!veh) {
    showToast('Please select a registered vehicle first.', 'error');
    return;
  }

  const currentMileage = parseInt(document.getElementById('inv-current-mileage').value, 10);
  if (isNaN(currentMileage) || currentMileage < veh.mileage) {
    showToast(`Current mileage must be at least previous recorded mileage (${veh.mileage.toLocaleString()} km).`, 'error');
    return;
  }

  const validItems = uiState.invoiceDraft.items.filter(it => it.name.trim() !== '' && parseFloat(it.price) >= 0);
  if (validItems.length === 0) {
    showToast('Please add at least one Part/Service item with a valid price.', 'error');
    return;
  }

  const invoiceId = getNextInvoiceNumber();
  const today = getRelativeDate(0);
  let grandTotal = 0;

  const formattedItems = validItems.map(it => {
    const qty = parseFloat(it.qty) || 1;
    const price = parseFloat(it.price) || 0;
    grandTotal += qty * price;
    return {
      name: it.name.trim(),
      qty,
      price,
      reminder: it.reminderEnabled
        ? {
            enabled: true,
            intervalKm: parseInt(it.intervalKm, 10) || 10000,
            intervalMonths: parseInt(it.intervalMonths, 10) || 6
          }
        : { enabled: false }
    };
  });

  const newInvoice = {
    id: invoiceId,
    date: today,
    plate: veh.plate,
    mileageAtService: currentMileage,
    ownerName: veh.ownerName,
    ownerEmail: veh.ownerEmail,
    items: formattedItems,
    total: grandTotal
  };

  // 1. Update vehicle mileage
  veh.mileage = currentMileage;

  // 2. Save invoice
  state.invoices.unshift(newInvoice);

  // 3. Create service reminders for flagged items
  const createdReminders = [];
  formattedItems.forEach(it => {
    if (it.reminder && it.reminder.enabled) {
      const dueMileage = currentMileage + it.reminder.intervalKm;
      const d = new Date(today);
      d.setMonth(d.getMonth() + it.reminder.intervalMonths);
      const dueDate = d.toISOString().split('T')[0];

      const rem = {
        id: 'rem-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5),
        invoiceId,
        plate: veh.plate,
        ownerEmail: veh.ownerEmail,
        itemName: it.name,
        serviceDate: today,
        serviceMileage: currentMileage,
        intervalKm: it.reminder.intervalKm,
        intervalMonths: it.reminder.intervalMonths,
        dueMileage,
        dueDate,
        status: 'Upcoming',
        notified: false
      };
      state.reminders.unshift(rem);
      createdReminders.push(rem);
    }
  });

  // 4. Push in-app notification to Customer
  pushNotification({
    targetRole: 'customer',
    targetEmail: veh.ownerEmail,
    title: `New Invoice ${invoiceId} (${veh.plate})`,
    message: `Total RM ${grandTotal.toFixed(2)}. PDF invoice & ${createdReminders.length} service reminder(s) sent to ${veh.ownerEmail}.`,
    type: 'invoice'
  });

  saveState();

  // 5. Generate & download PDF invoice
  generateInvoicePDF(invoiceId);

  // 6. Send real email + show Email Dispatch Confirmation Modal
  let reminderSummaryText = '';
  if (createdReminders.length > 0) {
    reminderSummaryText = '\nScheduled Next-Service Reminders (Whichever comes first):\n' +
      createdReminders.map(r => `• ${r.itemName}: at ${r.dueMileage.toLocaleString()} km OR on ${r.dueDate}`).join('\n');
  }

  const itemizedLines = formattedItems
    .map((it, i) => `${i + 1}. ${it.name} (Qty: ${it.qty} x RM ${it.price.toFixed(2)}) = RM ${(it.qty * it.price).toFixed(2)}`)
    .join('\n');
  const fullInvoiceEmailBody =
    `Thank you for servicing your ${veh.make} ${veh.model} (${veh.year}) at ${WORKSHOP_INFO.name}.\n\n` +
    `INVOICE SUMMARY\n` +
    `----------------------------------------\n` +
    `Invoice No.: ${invoiceId}\n` +
    `Date: ${today}\n` +
    `Plate No.: ${veh.plate}\n` +
    `Service Mileage: ${currentMileage.toLocaleString()} km\n\n` +
    `ITEMS & SERVICES\n` +
    `${itemizedLines}\n` +
    `----------------------------------------\n` +
    `GRAND TOTAL: RM ${grandTotal.toFixed(2)}` +
    `${reminderSummaryText.replace(/\u2022/g, '-').replace(/\u2014/g, '-')}\n\n` +
    `Your official PDF receipt (${invoiceId}_${veh.plate.replace(/\s+/g, '_')}.pdf) is ready in your AutoPulse Customer Portal.`;

  sendRealEmail(
    veh.ownerEmail,
    veh.ownerName,
    `[${WORKSHOP_INFO.name}] Service Invoice ${invoiceId} for ${veh.plate}`,
    fullInvoiceEmailBody
  );

  openEmailModal(
    veh.ownerEmail,
    `[${WORKSHOP_INFO.name}] Service Invoice ${invoiceId} for ${veh.plate}`,
    `Dear ${veh.ownerName},\n\nThank you for servicing your ${veh.make} ${veh.model} (${veh.plate}) at ${WORKSHOP_INFO.name}.\n\n` +
    `• Invoice No.: ${invoiceId}\n` +
    `• Recorded Mileage: ${currentMileage.toLocaleString()} km\n` +
    `• Total Amount: RM ${grandTotal.toFixed(2)}\n` +
    `• Attachment: ${invoiceId}_${veh.plate.replace(/\s+/g, '_')}.pdf` +
    `${reminderSummaryText}\n\nYou can view your full service history and book your next appointment anytime in the AutoPulse Customer Portal.`
  );

  // Reset invoice draft
  uiState.invoiceDraft = {
    plate: '',
    currentMileage: '',
    items: [{ name: '', qty: 1, price: '', reminderEnabled: false, intervalKm: 10000, intervalMonths: 6 }]
  };
  render();
}

// Calendar & Slots Management
function handleAddSlot(e) {
  e.preventDefault();
  const date = document.getElementById('slot-date-input').value;
  const time = document.getElementById('slot-time-input').value;
  if (!date || !time) {
    showToast('Please select both date and time.', 'error');
    return;
  }
  const exists = state.slots.some(s => s.date === date && s.time === time);
  if (exists) {
    showToast(`Slot on ${date} at ${time} already exists!`, 'warning');
    return;
  }
  state.slots.push({
    id: 'slot-' + Date.now(),
    date,
    time,
    status: 'Available',
    bookedPlate: '',
    ownerEmail: '',
    ownerPhone: '',
    serviceNote: ''
  });
  state.slots.sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  saveState();
  showToast(`Added open workshop slot: ${date} at ${time}`, 'success');
  render();
}

function deleteSlot(slotId) {
  state.slots = state.slots.filter(s => s.id !== slotId);
  saveState();
  showToast('Slot removed from schedule.', 'info');
  render();
}

function cycleBookingStatus(slotId) {
  const slot = state.slots.find(s => s.id === slotId);
  if (!slot || slot.status === 'Available') return;
  const order = ['Booked', 'In Progress', 'Ready for Pickup'];
  const nextIdx = (order.indexOf(slot.status) + 1) % order.length;
  slot.status = order[nextIdx];

  if (slot.ownerEmail) {
    pushNotification({
      targetRole: 'customer',
      targetEmail: slot.ownerEmail,
      title: `Service Status Update: ${slot.bookedPlate}`,
      message: `Your vehicle (${slot.bookedPlate}) status is now "${slot.status}" at ${WORKSHOP_INFO.name}.`,
      type: 'booking'
    });
  }
  saveState();
  showToast(`Updated ${slot.bookedPlate} status to "${slot.status}"`, 'success');
  render();
}

// Automated Reminder Cron Check Simulator
function runReminderCheckNow() {
  let triggeredCount = 0;
  const todayStr = getRelativeDate(0);

  state.reminders.forEach(rem => {
    const veh = state.vehicles.find(v => v.plate === rem.plate);
    const currentKm = veh ? veh.mileage : rem.serviceMileage;
    const kmRemaining = rem.dueMileage - currentKm;
    const isDueByKm = kmRemaining <= 1000;
    const isDueByDate = rem.dueDate <= getRelativeDate(14);

    if (isDueByKm || isDueByDate) {
      rem.status = kmRemaining <= 0 || rem.dueDate <= todayStr ? 'Overdue' : 'Due Soon';
      triggeredCount++;

      const reason = isDueByKm
        ? `only ${Math.max(0, kmRemaining).toLocaleString()} km remaining before ${rem.dueMileage.toLocaleString()} km`
        : `due date ${rem.dueDate} is approaching`;

      pushNotification({
        targetRole: 'customer',
        targetEmail: rem.ownerEmail,
        title: `Service Reminder: ${rem.plate} (${rem.itemName})`,
        message: `Triggered (${reason} — whichever comes first). Automated email sent to ${rem.ownerEmail}.`,
        type: 'reminder'
      });
    }
  });

  saveState();

  if (triggeredCount > 0) {
    const sampleRem = state.reminders.find(r => r.status !== 'Upcoming') || state.reminders[0];
    const reminderEmailBody =
      `This is an automated service reminder from ${WORKSHOP_INFO.name} for your vehicle ${sampleRem.plate}.\n\n` +
      `Service Item: ${sampleRem.itemName}\n` +
      `Due Mileage: ${Number(sampleRem.dueMileage).toLocaleString()} km\n` +
      `Due Date: ${sampleRem.dueDate}\n` +
      `Policy: Whichever comes first\n\n` +
      `Log in to your AutoPulse Customer Portal to book an available workshop slot in 1 click!`;

    sendRealEmail(
      sampleRem.ownerEmail,
      sampleRem.ownerEmail,
      `[Service Reminder] ${sampleRem.plate} - ${sampleRem.itemName} Due Soon`,
      reminderEmailBody
    );

    openEmailModal(
      sampleRem.ownerEmail,
      `[Service Reminder] ${sampleRem.plate} — ${sampleRem.itemName} Due Soon`,
      `Hello,\n\nThis is an automated service reminder from ${WORKSHOP_INFO.name} for your vehicle ${sampleRem.plate}.\n\n` +
      `• Service Item: ${sampleRem.itemName}\n` +
      `• Due Mileage: ${sampleRem.dueMileage.toLocaleString()} km\n` +
      `• Due Date: ${sampleRem.dueDate}\n` +
      `• Policy: Whichever comes first\n\n` +
      `Log in to your AutoPulse Customer Portal to book an available workshop slot in 1 click!`
    );
    showToast(`Reminder Engine checked all vehicles: ${triggeredCount} alert(s) dispatched via Email & In-App!`, 'success');
  } else {
    showToast('All vehicle service reminders are up to date!', 'info');
  }
  render();
}

/*************************************************************************
 * 7. CUSTOMER ACTIONS (Slot Booking)
 *************************************************************************/
function handleCustomerBookSlot(e) {
  e.preventDefault();
  const user = state.currentUser;
  if (!user) return;

  const plate = document.getElementById('cust-book-plate').value;
  const slotId = document.getElementById('cust-book-slot').value;
  const note = document.getElementById('cust-book-note').value.trim();

  if (!plate || !slotId) {
    showToast('Please select your vehicle and an available date/time slot.', 'error');
    return;
  }

  const slot = state.slots.find(s => s.id === slotId && s.status === 'Available');
  if (!slot) {
    showToast('Selected slot is no longer available. Please choose another.', 'error');
    return;
  }

  const veh = state.vehicles.find(v => v.plate === plate);

  slot.status = 'Booked';
  slot.bookedPlate = plate;
  slot.ownerEmail = user.email;
  slot.ownerPhone = veh ? veh.ownerPhone : '';
  slot.serviceNote = note || 'General Maintenance / Inspection';

  // Notify Foreman in-app!
  pushNotification({
    targetRole: 'foreman',
    targetEmail: 'foreman@apexauto.my',
    title: `New Slot Booked: ${plate}`,
    message: `${user.name} booked ${slot.date} at ${slot.time}. Note: "${slot.serviceNote}"`,
    type: 'booking'
  });

  // Confirm to Customer in-app
  pushNotification({
    targetRole: 'customer',
    targetEmail: user.email,
    title: `Booking Confirmed: ${plate}`,
    message: `Your slot on ${slot.date} at ${slot.time} at ${WORKSHOP_INFO.name} is confirmed.`,
    type: 'booking'
  });

  saveState();
  showToast(`Slot booked for ${plate} on ${slot.date} at ${slot.time}! Foreman notified.`, 'success');
  render();
}

/*************************************************************************
 * 8. NOTIFICATION BELL COMPONENT & HANDLERS
 *************************************************************************/
function toggleNotifDropdown() {
  uiState.showNotifDropdown = !uiState.showNotifDropdown;
  render();
}

function markAllNotificationsRead() {
  const user = state.currentUser;
  if (!user) return;
  state.notifications.forEach(n => {
    if (user.role === 'foreman' && n.targetRole === 'foreman') n.read = true;
    if (user.role === 'customer' && n.targetRole === 'customer' && n.targetEmail === user.email.toLowerCase()) n.read = true;
  });
  saveState();
  render();
}

function getUserNotifications(user) {
  if (!user) return [];
  if (user.role === 'foreman') {
    return state.notifications.filter(n => n.targetRole === 'foreman');
  }
  return state.notifications.filter(n => n.targetRole === 'customer' && n.targetEmail === user.email.toLowerCase());
}

function renderNavbar(user) {
  const notifs = getUserNotifications(user);
  const unreadCount = notifs.filter(n => !n.read).length;

  return `
    <header class="bg-white border-b border-slate-200 sticky top-[37px] z-40 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <!-- Brand -->
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-900 to-blue-700 text-white flex items-center justify-center shadow-md">
            <i class="fa-solid fa-car-burst text-lg text-amber-400"></i>
          </div>
          <div>
            <div class="flex items-center gap-2">
              <span class="font-extrabold text-slate-900 tracking-tight text-base sm:text-lg">AutoPulse</span>
              <span class="text-[11px] font-bold uppercase px-2 py-0.5 rounded-md ${user.role === 'foreman' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'}">
                ${user.role === 'foreman' ? 'Foreman Admin' : 'Customer Portal'}
              </span>
            </div>
            <p class="text-xs text-slate-500 hidden sm:block">${WORKSHOP_INFO.name}</p>
          </div>
        </div>

        <!-- Right Controls: Notifications + User Profile + Logout -->
        <div class="flex items-center gap-2 sm:gap-4 relative">
          <!-- Notification Bell -->
          <div class="relative">
            <button onclick="toggleNotifDropdown()" class="relative p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition" aria-label="Notifications">
              <i class="fa-solid fa-bell text-base"></i>
              ${unreadCount > 0 ? `
                <span class="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-600 text-white text-[11px] font-bold flex items-center justify-center shadow">
                  ${unreadCount}
                </span>
              ` : ''}
            </button>

            ${uiState.showNotifDropdown ? `
              <div class="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50 animate-fade">
                <div class="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                  <span class="font-bold text-sm text-slate-900">Notifications (${unreadCount} unread)</span>
                  ${unreadCount > 0 ? `
                    <button onclick="markAllNotificationsRead()" class="text-xs font-semibold text-blue-600 hover:text-blue-700">
                      Mark all read
                    </button>
                  ` : ''}
                </div>
                <div class="max-h-80 overflow-y-auto divide-y divide-slate-100">
                  ${notifs.length === 0 ? `
                    <div class="p-6 text-center text-sm text-slate-500">No notifications yet.</div>
                  ` : notifs.map(n => `
                    <div class="p-3.5 ${n.read ? 'bg-white' : 'bg-blue-50/50'} hover:bg-slate-50 transition">
                      <div class="flex items-start gap-2.5">
                        <div class="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${
                          n.type === 'booking' ? 'bg-amber-100 text-amber-700' :
                          n.type === 'reminder' ? 'bg-rose-100 text-rose-700' : 'bg-blue-100 text-blue-700'
                        }">
                          <i class="fa-solid ${
                            n.type === 'booking' ? 'fa-calendar-check' :
                            n.type === 'reminder' ? 'fa-clock-rotate-left' : 'fa-file-invoice-dollar'
                          } text-xs"></i>
                        </div>
                        <div class="flex-1 min-w-0">
                          <p class="text-xs font-bold text-slate-900">${n.title}</p>
                          <p class="text-xs text-slate-600 mt-0.5 leading-relaxed">${n.message}</p>
                          <span class="text-[10px] text-slate-400 mt-1 block">${n.time}</span>
                        </div>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}
          </div>

          <!-- User Pill -->
          <div class="hidden md:flex items-center gap-2.5 pl-2 border-l border-slate-200">
            <div class="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold">
              ${user.name.charAt(0).toUpperCase()}
            </div>
            <div class="text-left">
              <p class="text-xs font-bold text-slate-900 leading-tight">${user.name}</p>
              <p class="text-[11px] text-slate-500 font-mono">${user.email}</p>
            </div>
          </div>

          <button onclick="logout()" class="px-3 py-2 rounded-xl border border-slate-200 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-slate-600 text-xs font-semibold transition flex items-center gap-1.5">
            <i class="fa-solid fa-right-from-bracket"></i>
            <span class="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  `;
}

/*************************************************************************
 * 9. LOGIN / SIGN UP VIEW
 *************************************************************************/
function renderAuthView() {
  const isSignup = uiState.authMode === 'signup';
  const role = uiState.authRole;

  return `
    <div class="flex-1 flex items-center justify-center p-4 sm:p-8 bg-gradient-to-br from-slate-100 via-blue-50/40 to-slate-200">
      <div class="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 bg-white rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden">
        
        <!-- Left Hero Branding Panel -->
        <div class="lg:col-span-6 bg-slate-900 text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <div class="relative z-10">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-amber-400 text-xs font-bold mb-6">
              <i class="fa-solid fa-shield-halved"></i> SMART WORKSHOP ECOSYSTEM
            </div>
            <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              AutoPulse <span class="text-amber-400">Workshop Pro</span>
            </h1>
            <p class="text-slate-300 mt-3 text-sm sm:text-base leading-relaxed">
              End-to-end digital garage management: AI symptom-to-parts advisor with tiered equipment pricing, instant spare-parts PDF spec sheets, smart billing, and seamless customer booking.
            </p>

            <div class="mt-8 space-y-4">
              <div class="flex items-start gap-3">
                <div class="w-8 h-8 rounded-xl bg-indigo-600/40 border border-indigo-400/40 text-amber-300 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i class="fa-solid fa-wand-magic-sparkles text-sm"></i>
                </div>
                <div>
                  <h3 class="font-bold text-sm text-white">AI Service & Parts Advisor</h3>
                  <p class="text-xs text-slate-400">Diagnose complaints, compare OEM vs Heavy-Duty equipment pricing, and check items into invoices.</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="w-8 h-8 rounded-xl bg-blue-600/30 border border-blue-500/40 text-blue-300 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i class="fa-solid fa-file-pdf text-sm"></i>
                </div>
                <div>
                  <h3 class="font-bold text-sm text-white">1-Click Spare Parts Spec PDF</h3>
                  <p class="text-xs text-slate-400">Export chassis, engine code & parts notes directly for spare parts suppliers.</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i class="fa-solid fa-bell text-sm"></i>
                </div>
                <div>
                  <h3 class="font-bold text-sm text-white">Per-Item "Whichever Comes First" Reminders</h3>
                  <p class="text-xs text-slate-400">Attach km + month reminders per invoice item—auto-emailed & pushed in-app.</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i class="fa-solid fa-car-side text-sm"></i>
                </div>
                <div>
                  <h3 class="font-bold text-sm text-white">Multi-Car Customer Portal</h3>
                  <p class="text-xs text-slate-400">Customers sign up with their registered email to automatically link all their vehicles.</p>
                </div>
              </div>
            </div>
          </div>

          <div class="relative z-10 mt-10 pt-6 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>${WORKSHOP_INFO.name}</span>
            <span>Cyberjaya, MY</span>
          </div>
        </div>

        <!-- Right Login / Sign Up Form Panel -->
        <div class="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center">
          <div class="mb-6">
            <label class="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Select Portal Role</label>
            <div class="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-2xl">
              <button type="button" onclick="uiState.authRole='foreman'; render();"
                class="py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 ${
                  role === 'foreman' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }">
                <i class="fa-solid fa-wrench text-blue-600"></i> Foreman / Admin
              </button>
              <button type="button" onclick="uiState.authRole='customer'; render();"
                class="py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 ${
                  role === 'customer' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }">
                <i class="fa-solid fa-user text-emerald-600"></i> Car Owner / Customer
              </button>
            </div>
          </div>

          <div class="mb-6">
            <h2 class="text-2xl font-extrabold text-slate-900">
              ${isSignup ? 'Create Your Account' : 'Welcome Back'}
            </h2>
            <p class="text-sm text-slate-500 mt-1">
              ${role === 'customer'
                ? 'Use the exact email registered at the workshop to auto-link your car(s).'
                : 'Access workshop operations, AI advisor, invoicing, spare-parts PDFs & schedule.'}
            </p>
          </div>

          <form onsubmit="handleAuthSubmit(event)" class="space-y-4">
            ${isSignup ? `
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1.5">Full Name</label>
                <input type="text" name="fullName" required placeholder="e.g., Ahmad Ali bin Razak"
                  class="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm" />
              </div>
            ` : ''}

            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1.5">
                Email Address ${role === 'customer' ? '<span class="text-emerald-600 font-semibold">(Auto-links registered cars)</span>' : ''}
              </label>
              <input type="email" name="email" required
                value="${role === 'foreman' ? 'foreman@apexauto.my' : 'ali@example.com'}"
                placeholder="you@example.com"
                class="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm" />
            </div>

            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1.5">Password</label>
              <input type="password" name="password" required value="123" placeholder="••••••••"
                class="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm" />
            </div>

            <button type="submit"
              class="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-lg transition flex items-center justify-center gap-2">
              <span>${isSignup ? 'Sign Up & Enter Portal' : 'Log In to Portal'}</span>
              <i class="fa-solid fa-arrow-right"></i>
            </button>
          </form>

          <div class="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
            <span>${isSignup ? 'Already have an account?' : 'First time visiting the portal?'}</span>
            <button type="button" onclick="uiState.authMode = '${isSignup ? 'login' : 'signup'}'; render();"
              class="font-bold text-blue-600 hover:text-blue-700 underline">
              ${isSignup ? 'Log In instead' : 'Sign Up with Registered Email'}
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

/*************************************************************************
 * 10. FOREMAN DASHBOARD (ADMIN PORTAL)
 *************************************************************************/
function renderForemanDashboard(user) {
  const totalRevenue = state.invoices.reduce((sum, inv) => sum + Number(inv.total), 0);
  const totalVehicles = state.vehicles.length;
  const bookedSlotsCount = state.slots.filter(s => s.status !== 'Available').length;
  const activeRemindersCount = state.reminders.length;

  return `
    ${renderNavbar(user)}

    <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <!-- KPI Summary Bar -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Total Revenue</span>
            <span class="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <i class="fa-solid fa-sack-dollar"></i>
            </span>
          </div>
          <p class="text-2xl font-extrabold text-slate-900 mt-2">RM ${totalRevenue.toLocaleString('en-MY', { minimumFractionDigits: 2 })}</p>
          <p class="text-xs text-emerald-600 font-medium mt-1">${state.invoices.length} Invoices issued</p>
        </div>

        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Registered Cars</span>
            <span class="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <i class="fa-solid fa-car"></i>
            </span>
          </div>
          <p class="text-2xl font-extrabold text-slate-900 mt-2">${totalVehicles}</p>
          <p class="text-xs text-slate-500 mt-1">Spare-parts PDF ready</p>
        </div>

        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <div class="flex items-center justify-between">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Booked Slots</span>
            <span class="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <i class="fa-solid fa-calendar-check"></i>
            </span>
          </div>
          <p class="text-2xl font-extrabold text-slate-900 mt-2">${bookedSlotsCount} <span class="text-sm font-medium text-slate-400">/ ${state.slots.length}</span></p>
          <p class="text-xs text-amber-600 font-medium mt-1">Active bay schedule</p>
        </div>

        <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Service Reminders</span>
              <span class="w-8 h-8 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <i class="fa-solid fa-bell"></i>
              </span>
            </div>
            <p class="text-2xl font-extrabold text-slate-900 mt-2">${activeRemindersCount}</p>
          </div>
          <button onclick="runReminderCheckNow()" class="mt-2 w-full py-1.5 px-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold transition flex items-center justify-center gap-1.5">
            <i class="fa-solid fa-rotate"></i> Run Reminder Check Now
          </button>
        </div>
      </div>

      <!-- AI Service & Parts Advisor -->
      ${renderAiServiceAdvisorBox()}

      <!-- Foreman Navigation Tabs -->
      <div class="bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-2 md:grid-cols-4 gap-1.5">
        <button onclick="uiState.foremanTab='vehicles'; render();"
          class="py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 ${
            uiState.foremanTab === 'vehicles' ? 'bg-slate-900 text-white shadow' : 'text-slate-600 hover:bg-slate-100'
          }">
          <i class="fa-solid fa-car-side"></i> Register Vehicle & Parts PDF
        </button>
        <button onclick="uiState.foremanTab='invoice'; render();"
          class="py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 ${
            uiState.foremanTab === 'invoice' ? 'bg-slate-900 text-white shadow' : 'text-slate-600 hover:bg-slate-100'
          }">
          <i class="fa-solid fa-file-invoice-dollar"></i> Generate Invoice & Reminders
        </button>
        <button onclick="uiState.foremanTab='calendar'; render();"
          class="py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 ${
            uiState.foremanTab === 'calendar' ? 'bg-slate-900 text-white shadow' : 'text-slate-600 hover:bg-slate-100'
          }">
          <i class="fa-solid fa-calendar-days"></i> Availability Calendar
        </button>
        <button onclick="uiState.foremanTab='history'; render();"
          class="py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 ${
            uiState.foremanTab === 'history' ? 'bg-slate-900 text-white shadow' : 'text-slate-600 hover:bg-slate-100'
          }">
          <i class="fa-solid fa-magnifying-glass"></i> Search Vehicle History
        </button>
      </div>

      <!-- Active Foreman Tab Content -->
      <div class="animate-fade">
        ${uiState.foremanTab === 'vehicles' ? renderForemanVehiclesTab() : ''}
        ${uiState.foremanTab === 'invoice' ? renderForemanInvoiceTab() : ''}
        ${uiState.foremanTab === 'calendar' ? renderForemanCalendarTab() : ''}
        ${uiState.foremanTab === 'history' ? renderForemanHistoryTab() : ''}
      </div>
    </main>
  `;
}

// TAB 1: Register Vehicle & Spare-Parts PDF Export
function renderForemanVehiclesTab() {
  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div class="flex items-center gap-2.5 mb-5">
          <div class="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
            <i class="fa-solid fa-plus"></i>
          </div>
          <div>
            <h2 class="font-extrabold text-slate-900 text-base">Register New Vehicle</h2>
            <p class="text-xs text-slate-500">Creates car profile & generates spare-parts PDF sheet</p>
          </div>
        </div>

        <form onsubmit="handleRegisterVehicle(event)" class="space-y-3.5">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Car Plate Number *</label>
              <input type="text" name="plate" required placeholder="e.g. VKA 4821"
                class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-mono uppercase focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Current Mileage (km) *</label>
              <input type="number" name="mileage" required min="0" placeholder="e.g. 52000"
                class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>

          <div class="grid grid-cols-3 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Make *</label>
              <input type="text" name="make" required placeholder="Toyota"
                class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Model *</label>
              <input type="text" name="model" required placeholder="Vios 1.5G"
                class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Year</label>
              <input type="text" name="year" placeholder="2022"
                class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Chassis / VIN No.</label>
              <input type="text" name="chassis" placeholder="MR053BK..."
                class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-mono uppercase focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">Engine Code</label>
              <input type="text" name="engineCode" placeholder="2NR-FE 1.5L"
                class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>

          <div class="pt-2 border-t border-slate-100">
            <p class="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Owner Details (Mandatory)</p>
            <div class="space-y-3">
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">Owner Full Name *</label>
                <input type="text" name="ownerName" required placeholder="e.g. Nurul Izzah"
                  class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label class="block text-xs font-bold text-slate-700 mb-1">Owner Phone Number *</label>
                  <input type="tel" name="ownerPhone" required placeholder="+60 12-345 6789"
                    class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-700 mb-1">Owner Email (Links Portal) *</label>
                  <input type="email" name="ownerEmail" required placeholder="owner@example.com"
                    class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
              </div>
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">Spare Parts Spec / Notes (For Parts Shop PDF)</label>
            <textarea name="sparePartsNotes" rows="2" placeholder="e.g. Oil filter code, brake pad spec, belt size..."
              class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
          </div>

          <button type="submit"
            class="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2">
            <i class="fa-solid fa-car-on"></i> Save Vehicle Profile
          </button>
        </form>
      </div>

      <div class="lg:col-span-7 space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h2 class="font-extrabold text-slate-900 text-lg">Registered Workshop Vehicles</h2>
            <p class="text-xs text-slate-500">Export any car's technical spec sheet to PDF to send directly to spare parts shops</p>
          </div>
          <span class="px-3 py-1 rounded-full bg-slate-200 text-slate-800 text-xs font-bold">${state.vehicles.length} Cars</span>
        </div>

        <div class="space-y-3">
          ${state.vehicles.map(v => `
            <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:border-blue-300 transition">
              <div class="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div class="flex items-center gap-2.5">
                    <span class="plate-badge px-3 py-1 rounded-lg bg-slate-900 text-amber-400 font-bold text-sm shadow-sm">
                      ${v.plate}
                    </span>
                    <h3 class="font-extrabold text-slate-900 text-base">${v.make} ${v.model} (${v.year})</h3>
                  </div>
                  <div class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                    <span><i class="fa-solid fa-gauge-high text-slate-400 mr-1"></i> <strong>${Number(v.mileage).toLocaleString()} km</strong></span>
                    <span><i class="fa-solid fa-barcode text-slate-400 mr-1"></i> VIN: <span class="font-mono">${v.chassis || 'N/A'}</span></span>
                    <span><i class="fa-solid fa-gears text-slate-400 mr-1"></i> Engine: ${v.engineCode || 'Standard'}</span>
                  </div>
                </div>

                <div class="flex flex-wrap items-center gap-2">
                  <button onclick="generateSparePartsPDF('${v.id}')"
                    class="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-sm transition flex items-center gap-1.5">
                    <i class="fa-solid fa-file-pdf"></i> Spare Parts PDF
                  </button>
                  <button onclick="shareWhatsAppSpareParts('${v.id}')"
                    class="px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-bold text-xs transition flex items-center gap-1.5"
                    title="Send specs to Spare Parts Shop via WhatsApp">
                    <i class="fa-brands fa-whatsapp text-sm"></i> WhatsApp
                  </button>
                </div>
              </div>

              <div class="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div class="text-slate-600">
                  <span class="font-semibold text-slate-800">${v.ownerName}</span> •
                  <span class="font-mono">${v.ownerPhone}</span> •
                  <span class="text-blue-600 font-medium">${v.ownerEmail}</span>
                </div>
                <button onclick="uiState.invoiceDraft.plate='${v.plate}'; uiState.invoiceDraft.currentMileage=${v.mileage}; uiState.foremanTab='invoice'; render();"
                  class="text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1">
                  Create Invoice <i class="fa-solid fa-arrow-right"></i>
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

// TAB 2: Generate Invoice & Per-Item Service Reminders
function renderForemanInvoiceTab() {
  const draft = uiState.invoiceDraft;
  const selectedVeh = state.vehicles.find(v => v.plate === draft.plate);
  const nextInvNo = getNextInvoiceNumber();
  const todayStr = getRelativeDate(0);

  let initialGrandTotal = 0;
  draft.items.forEach(it => {
    initialGrandTotal += (parseFloat(it.qty) || 0) * (parseFloat(it.price) || 0);
  });

  return `
    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 max-w-5xl mx-auto">
      <div class="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-bold mb-2">
            <i class="fa-solid fa-wand-magic-sparkles"></i> Auto-Filled Official Invoice
          </span>
          <h2 class="text-2xl font-extrabold text-slate-900">${WORKSHOP_INFO.name}</h2>
          <p class="text-xs text-slate-500 mt-0.5">${WORKSHOP_INFO.address}</p>
        </div>
        <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-right min-w-[200px]">
          <p class="text-xs text-slate-500 font-semibold">Invoice Number</p>
          <p class="text-lg font-extrabold font-mono text-blue-700">${nextInvNo}</p>
          <p class="text-xs text-slate-600 mt-1">Date: <strong>${todayStr}</strong></p>
        </div>
      </div>

      <form onsubmit="handleGenerateInvoice(event)" class="mt-6 space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1.5">Select Car Plate Number *</label>
            <select required onchange="selectInvoiceVehicle(this.value)"
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none">
              <option value="">-- Choose Registered Car --</option>
              ${state.vehicles.map(v => `
                <option value="${v.plate}" ${draft.plate === v.plate ? 'selected' : ''}>
                  ${v.plate} — ${v.make} ${v.model}
                </option>
              `).join('')}
            </select>
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1.5">
              Current Mileage (km) *
              ${selectedVeh ? `<span class="text-slate-400 font-normal">(Prev: ${selectedVeh.mileage.toLocaleString()} km)</span>` : ''}
            </label>
            <input type="number" id="inv-current-mileage" required
              value="${draft.currentMileage}"
              min="${selectedVeh ? selectedVeh.mileage : 0}"
              placeholder="Enter latest odometer reading"
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-bold focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>

          <div class="flex flex-col justify-center">
            <span class="text-xs font-bold text-slate-500">Customer Auto-Push Target</span>
            ${selectedVeh ? `
              <p class="text-sm font-bold text-slate-900 mt-0.5">${selectedVeh.ownerName}</p>
              <p class="text-xs text-blue-600 font-mono truncate"><i class="fa-solid fa-envelope mr-1"></i>${selectedVeh.ownerEmail}</p>
            ` : `
              <p class="text-xs text-slate-400 italic mt-1">Select a vehicle to load owner email</p>
            `}
          </div>
        </div>

        <div>
          <div class="flex items-center justify-between mb-3">
            <h3 class="font-extrabold text-slate-900 text-sm uppercase tracking-wider">Parts & Service Line Items</h3>
            <button type="button" onclick="addInvoiceRow()"
              class="px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs transition flex items-center gap-1.5 border border-blue-200">
              <i class="fa-solid fa-plus"></i> Add Item / Service
            </button>
          </div>

          <div class="space-y-3">
            ${draft.items.map((item, idx) => {
              const rowSub = (parseFloat(item.qty) || 0) * (parseFloat(item.price) || 0);
              return `
                <div class="p-4 rounded-2xl border ${item.reminderEnabled ? 'border-amber-300 bg-amber-50/30' : 'border-slate-200 bg-white'} shadow-sm space-y-3">
                  <div class="grid grid-cols-12 gap-3 items-center">
                    <div class="col-span-12 sm:col-span-5">
                      <label class="block text-[11px] font-bold text-slate-500 mb-1">Part / Service Name *</label>
                      <input type="text" required value="${item.name}"
                        oninput="updateInvoiceItemField(${idx}, 'name', this.value)"
                        placeholder="e.g., Fully Synthetic Engine Oil 0W-20"
                        class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>

                    <div class="col-span-4 sm:col-span-2">
                      <label class="block text-[11px] font-bold text-slate-500 mb-1">Qty *</label>
                      <input type="number" required min="1" value="${item.qty}"
                        oninput="updateInvoiceItemField(${idx}, 'qty', this.value)"
                        class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm text-center font-semibold focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>

                    <div class="col-span-5 sm:col-span-2">
                      <label class="block text-[11px] font-bold text-slate-500 mb-1">Unit Price (RM) *</label>
                      <input type="number" required min="0" step="0.01" value="${item.price}"
                        oninput="updateInvoiceItemField(${idx}, 'price', this.value)"
                        placeholder="0.00"
                        class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-semibold focus:ring-2 focus:ring-blue-500 outline-none" />
                    </div>

                    <div class="col-span-3 sm:col-span-3 flex items-end justify-between sm:justify-end gap-2 pt-4">
                      <span id="inv-row-sub-${idx}" class="text-sm font-extrabold text-slate-900">RM ${rowSub.toFixed(2)}</span>
                      ${draft.items.length > 1 ? `
                        <button type="button" onclick="removeInvoiceRow(${idx})" class="p-2 text-slate-400 hover:text-rose-600 transition" title="Remove row">
                          <i class="fa-solid fa-trash-can"></i>
                        </button>
                      ` : ''}
                    </div>
                  </div>

                  <div class="pt-2 border-t border-slate-100">
                    <label class="inline-flex items-center gap-2 cursor-pointer select-none">
                      <input type="checkbox" ${item.reminderEnabled ? 'checked' : ''}
                        onchange="updateInvoiceItemField(${idx}, 'reminderEnabled', this.checked)"
                        class="w-4 h-4 rounded text-amber-600 focus:ring-amber-500" />
                      <span class="text-xs font-bold ${item.reminderEnabled ? 'text-amber-800' : 'text-slate-600'}">
                        <i class="fa-solid fa-bell mr-1 text-amber-500"></i> Add Automated Next-Service Reminder for this item
                      </span>
                    </label>

                    ${item.reminderEnabled ? `
                      <div class="mt-2.5 p-3 rounded-xl bg-amber-100/70 border border-amber-200 grid grid-cols-1 sm:grid-cols-3 gap-3 items-center animate-fade">
                        <div>
                          <label class="block text-[11px] font-bold text-amber-900 mb-1">Mileage Until Next Service (km)</label>
                          <input type="number" min="500" step="500" value="${item.intervalKm}"
                            oninput="updateInvoiceItemField(${idx}, 'intervalKm', this.value)"
                            class="w-full px-3 py-1.5 rounded-lg border border-amber-300 bg-white text-xs font-bold text-slate-900" />
                        </div>
                        <div>
                          <label class="block text-[11px] font-bold text-amber-900 mb-1">Time Until Next Service (Months)</label>
                          <input type="number" min="1" max="60" value="${item.intervalMonths}"
                            oninput="updateInvoiceItemField(${idx}, 'intervalMonths', this.value)"
                            class="w-full px-3 py-1.5 rounded-lg border border-amber-300 bg-white text-xs font-bold text-slate-900" />
                        </div>
                        <div class="text-xs text-amber-900 font-semibold flex items-center gap-1.5">
                          <i class="fa-solid fa-code-branch text-amber-700"></i>
                          <span>Rule: <strong>Whichever comes first</strong> (Auto-emailed to customer)</span>
                        </div>
                      </div>
                    ` : ''}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div class="bg-slate-900 text-white px-6 py-3.5 rounded-2xl flex items-center gap-6 w-full sm:w-auto justify-between">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Grand Total</span>
            <span id="inv-grand-total" class="text-2xl font-extrabold text-amber-400">RM ${initialGrandTotal.toFixed(2)}</span>
          </div>

          <button type="submit"
            class="w-full sm:w-auto px-6 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-extrabold text-sm shadow-xl transition flex items-center justify-center gap-2.5">
            <i class="fa-solid fa-file-export text-base"></i>
            <span>Generate PDF & Push to Customer Email</span>
          </button>
        </div>
      </form>
    </div>
  `;
}

// TAB 3: Workshop Availability Calendar & Bookings
function renderForemanCalendarTab() {
  const grouped = {};
  state.slots.forEach(s => {
    if (!grouped[s.date]) grouped[s.date] = [];
    grouped[s.date].push(s);
  });
  const dates = Object.keys(grouped).sort();

  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 h-fit">
        <h2 class="font-extrabold text-slate-900 text-base mb-1">Open Workshop Slot</h2>
        <p class="text-xs text-slate-500 mb-5">Mark available dates & times for customers to book online</p>

        <form onsubmit="handleAddSlot(event)" class="space-y-4">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1.5">Available Date *</label>
            <input type="date" id="slot-date-input" required value="${getRelativeDate(1)}" min="${getRelativeDate(0)}"
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>

          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1.5">Time Slot *</label>
            <select id="slot-time-input"
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold focus:ring-2 focus:ring-blue-500 outline-none">
              <option value="09:00 AM">09:00 AM</option>
              <option value="10:30 AM">10:30 AM</option>
              <option value="11:30 AM">11:30 AM</option>
              <option value="02:00 PM">02:00 PM</option>
              <option value="03:30 PM">03:30 PM</option>
              <option value="04:30 PM">04:30 PM</option>
            </select>
          </div>

          <button type="submit"
            class="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow transition flex items-center justify-center gap-2">
            <i class="fa-solid fa-calendar-plus"></i> Publish Open Slot
          </button>
        </form>

        <div class="mt-6 pt-5 border-t border-slate-100 space-y-2 text-xs text-slate-600">
          <p class="font-bold text-slate-800">Status Legend:</p>
          <div class="flex items-center gap-2"><span class="w-3 h-3 rounded-full bg-emerald-500"></span> Open / Available for Customers</div>
          <div class="flex items-center gap-2"><span class="w-3 h-3 rounded-full bg-amber-500"></span> Booked by Customer (Click badge to update progress)</div>
        </div>
      </div>

      <div class="lg:col-span-8 space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="font-extrabold text-slate-900 text-lg">Workshop Schedule & Booked Cars</h2>
          <span class="text-xs font-semibold text-slate-500">${dates.length} Active Dates</span>
        </div>

        ${dates.map(dateStr => `
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div class="flex items-center gap-2">
                <i class="fa-regular fa-calendar text-blue-600"></i>
                <span class="font-extrabold text-sm text-slate-900">${dateStr}</span>
                ${dateStr === getRelativeDate(0) ? '<span class="px-2 py-0.5 rounded-md bg-blue-100 text-blue-800 text-[10px] font-bold">TODAY</span>' : ''}
              </div>
              <span class="text-xs text-slate-500">${grouped[dateStr].length} slot(s)</span>
            </div>

            <div class="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              ${grouped[dateStr].map(slot => {
                const isAvailable = slot.status === 'Available';
                return `
                  <div class="p-4 rounded-xl border ${isAvailable ? 'border-emerald-200 bg-emerald-50/40' : 'border-amber-300 bg-amber-50/50'} flex flex-col justify-between gap-2">
                    <div class="flex items-center justify-between">
                      <span class="font-mono font-extrabold text-sm text-slate-900">
                        <i class="fa-regular fa-clock mr-1 text-slate-500"></i>${slot.time}
                      </span>
                      ${isAvailable ? `
                        <div class="flex items-center gap-2">
                          <span class="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">Open</span>
                          <button onclick="deleteSlot('${slot.id}')" class="text-slate-400 hover:text-rose-600 text-xs" title="Remove slot">
                            <i class="fa-solid fa-xmark"></i>
                          </button>
                        </div>
                      ` : `
                        <button onclick="cycleBookingStatus('${slot.id}')"
                          class="px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm transition cursor-pointer ${
                            slot.status === 'Booked' ? 'bg-amber-500 text-slate-950' :
                            slot.status === 'In Progress' ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'
                          }"
                          title="Click to advance workshop job status">
                          ${slot.status} <i class="fa-solid fa-rotate ml-1 text-[9px]"></i>
                        </button>
                      `}
                    </div>

                    ${isAvailable ? `
                      <p class="text-xs text-emerald-700">Available for customer booking</p>
                    ` : `
                      <div class="mt-1 pt-2 border-t border-amber-200/70">
                        <div class="flex items-center justify-between">
                          <span class="plate-badge px-2.5 py-0.5 rounded bg-slate-900 text-amber-400 font-bold text-xs">${slot.bookedPlate}</span>
                          <span class="text-[11px] font-mono text-slate-600">${slot.ownerPhone || ''}</span>
                        </div>
                        <p class="text-xs text-slate-700 mt-1.5 italic">"${slot.serviceNote}"</p>
                      </div>
                    `}
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// TAB 4: Search Vehicle History
function renderForemanHistoryTab() {
  const q = uiState.historySearchQuery.trim().toUpperCase();
  const matchedVehicles = q
    ? state.vehicles.filter(v => v.plate.toUpperCase().includes(q) || v.ownerName.toUpperCase().includes(q))
    : state.vehicles;

  return `
    <div class="space-y-6">
      <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <label class="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">Search Vehicle Service History by Car Plate Number</label>
        <div class="relative max-w-xl">
          <i class="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
          <input type="text" value="${uiState.historySearchQuery}"
            oninput="uiState.historySearchQuery = this.value; render();"
            placeholder="Type plate number e.g. VKA 4821, WXY 7390..."
            class="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 text-sm font-mono uppercase font-bold focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
      </div>

      ${matchedVehicles.length === 0 ? `
        <div class="bg-white p-10 rounded-2xl border border-slate-200 text-center text-slate-500 text-sm">
          No vehicle matching "<strong>${q}</strong>" found.
        </div>
      ` : matchedVehicles.map(veh => {
        const vehInvoices = state.invoices.filter(i => i.plate === veh.plate);
        const vehReminders = state.reminders.filter(r => r.plate === veh.plate);

        return `
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div class="p-5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-4">
              <div class="flex items-center gap-3">
                <span class="plate-badge px-3.5 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-base">
                  ${veh.plate}
                </span>
                <div>
                  <h3 class="font-extrabold text-lg">${veh.make} ${veh.model} (${veh.year})</h3>
                  <p class="text-xs text-slate-300">Owner: ${veh.ownerName} • ${veh.ownerPhone} • ${veh.ownerEmail}</p>
                </div>
              </div>
              <div class="text-right">
                <span class="text-xs text-slate-400 block">Latest Odometer</span>
                <span class="text-lg font-extrabold text-amber-400">${Number(veh.mileage).toLocaleString()} km</span>
              </div>
            </div>

            <div class="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div class="lg:col-span-7 space-y-3">
                <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Past Invoices (${vehInvoices.length})</h4>
                ${vehInvoices.length === 0 ? `
                  <p class="text-xs text-slate-400 italic">No past invoices recorded yet.</p>
                ` : vehInvoices.map(inv => `
                  <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2">
                    <div class="flex items-center justify-between">
                      <div>
                        <span class="font-mono font-bold text-sm text-blue-700">${inv.id}</span>
                        <span class="text-xs text-slate-500 ml-2">${inv.date} • @ ${Number(inv.mileageAtService).toLocaleString()} km</span>
                      </div>
                      <div class="flex items-center gap-3">
                        <span class="font-extrabold text-sm text-slate-900">RM ${Number(inv.total).toFixed(2)}</span>
                        <button onclick="generateInvoicePDF('${inv.id}')" class="px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-xs font-bold text-slate-700">
                          <i class="fa-solid fa-file-pdf text-rose-600 mr-1"></i> PDF
                        </button>
                      </div>
                    </div>
                    <ul class="text-xs text-slate-600 space-y-1 pl-3 border-l-2 border-slate-300">
                      ${inv.items.map(it => `
                        <li>${it.qty}x ${it.name} — <strong>RM ${(it.qty * it.price).toFixed(2)}</strong></li>
                      `).join('')}
                    </ul>
                  </div>
                `).join('')}
              </div>

              <div class="lg:col-span-5 space-y-3">
                <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Service Reminders (${vehReminders.length})</h4>
                ${vehReminders.length === 0 ? `
                  <p class="text-xs text-slate-400 italic">No reminders scheduled for this car.</p>
                ` : vehReminders.map(rem => `
                  <div class="p-4 rounded-xl border ${rem.status === 'Overdue' ? 'border-rose-300 bg-rose-50' : rem.status === 'Due Soon' ? 'border-amber-300 bg-amber-50' : 'border-slate-200 bg-white'} space-y-1.5">
                    <div class="flex items-center justify-between">
                      <span class="font-bold text-xs text-slate-900">${rem.itemName}</span>
                      <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        rem.status === 'Overdue' ? 'bg-rose-600 text-white' :
                        rem.status === 'Due Soon' ? 'bg-amber-500 text-slate-950' : 'bg-blue-100 text-blue-800'
                      }">${rem.status}</span>
                    </div>
                    <p class="text-xs text-slate-600">
                      Due at <strong>${Number(rem.dueMileage).toLocaleString()} km</strong> OR <strong>${rem.dueDate}</strong>
                    </p>
                    <p class="text-[11px] text-slate-500 italic">Whichever comes first (From ${rem.invoiceId})</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

/*************************************************************************
 * 11. CUSTOMER DASHBOARD (CUSTOMER PORTAL)
 *************************************************************************/
function renderCustomerDashboard(user) {
  const myCars = getCustomerVehicles(user.email);
  if (myCars.length > 0 && (!uiState.selectedCustomerPlate || !myCars.some(c => c.plate === uiState.selectedCustomerPlate))) {
    uiState.selectedCustomerPlate = myCars[0].plate;
  }

  const activeCar = myCars.find(c => c.plate === uiState.selectedCustomerPlate);
  const carInvoices = activeCar ? state.invoices.filter(i => i.plate === activeCar.plate) : [];
  const carReminders = activeCar ? state.reminders.filter(r => r.plate === activeCar.plate) : [];
  const availableSlots = state.slots.filter(s => s.status === 'Available');
  const myBookings = state.slots.filter(s => s.ownerEmail && s.ownerEmail.toLowerCase() === user.email.toLowerCase());

  return `
    ${renderNavbar(user)}

    <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div class="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <h1 class="text-xl sm:text-2xl font-extrabold text-slate-900">My Registered Vehicles</h1>
            <p class="text-xs sm:text-sm text-slate-500">
              Linked to <span class="font-mono font-semibold text-blue-600">${user.email}</span> • Click a car plate to view invoices & service reminders
            </p>
          </div>
          <span class="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
            <i class="fa-solid fa-car mr-1.5"></i> ${myCars.length} Vehicle(s) Linked
          </span>
        </div>

        ${myCars.length === 0 ? `
          <div class="p-8 rounded-2xl bg-slate-50 border border-dashed border-slate-300 text-center">
            <i class="fa-solid fa-car-rear text-3xl text-slate-400 mb-2"></i>
            <h3 class="font-bold text-slate-800 text-sm">No Vehicles Found Under ${user.email}</h3>
            <p class="text-xs text-slate-500 mt-1 max-w-md mx-auto">
              When the workshop foreman registers your vehicle using <strong>${user.email}</strong>, all your cars will appear here automatically.
            </p>
          </div>
        ` : `
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            ${myCars.map(car => {
              const isSelected = car.plate === uiState.selectedCustomerPlate;
              const dueCount = state.reminders.filter(r => r.plate === car.plate).length;
              return `
                <button type="button" onclick="uiState.selectedCustomerPlate='${car.plate}'; render();"
                  class="text-left p-5 rounded-2xl border-2 transition-all ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50/40 shadow-md'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }">
                  <div class="flex items-center justify-between">
                    <span class="plate-badge px-3 py-1 rounded-lg bg-slate-900 text-amber-400 font-extrabold text-sm">
                      ${car.plate}
                    </span>
                    ${isSelected ? '<span class="text-xs font-bold text-blue-600"><i class="fa-solid fa-circle-check mr-1"></i>Viewing</span>' : ''}
                  </div>
                  <h3 class="font-extrabold text-slate-900 text-base mt-3">${car.make} ${car.model} (${car.year})</h3>
                  <div class="mt-2 flex items-center justify-between text-xs text-slate-600">
                    <span>Odometer: <strong>${Number(car.mileage).toLocaleString()} km</strong></span>
                    <span class="text-amber-700 font-semibold">${dueCount} Reminder(s)</span>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        `}
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-7 space-y-6">
          ${activeCar ? `
            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <div class="flex items-center justify-between mb-4">
                <div class="flex items-center gap-2">
                  <span class="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                    <i class="fa-solid fa-bell"></i>
                  </span>
                  <div>
                    <h2 class="font-extrabold text-slate-900 text-base">Service Reminders — ${activeCar.plate}</h2>
                    <p class="text-xs text-slate-500">Alerts sent in-app & to ${user.email} (whichever comes first)</p>
                  </div>
                </div>
              </div>

              ${carReminders.length === 0 ? `
                <p class="text-xs text-slate-500 bg-slate-50 p-4 rounded-xl">No active service reminders for ${activeCar.plate}.</p>
              ` : `
                <div class="space-y-3">
                  ${carReminders.map(rem => {
                    const kmLeft = rem.dueMileage - activeCar.mileage;
                    return `
                      <div class="p-4 rounded-2xl border ${
                        rem.status === 'Overdue' ? 'border-rose-300 bg-rose-50/70' :
                        rem.status === 'Due Soon' ? 'border-amber-300 bg-amber-50/70' : 'border-slate-200 bg-slate-50/50'
                      }">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                          <h3 class="font-bold text-sm text-slate-900">${rem.itemName}</h3>
                          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            rem.status === 'Overdue' ? 'bg-rose-600 text-white' :
                            rem.status === 'Due Soon' ? 'bg-amber-500 text-slate-950' : 'bg-emerald-100 text-emerald-800'
                          }">
                            ${rem.status} (${kmLeft > 0 ? `${kmLeft.toLocaleString()} km left` : 'Due Now'})
                          </span>
                        </div>
                        <div class="mt-2 grid grid-cols-2 gap-2 text-xs text-slate-700">
                          <div class="bg-white p-2.5 rounded-xl border border-slate-200/80">
                            <span class="text-[11px] text-slate-400 block">Target Mileage</span>
                            <strong>${Number(rem.dueMileage).toLocaleString()} km</strong>
                          </div>
                          <div class="bg-white p-2.5 rounded-xl border border-slate-200/80">
                            <span class="text-[11px] text-slate-400 block">Target Date</span>
                            <strong>${rem.dueDate}</strong>
                          </div>
                        </div>
                        <p class="text-[11px] text-slate-500 mt-2">
                          <i class="fa-solid fa-circle-info mr-1 text-blue-500"></i> Trigger policy: <strong>Whichever comes first</strong>
                        </p>
                      </div>
                    `;
                  }).join('')}
                </div>
              `}
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <div class="flex items-center justify-between mb-4">
                <div class="flex items-center gap-2">
                  <span class="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                    <i class="fa-solid fa-file-invoice-dollar"></i>
                  </span>
                  <div>
                    <h2 class="font-extrabold text-slate-900 text-base">Invoice History — ${activeCar.plate}</h2>
                    <p class="text-xs text-slate-500">Download official PDF receipts anytime</p>
                  </div>
                </div>
              </div>

              ${carInvoices.length === 0 ? `
                <p class="text-xs text-slate-500 bg-slate-50 p-4 rounded-xl">No invoices issued yet for ${activeCar.plate}.</p>
              ` : `
                <div class="space-y-3">
                  ${carInvoices.map(inv => `
                    <div class="p-4 rounded-2xl border border-slate-200 hover:border-blue-300 transition space-y-2.5">
                      <div class="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span class="font-mono font-extrabold text-sm text-blue-700">${inv.id}</span>
                          <span class="text-xs text-slate-500 ml-2">${inv.date} • Mileage: ${Number(inv.mileageAtService).toLocaleString()} km</span>
                        </div>
                        <div class="flex items-center gap-3">
                          <span class="font-extrabold text-base text-slate-900">RM ${Number(inv.total).toFixed(2)}</span>
                          <button onclick="generateInvoicePDF('${inv.id}')"
                            class="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 transition">
                            <i class="fa-solid fa-download"></i> PDF
                          </button>
                        </div>
                      </div>
                      <div class="bg-slate-50 rounded-xl p-3 space-y-1 text-xs text-slate-700">
                        ${inv.items.map(it => `
                          <div class="flex justify-between">
                            <span>${it.qty}x ${it.name}</span>
                            <span class="font-semibold">RM ${(it.qty * it.price).toFixed(2)}</span>
                          </div>
                        `).join('')}
                      </div>
                    </div>
                  `).join('')}
                </div>
              `}
            </div>
          ` : ''}
        </div>

        <div class="lg:col-span-5 space-y-6">
          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div class="flex items-center gap-2.5 mb-4">
              <div class="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <i class="fa-solid fa-calendar-plus"></i>
              </div>
              <div>
                <h2 class="font-extrabold text-slate-900 text-base">Book Service Appointment</h2>
                <p class="text-xs text-slate-500">Choose your car & an open workshop slot</p>
              </div>
            </div>

            ${myCars.length === 0 ? `
              <p class="text-xs text-slate-500 bg-slate-50 p-4 rounded-xl">Link a registered vehicle first to book a service slot.</p>
            ` : `
              <form onsubmit="handleCustomerBookSlot(event)" class="space-y-4">
                <div>
                  <label class="block text-xs font-bold text-slate-700 mb-1.5">1. Select Your Vehicle *</label>
                  <select id="cust-book-plate" required
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-bold focus:ring-2 focus:ring-emerald-500 outline-none">
                    ${myCars.map(c => `
                      <option value="${c.plate}" ${c.plate === uiState.selectedCustomerPlate ? 'selected' : ''}>
                        ${c.plate} — ${c.make} ${c.model}
                      </option>
                    `).join('')}
                  </select>
                </div>

                <div>
                  <label class="block text-xs font-bold text-slate-700 mb-1.5">2. Pick Available Date & Time Slot *</label>
                  ${availableSlots.length === 0 ? `
                    <p class="text-xs text-rose-600 bg-rose-50 p-3 rounded-xl">No open slots currently available. Please check back later.</p>
                  ` : `
                    <select id="cust-book-slot" required
                      class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold focus:ring-2 focus:ring-emerald-500 outline-none">
                      ${availableSlots.map(s => `
                        <option value="${s.id}">${s.date} at ${s.time} (Available)</option>
                      `).join('')}
                    </select>
                  `}
                </div>

                <div>
                  <label class="block text-xs font-bold text-slate-700 mb-1.5">3. Service Note / Issue Description</label>
                  <textarea id="cust-book-note" rows="2" placeholder="e.g., 65,000 km major service + brake check"
                    class="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"></textarea>
                </div>

                <button type="submit" ${availableSlots.length === 0 ? 'disabled' : ''}
                  class="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2">
                  <i class="fa-solid fa-calendar-check"></i> Confirm Slot Booking
                </button>
              </form>
            `}
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h3 class="font-extrabold text-slate-900 text-sm uppercase tracking-wider mb-3">My Scheduled Appointments (${myBookings.length})</h3>
            ${myBookings.length === 0 ? `
              <p class="text-xs text-slate-500">You have no upcoming workshop bookings.</p>
            ` : `
              <div class="space-y-2.5">
                ${myBookings.map(b => `
                  <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-between gap-2">
                    <div>
                      <div class="flex items-center gap-2">
                        <span class="plate-badge px-2 py-0.5 rounded bg-slate-900 text-amber-400 font-bold text-xs">${b.bookedPlate}</span>
                        <span class="text-xs font-bold text-slate-900">${b.date} • ${b.time}</span>
                      </div>
                      <p class="text-xs text-slate-600 mt-1">${b.serviceNote}</p>
                    </div>
                    <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      b.status === 'Ready for Pickup' ? 'bg-emerald-600 text-white' :
                      b.status === 'In Progress' ? 'bg-blue-600 text-white' : 'bg-amber-100 text-amber-800'
                    }">${b.status}</span>
                  </div>
                `).join('')}
              </div>
            `}
          </div>
        </div>
      </div>
    </main>
  `;
}

/*************************************************************************
 * 12. MAIN RENDER LOOP
 *************************************************************************/
function render() {
  const appEl = document.getElementById('app');
  if (!state.currentUser) {
    appEl.innerHTML = renderAuthView();
  } else if (state.currentUser.role === 'foreman') {
    appEl.innerHTML = renderForemanDashboard(state.currentUser);
  } else {
    appEl.innerHTML = renderCustomerDashboard(state.currentUser);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  render();
});
