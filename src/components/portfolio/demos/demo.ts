import {
  appointmentFixtures, attendanceFixtures, clients, minute, orderFixtures, orderStatuses, preparers,
  simulatedAttendanceTime, type AttendanceSession, type DemoKind,
} from './fixtures';

type Demo = {
  announce: (message: string) => void;
  render: () => void;
  reset: () => void;
};

function element<K extends keyof HTMLElementTagNameMap>(tag: K, text?: string, className?: string) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function badge(value: string) {
  return element('span', value, 'demo-badge');
}

function action(value: string, label: string, run: (button: HTMLButtonElement) => void) {
  const button = element('button', value, 'demo-button demo-quiet demo-small');
  button.type = 'button';
  button.setAttribute('aria-label', label);
  button.addEventListener('click', () => run(button));
  return button;
}

function record(title: string, detail: string, options: { status?: string; note?: string; controls?: HTMLElement[] } = {}) {
  const item = element('article', undefined, 'demo-record');
  const main = element('div', undefined, 'demo-record-main');
  main.append(element('strong', title), element('p', detail));
  if (options.note) main.append(element('p', options.note, 'demo-record-note'));
  item.append(main);
  if (options.status) item.append(badge(options.status));
  if (options.controls?.length) {
    const tools = element('div', undefined, 'demo-actions');
    tools.append(...options.controls);
    item.append(tools);
  }
  return item;
}

function items(root: HTMLElement, selector: string, nodes: HTMLElement[], empty: string) {
  root.querySelector(selector)?.replaceChildren(
    ...(nodes.length ? nodes : [element('p', empty, 'demo-empty')]),
  );
}

function option(label: string, value: string) {
  const result = element('option', label);
  result.value = value;
  return result;
}

function bindForm(root: HTMLElement, actionName: string, handle: (data: FormData, event: SubmitEvent) => void) {
  const form = root.querySelector<HTMLFormElement>(`[data-action="${actionName}"]`)!;
  form.addEventListener('submit', event => {
    event.preventDefault();
    handle(new FormData(form), event);
  });
  return form;
}

const pacificClock = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles',
});
const pacificDate = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', timeZone: 'America/Los_Angeles',
});

function duration(milliseconds: number) {
  const total = Math.round(milliseconds / minute);
  return `${Math.floor(total / 60)}h ${total % 60}m`;
}

