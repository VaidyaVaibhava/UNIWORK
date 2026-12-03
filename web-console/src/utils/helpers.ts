export const fmtTime = (iso: string) =>
  new Date(iso).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export const fmtDateShort = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });

export const today = () => new Date().toISOString().slice(0, 10);

export const initials = (name: string) =>
  name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();

export const statusColor = (s: string): string => {
  const map: Record<string, string> = {
    done: 'var(--green)', pending: 'var(--amber)', in_progress: 'var(--blue)',
    skipped: 'var(--muted)', needs_attention: 'var(--red)', blocked: 'var(--red)',
    present: 'var(--green)', late: 'var(--amber)', absent: 'var(--red)',
    on_leave: 'var(--blue)', approved: 'var(--green)', rejected: 'var(--red)',
    open: 'var(--red)', assigned: 'var(--amber)', resolved: 'var(--green)',
  };
  return map[s] ?? 'var(--muted)';
};

export const priorityColor = (p: string): string =>
  p === 'urgent' ? 'var(--red)' : p === 'normal' ? 'var(--blue)' : 'var(--muted)';

export const deptLabel = (d: string) => ({
  hostel_housekeeping: 'Hostel Housekeeping', academic_housekeeping: 'Academic Housekeeping',
  mess: 'Mess', catering: 'Catering', inventory: 'Inventory',
}[d] ?? d);

export const roleLabel = (r: string) => ({
  worker: 'Worker', store_staff: 'Store Staff', supervisor: 'Supervisor',
  admin: 'Admin', super_admin: 'Super Admin',
}[r] ?? r);

export const leaveLabel = (t: string) => ({
  casual: 'Casual', sick: 'Sick', earned: 'Earned', unpaid: 'Unpaid',
  comp_off: 'Comp Off', emergency: 'Emergency', maternity_paternity: 'Maternity/Paternity',
}[t] ?? t);

export const hoursSince = (iso: string): string => {
  const diff = Date.now() - new Date(iso).getTime();
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  if (h > 0) return `${h}h ${m}m ago`;
  return `${m}m ago`;
};

// i18n strings (minimal inline)
type Strings = Record<string, Record<string, string>>;
const strings: Strings = {
  en: { greeting: 'Namaste', punch_in: 'Punch In', punch_out: 'Punch Out', today: 'Today', leave: 'Leave', profile: 'Profile', stations: 'My Stations', dashboard: 'Dashboard', tasks: 'Tasks', reports: 'Reports', staff: 'Staff', settings: 'Settings' },
  hi: { greeting: 'नमस्ते', punch_in: 'पंच इन', punch_out: 'पंच आउट', today: 'आज', leave: 'छुट्टी', profile: 'प्रोफाइल', stations: 'मेरे स्टेशन', dashboard: 'डैशबोर्ड', tasks: 'कार्य', reports: 'रिपोर्ट', staff: 'स्टाफ', settings: 'सेटिंग्स' },
  pa: { greeting: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ', punch_in: 'ਪੰਚ ਇਨ', punch_out: 'ਪੰਚ ਆਊਟ', today: 'ਅੱਜ', leave: 'ਛੁੱਟੀ', profile: 'ਪ੍ਰੋਫਾਈਲ', stations: 'ਮੇਰੇ ਸਟੇਸ਼ਨ', dashboard: 'ਡੈਸ਼ਬੋਰਡ', tasks: 'ਕੰਮ', reports: 'ਰਿਪੋਰਟ', staff: 'ਸਟਾਫ', settings: 'ਸੈਟਿੰਗਜ਼' },
};
export const t = (key: string, lang: string = 'en') => strings[lang]?.[key] ?? strings['en'][key] ?? key;
