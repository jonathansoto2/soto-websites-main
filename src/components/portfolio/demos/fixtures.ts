export type DemoKind = 'appointments' | 'orders' | 'attendance';

export const demoCopy = {
  appointments: {
    title: 'Appointment booking and client portal',
    description: 'Find an available time, book as a sample client, then see how staff manage the appointment.',
    visitorTab: 'Client view',
    staffTab: 'Staff dashboard',
  },
  orders: {
    title: 'Custom print shop and order management',
    description: 'Place an order or request a quote, then follow the request through the staff queue.',
    visitorTab: 'Shop view',
    staffTab: 'Staff dashboard',
  },
  attendance: {
    title: 'Custom Time & Attendance Management System',
    description: 'Try the participant kiosk, then review the same session in the staff dashboard and reports.',
    visitorTab: 'Participant kiosk',
    staffTab: 'Staff dashboard',
  },
} satisfies Record<DemoKind, { title: string; description: string; visitorTab: string; staffTab: string }>;

export const clients: Record<string, string> = {
  cedar: 'Cameron Cedar',
  reed: 'Jamie Reed',
  west: 'Robin West',
};

const preparerSlots = [
  { id: 'harper-0900', preparer: 'harper', label: 'Wed, Dec 16 · 9:00 AM', available: true },
  { id: 'harper-1030', preparer: 'harper', label: 'Wed, Dec 16 · 10:30 AM', available: true },
  { id: 'park-1300', preparer: 'park', label: 'Wed, Dec 16 · 1:00 PM', available: true },
  { id: 'park-1430', preparer: 'park', label: 'Wed, Dec 16 · 2:30 PM', available: true },
];

export const preparers: Record<string, string> = { harper: 'Taylor Harper', park: 'Avery Park' };

export type Appointment = {
  id: number;
  client: string;
  preparer: string;
  slot?: string;
  time: string;
  status: 'Booked' | 'Confirmed' | 'Completed' | 'Canceled';
};

export function appointmentFixtures() {
  const appointments: Appointment[] = [
    { id: 1, client: 'cedar', preparer: 'harper', time: 'Tue, Dec 15 · 9:00 AM', status: 'Completed' },
    { id: 2, client: 'reed', preparer: 'park', time: 'Tue, Dec 15 · 1:00 PM', status: 'Completed' },
  ];
  const profiles: { id: string; status: 'Active' | 'Pending' }[] = [
    { id: 'cedar', status: 'Active' },
    { id: 'reed', status: 'Active' },
  ];
  return { appointments, profiles, slots: preparerSlots.map(slot => ({ ...slot })), nextId: 3 };
}

export type OrderStatus = 'New' | 'In progress' | 'Ready' | 'Completed';
export type SimulatedOrder = { id: number; title: string; type: 'Catalog order' | 'Quote request'; status: OrderStatus };
export const orderStatuses: OrderStatus[] = ['New', 'In progress', 'Ready', 'Completed'];

export function orderFixtures() {
  const items = [
    { id: 'holder', name: 'Workbench Bit Holder', price: 12, stock: 8 },
    { id: 'tray', name: 'Modular Parts Tray', price: 16, stock: 5 },
    { id: 'clip', name: 'Desk Cable Clip Set', price: 8, stock: 12 },
  ];
  const orders: SimulatedOrder[] = [
    { id: 102, title: '2 × Desk Cable Clip Set', type: 'Catalog order', status: 'Ready' },
    { id: 101, title: 'Sample replacement tool grip', type: 'Quote request', status: 'In progress' },
  ];
  return { items, orders, nextId: 103 };
}

export const simulatedAttendanceTime = Date.UTC(2026, 11, 16, 23, 15);
export const minute = 60_000;
export type AttendanceSession = { id: string; start: number; end?: number; contribution?: string };

export function attendanceFixtures() {
  const students: Record<string, string> = { 6001: 'Casey Brook', 6002: 'Riley Pine' };
  const sessions: AttendanceSession[] = [
    {
      id: '6002', start: Date.UTC(2026, 11, 16, 21),
      end: Date.UTC(2026, 11, 16, 22, 15), contribution: 'Sorted test materials for the next workshop.',
    },
    {
      id: '6001', start: Date.UTC(2026, 11, 14, 23),
      end: Date.UTC(2026, 11, 15, 0, 30), contribution: 'Reviewed the sample project plans.',
    },
    {
      id: '6002', start: Date.UTC(2026, 11, 7, 23),
      end: Date.UTC(2026, 11, 8, 0), contribution: 'Prepared the sample work area.',
    },
  ];
  return { students, sessions, now: simulatedAttendanceTime };
}