function mountAttendance(root: HTMLElement, announce: Demo['announce']): Demo {
  let state = attendanceFixtures();
  let pendingCheckout: string | undefined;
  const period = root.querySelector<HTMLSelectElement>('[data-period]')!;
  const startForm = bindForm(root, 'attendance-start', (data, event) => {
    const id = String(data.get('participant'));
    const clockOut = (event.submitter as HTMLButtonElement | null)?.value === 'out';
    registerForm.hidden = true;
    checkoutForm.hidden = true;
    pendingCheckout = undefined;

    if (clockOut) {
      if (!active(id)) { announce('No open session for that sample ID.'); return; }
      pendingCheckout = id;
      checkoutForm.reset();
      checkoutForm.hidden = false;
      checkoutForm.querySelector('select')?.focus();
      announce('Add a sample contribution to finish clocking out.');
    } else if (Object.hasOwn(state.students, id)) {
      clockIn(id);
    } else if (id === '6003') {
      registerForm.reset();
      registerForm.hidden = false;
      registerForm.querySelector('select')?.focus();
      announce('Sample ID 6003 needs first-time registration.');
    } else {
      announce('Use sample ID 6001 for a returning participant or 6003 to register.');
    }
  });
  const registerForm = bindForm(root, 'attendance-register', data => {
    if (data.get('profile') !== '6003') return;
    state.students['6003'] = 'Morgan Rivers';
    clockIn('6003');
    registerForm.hidden = true;
    startForm.querySelector('input')?.focus();
  });
  const checkoutForm = bindForm(root, 'attendance-finish', data => {
    const session = pendingCheckout && active(pendingCheckout);
    const contribution = String(data.get('contribution') ?? '').trim();
    if (!session || !contribution) return;
    state.now += 45 * minute;
    session.end = state.now;
    session.contribution = contribution;
    pendingCheckout = undefined;
    checkoutForm.hidden = true;
    render();
    startForm.querySelector('input')?.focus();
    announce(`${state.students[session.id]} clocked out at ${pacificClock.format(state.now)} · ${duration(session.end - session.start)} recorded.`);
  });

  function active(id: string) {
    return state.sessions.find(session => session.id === id && session.end === undefined);
  }

  function clockIn(id: string) {
    if (active(id)) { announce(`${state.students[id]} is already clocked in.`); return; }
    state.sessions.unshift({ id, start: state.now });
    render();
    announce(`${state.students[id]} clocked in at ${pacificClock.format(state.now)}.`);
  }

  function attendanceRecord(session: AttendanceSession) {
    const start = `${pacificDate.format(session.start)} · ${pacificClock.format(session.start)}`;
    const time = session.end === undefined ? start : `${start} to ${pacificClock.format(session.end)}`;
    return record(state.students[session.id], time, {
      status: session.end === undefined ? 'Clocked in' : duration(session.end - session.start),
      note: session.contribution,
    });
  }

  function render() {
    const clock = root.querySelector('[data-slot="attendance-clock"]')!;
    clock.textContent = `${pacificDate.format(state.now)} · ${pacificClock.format(state.now)} Pacific (simulated)`;
    const ongoing = state.sessions.filter(session => session.end === undefined);
    const complete = state.sessions.filter(session => session.end !== undefined);
    const today = state.sessions.filter(session => pacificDate.format(session.start) === pacificDate.format(state.now));
    const stats = [
      ['Registered', Object.keys(state.students).length],
      ['Clocked in', ongoing.length],
      ['Hours today', duration(today.reduce((sum, session) => sum + (session.end === undefined ? 0 : session.end - session.start), 0))],
    ];
    root.querySelector('[data-slot="attendance-stats"]')!.replaceChildren(...stats.map(([label, value]) => {
      const stat = element('div');
      stat.append(element('dt', String(label)), element('dd', String(value)));
      return stat;
    }));
    const threshold = {
      day: Date.UTC(2026, 11, 16, 8),
      week: Date.UTC(2026, 11, 14, 8),
      month: Date.UTC(2026, 11, 1, 8),
    }[period.value] ?? simulatedAttendanceTime;
    const report = complete.filter(session => session.start >= threshold);
    const reportTotal = report.reduce((sum, session) => sum + session.end! - session.start, 0);
    const reportRows = report.length
      ? [element('p', `${report.length} completed ${report.length === 1 ? 'session' : 'sessions'} · ${duration(reportTotal)}`, 'demo-help'), ...report.map(attendanceRecord)]
      : [];
    items(root, '[data-slot="attendance-active"]', ongoing.map(attendanceRecord), 'No active sample sessions.');
    items(root, '[data-slot="attendance-report"]', reportRows, 'No completed sessions in this period.');
  }

  period.addEventListener('change', render);
  return {
    announce, render, reset() {
      state = attendanceFixtures();
      pendingCheckout = undefined;
      period.value = 'day';
      registerForm.hidden = true;
      checkoutForm.hidden = true;
    },
  };
}

