import React from 'react';

interface Props { status: string; label?: string; }

const cfg: Record<string, { cls: string; icon: string }> = {
  done: { cls: 'badge-green', icon: 'check_circle' },
  present: { cls: 'badge-green', icon: 'check_circle' },
  approved: { cls: 'badge-green', icon: 'check_circle' },
  resolved: { cls: 'badge-green', icon: 'check_circle' },
  pending: { cls: 'badge-amber', icon: 'schedule' },
  in_progress: { cls: 'badge-blue', icon: 'autorenew' },
  late: { cls: 'badge-amber', icon: 'schedule' },
  absent: { cls: 'badge-red', icon: 'cancel' },
  rejected: { cls: 'badge-red', icon: 'cancel' },
  open: { cls: 'badge-red', icon: 'error' },
  skipped: { cls: 'badge-muted', icon: 'skip_next' },
  blocked: { cls: 'badge-red', icon: 'block' },
  needs_attention: { cls: 'badge-amber', icon: 'warning' },
  on_leave: { cls: 'badge-blue', icon: 'beach_access' },
  assigned: { cls: 'badge-amber', icon: 'assignment' },
  half_day: { cls: 'badge-amber', icon: 'wb_sunny' },
  cancelled: { cls: 'badge-muted', icon: 'cancel' },
};

const labels: Record<string, string> = {
  done: 'Done', pending: 'Pending', in_progress: 'In Progress', skipped: 'Skipped',
  needs_attention: 'Needs Attention', blocked: 'Blocked', present: 'Present',
  late: 'Late', absent: 'Absent', on_leave: 'On Leave', half_day: 'Half Day',
  approved: 'Approved', rejected: 'Rejected', open: 'Open', assigned: 'Assigned',
  resolved: 'Resolved', cancelled: 'Cancelled',
};

export const StatusBadge: React.FC<Props> = ({ status, label }) => {
  const c = cfg[status] ?? { cls: 'badge-muted', icon: 'info' };
  return (
    <span className={`badge ${c.cls}`}>
      <span className="material-icons-round" style={{ fontSize: 13 }}>{c.icon}</span>
      {label ?? labels[status] ?? status}
    </span>
  );
};
