import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppStore } from '../../store/appStore';
import { Avatar } from './Avatar';
import { roleLabel } from '../../utils/helpers';

interface NavItem { icon: string; label: string; path: string; badge?: number; }

const workerNav: NavItem[] = [
  { icon: 'today', label: 'Today', path: '/worker/today' },
  { icon: 'checklist', label: 'My Stations', path: '/worker/stations' },
  { icon: 'task_alt', label: 'Tasks', path: '/worker/tasks' },
  { icon: 'beach_access', label: 'Leave', path: '/worker/leave' },
  { icon: 'person', label: 'Profile', path: '/worker/profile' },
];

const supervisorNav: NavItem[] = [
  { icon: 'dashboard', label: 'Dashboard', path: '/supervisor/dashboard' },
  { icon: 'groups', label: 'My Team', path: '/supervisor/team' },
  { icon: 'map', label: 'Coverage', path: '/supervisor/coverage' },
  { icon: 'assignment_turned_in', label: 'Approvals', path: '/supervisor/approvals' },
  { icon: 'notifications', label: 'Notifications', path: '/supervisor/notifications' },
];

const adminNav: NavItem[] = [
  { icon: 'dashboard', label: 'Dashboard', path: '/admin/dashboard' },
  { icon: 'people', label: 'Staff', path: '/admin/staff' },
  { icon: 'location_on', label: 'Locations', path: '/admin/locations' },
  { icon: 'schedule', label: 'Shifts', path: '/admin/shifts' },
  { icon: 'assessment', label: 'Reports', path: '/admin/reports' },
  { icon: 'settings', label: 'Settings', path: '/admin/settings' },
  { icon: 'history', label: 'Audit Log', path: '/admin/audit' },
];

export const Sidebar: React.FC = () => {
  const { currentUser, activeRole, unreadCount, setActiveRole } = useAppStore();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const nav = activeRole === 'worker' ? workerNav : activeRole === 'supervisor' ? supervisorNav : adminNav;

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="logo">U</div>
        <div>
          <div className="brand-name">UniWork</div>
          <div className="brand-sub">Workforce Management</div>
        </div>
      </div>

      {/* Role switcher */}
      <div style={{ padding: '10px 12px', borderBottom: '1px solid var(--border)' }}>
        <div className="role-switcher">
          {(['worker','supervisor','admin'] as const).map(r => (
            <button key={r} className={`role-switch-btn ${activeRole === r ? 'active' : ''}`}
              onClick={() => { setActiveRole(r); navigate(`/${r}/${r === 'worker' ? 'today' : r === 'supervisor' ? 'dashboard' : 'dashboard'}`); }}>
              {r === 'worker' ? 'Worker' : r === 'supervisor' ? 'Sup.' : 'Admin'}
            </button>
          ))}
        </div>
      </div>

      <nav className="sidebar-nav">
        {nav.map(item => (
          <div key={item.path}
            className={`nav-item ${pathname.startsWith(item.path) ? 'active' : ''}`}
            onClick={() => navigate(item.path)}>
            <span className="material-icons-round">{item.icon}</span>
            <span>{item.label}</span>
            {item.path.includes('notifications') && unreadCount > 0 && (
              <span className="nav-badge">{unreadCount}</span>
            )}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-chip" onClick={() => navigate(`/${activeRole}/profile`)}>
          <Avatar name={currentUser.name} size="sm" />
          <div className="user-chip-info">
            <div className="name">{currentUser.name}</div>
            <div className="role">{roleLabel(currentUser.role)}</div>
          </div>
        </div>
      </div>
    </aside>
  );
};