function mountAppointments(root: HTMLElement, announce: Demo['announce']): Demo {
  let state = appointmentFixtures();
  const client = root.querySelector<HTMLSelectElement>('#demo-client')!;
  const preparer = root.querySelector<HTMLSelectElement>('#demo-preparer')!;
  const time = root.querySelector<HTMLSelectElement>('#demo-slot')!;
  const register = root.querySelector<HTMLButtonElement>('[data-register-client]')!;
  const occupies = (slot: string) => state.appointments.some(appointment => appointment.slot === slot && appointment.status !== 'Canceled');

  bindForm(root, 'booking', data => {
    const profile = String(data.get('client'));
    const employee = String(data.get('preparer'));
    const slot = state.slots.find(entry => entry.id === data.get('slot') && entry.preparer === employee);
    if (!state.profiles.some(entry => entry.id === profile && entry.status === 'Active') || !slot?.available || occupies(slot.id)) {
      announce('Choose a sample client and an open time.');
      return;
    }
    state.appointments.unshift({
      id: state.nextId++, client: profile, preparer: employee, slot: slot.id, time: slot.label, status: 'Booked',
    });
    render();
    announce(`Sample appointment booked for ${clients[profile]} · ${slot.label}.`);
  });

  function render() {
    const priorClient = client.value;
    const activeProfiles = state.profiles.filter(profile => profile.status === 'Active');
    client.replaceChildren(option('Choose a sample profile', ''), ...activeProfiles.map(profile => option(clients[profile.id], profile.id)));
    if (activeProfiles.some(profile => profile.id === priorClient)) client.value = priorClient;
    const registration = state.profiles.find(profile => profile.id === 'west');
    register.hidden = Boolean(registration);
    root.querySelector('[data-slot="client-account"]')!.textContent = registration
      ? `${clients[registration.id]} · ${registration.status === 'Pending' ? 'Awaiting staff approval' : 'Approved to use the client portal'}`
      : 'Staff can review the sample registration in their dashboard.';
    const available = state.slots.filter(slot => slot.preparer === preparer.value && slot.available && !occupies(slot.id));
    const priorTime = time.value;
    const initial = !preparer.value ? 'Choose a preparer first' : available.length ? 'Choose an open time' : 'No times available';
    time.replaceChildren(option(initial, ''), ...available.map(slot => option(slot.label, slot.id)));
    if (available.some(slot => slot.id === priorTime)) time.value = priorTime;
    time.disabled = available.length === 0;
    items(root, '[data-slot="portal-history"]', state.appointments.filter(appointment => appointment.client === client.value)
      .map(appointment => record(appointment.time, preparers[appointment.preparer], { status: appointment.status })),
    client.value ? 'No appointments for this sample client.' : 'Choose a sample client profile to see appointment history.');

    items(root, '[data-slot="appointments"]', state.appointments.map(appointment => {
      const controls: HTMLElement[] = [];
      const detail = `${appointment.time} · ${preparers[appointment.preparer]}`;
      if (appointment.status === 'Booked') {
        controls.push(action('Confirm', `Confirm appointment for ${clients[appointment.client]}`, () => {
          appointment.status = 'Confirmed';
          render();
          root.querySelector<HTMLButtonElement>(`[data-appointment="${appointment.id}"] button`)?.focus();
          announce(`Sample appointment for ${clients[appointment.client]} confirmed.`);
        }));
      }
      if (appointment.status === 'Booked' || appointment.status === 'Confirmed') {
        controls.push(action('Cancel', `Cancel appointment for ${clients[appointment.client]}`, () => {
          appointment.status = 'Canceled';
          render();
          root.querySelector<HTMLElement>(`[data-appointment="${appointment.id}"]`)?.focus();
          announce(`Sample appointment for ${clients[appointment.client]} canceled.`);
        }));
      }
      const row = record(clients[appointment.client], detail, { status: appointment.status, controls });
      row.dataset.appointment = String(appointment.id);
      row.tabIndex = -1;
      return row;
    }), 'No sample appointments yet.');

    items(root, '[data-slot="availability"]', state.slots.map(slot => {
      const booked = occupies(slot.id);
      const label = slot.available ? 'Close time' : 'Open time';
      const button = action(label, `${label} for ${preparers[slot.preparer]} · ${slot.label}`, () => {
        slot.available = !slot.available;
        render();
        root.querySelector<HTMLButtonElement>(`[data-time="${slot.id}"] button`)?.focus();
        announce(`Sample time ${slot.available ? 'opened' : 'closed'} for ${preparers[slot.preparer]} · ${slot.label}.`);
      });
      const row = record(preparers[slot.preparer], slot.label, {
        status: booked ? 'Booked' : slot.available ? 'Open' : 'Closed',
        controls: booked ? [] : [button],
      });
      row.dataset.time = slot.id;
      return row;
    }), 'No sample times.');

    items(root, '[data-slot="client-profiles"]', state.profiles.map(profile => {
      const controls = profile.status === 'Pending' ? [action('Approve', `Approve sample profile for ${clients[profile.id]}`, () => {
        profile.status = 'Active';
        render();
        root.querySelector<HTMLElement>(`[data-client-profile="${profile.id}"]`)?.focus();
        announce(`Sample profile for ${clients[profile.id]} approved.`);
      })] : [];
      const row = record(clients[profile.id], 'Fictional client account', { status: profile.status, controls });
      row.dataset.clientProfile = profile.id;
      row.tabIndex = -1;
      return row;
    }), 'No sample accounts.');
  }

  register.addEventListener('click', () => {
    if (state.profiles.some(profile => profile.id === 'west')) return;
    state.profiles.unshift({ id: 'west', status: 'Pending' });
    render();
    root.querySelector<HTMLButtonElement>('[data-role="staff"]')?.focus();
    announce('Sample profile for Robin West is awaiting staff approval.');
  });
  client.addEventListener('change', render);
  preparer.addEventListener('change', render);
  return { announce, render, reset() { state = appointmentFixtures(); } };
}

function mountOrders(root: HTMLElement, announce: Demo['announce']): Demo {
  let state = orderFixtures();
  const product = root.querySelector<HTMLSelectElement>('#demo-product')!;

  bindForm(root, 'order', data => {
    const item = state.items.find(entry => entry.id === data.get('product'));
    const quantity = Number(data.get('quantity'));
    if (!item || !Number.isInteger(quantity) || quantity < 1 || quantity > 5) return;
    if (quantity > item.stock) { announce(`Only ${item.stock} sample units are available for this product.`); return; }
    item.stock -= quantity;
    const id = state.nextId++;
    state.orders.unshift({ id, title: `${quantity} × ${item.name}`, type: 'Catalog order', status: 'New' });
    render();
    announce(`Sample order #${id} added. The Staff dashboard shows its status.`);
  });

  bindForm(root, 'quote', data => {
    const request = String(data.get('request') ?? '').trim();
    if (!request) return;
    const id = state.nextId++;
    state.orders.unshift({ id, title: request, type: 'Quote request', status: 'New' });
    render();
    announce(`Sample quote request #${id} added to the staff queue.`);
  });

  function render() {
    const selected = product.value;
    product.replaceChildren(option('Choose a product', ''), ...state.items.map(item => {
      const entry = option(`${item.name} · $${item.price}`, item.id);
      entry.disabled = item.stock === 0;
      return entry;
    }));
    product.value = state.items.some(item => item.id === selected && item.stock > 0) ? selected : '';
    items(root, '[data-slot="order-history"]', state.orders.slice(0, 3)
      .map(order => record(`#${order.id} · ${order.title}`, order.type, { status: order.status })),
    'No sample orders yet.');

    items(root, '[data-slot="orders"]', state.orders.map(order => {
      const id = `demo-order-status-${order.id}`;
      const form = element('div', undefined, 'demo-form');
      const label = element('label', 'Order status');
      label.htmlFor = id;
      const select = element('select');
      select.id = id;
      select.setAttribute('aria-label', `Order status for #${order.id}`);
      select.append(...orderStatuses.map(status => option(status, status)));
      select.value = order.status;
      select.addEventListener('change', () => {
        const value = orderStatuses.find(status => status === select.value);
        if (!value) return;
        order.status = value;
        render();
        root.querySelector<HTMLSelectElement>(`#${id}`)?.focus();
        announce(`Sample request #${order.id} is now ${order.status.toLowerCase()}.`);
      });
      form.append(label, select);
      return record(`#${order.id} · ${order.title}`, order.type, { controls: [form] });
    }), 'No sample requests.');

    items(root, '[data-slot="inventory"]', state.items.map(item =>
      record(item.name, `$${item.price} sample price`, { status: `${item.stock} in stock` })), 'No sample products.');
  }

  return { announce, render, reset() { state = orderFixtures(); } };
}

const setups = { attendance: mountAttendance, appointments: mountAppointments, orders: mountOrders };

export function mountDemo(root: HTMLElement) {
  if (root.dataset.mounted) return;
  const kind = root.dataset.projectDemo as DemoKind;
  const ready = root.querySelector<HTMLElement>('[data-demo-ready]')!;
  const status = root.querySelector<HTMLElement>('[data-status]')!;
  const announce = (message: string) => { status.textContent = message; };
  const demo = setups[kind](root, announce);

  function show(role: string) {
    for (const control of root.querySelectorAll<HTMLButtonElement>('[data-role]')) {
      control.setAttribute('aria-pressed', String(control.dataset.role === role));
    }
    for (const view of root.querySelectorAll<HTMLElement>('[data-view]')) view.hidden = view.dataset.view !== role;
  }

  for (const button of root.querySelectorAll<HTMLButtonElement>('[data-role]')) {
    button.addEventListener('click', () => show(button.dataset.role!));
  }
  root.querySelector('[data-reset]')?.addEventListener('click', () => {
    for (const form of root.querySelectorAll<HTMLFormElement>('form')) form.reset();
    demo.reset();
    demo.render();
    show('visitor');
    announce('Sample data reset.');
  });
  demo.render();
  root.dataset.mounted = 'true';
  ready.hidden = false;
}
