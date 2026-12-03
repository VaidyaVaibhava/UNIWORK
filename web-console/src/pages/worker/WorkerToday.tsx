import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../store/appStore';
import { StatusBadge } from '../../components/shared/StatusBadge';
import { fmtTime, t } from '../../utils/helpers';

export const WorkerToday: React.FC = () => {
  const { currentUser, punchedIn, attendanceToday, workRecords, tasks, notifications, lang, punchIn, punchOut } = useAppStore();
  const navigate = useNavigate();
  const [punching, setPunching] = useState(false);
  const unread = notifications.filter(n => !n.read && n.userId === currentUser.id).length;

  const done = workRecords.filter(w => w.status === 'done').length;
  const total = workRecords.length;
  const inLog = attendanceToday.logs.find(l => l.type === 'in');

  const handlePunch = () => {
    setPunching(true);
    setTimeout(() => {
      punchedIn ? punchOut() : punchIn();
      setPunching(false);
    }, 800);
  };

  const urgentTasks = tasks.filter(t2 => t2.priority === 'urgent' && t2.status !== 'done' && t2.assignedTo === currentUser.id);

  return (
    <div className="mobile-shell">
      {/* Top bar */}
      <div className="mobile-topbar">
        <div className="mobile-topbar-row">
          <div>
            <div className="mobile-topbar-loc">
              <span className="material-icons-round">location_on</span>
              Central Mess · Hall 1
            </div>
            <div className="mobile-topbar-greeting">
              {t('greeting', lang)}, {currentUser.name.split(' ')[0]}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 4 }}>
            <button className="icon-btn" onClick={() => navigate('/worker/notifications')} style={{ position: 'relative' }}>
              <span className="material-icons-round">notifications</span>
              {unread > 0 && <span className="notif-dot" />}
            </button>
            <button className="icon-btn">
              <span className="material-icons-round">translate</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mobile-scroll">
        {/* Punch card */}
        <div className="punch-card">
          <div className="punch-shift">
            <span className="material-icons-round">schedule</span>
            Breakfast Shift · 06:30 AM – 10:00 AM
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
            <div>
              {punchedIn
                ? <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#a8f0c6', fontSize: 13, fontWeight: 600 }}>
                    <span className="material-icons-round" style={{ fontSize: 16 }}>check_circle</span>
                    In · {inLog ? fmtTime(inLog.timestamp) : '—'}
                  </div>
                : <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>Not punched in</div>
              }
              {attendanceToday.logs.find(l => l.method === 'qr') && (
                <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span className="material-icons-round" style={{ fontSize: 14 }}>qr_code_scanner</span>
                  Gate QR · Verified
                </div>
              )}
            </div>
            <StatusBadge status={attendanceToday.status} />
          </div>
          <div className="punch-actions">
            <button className="punch-btn punch-btn-qr" onClick={() => navigate('/worker/stations')}>
              <span className="material-icons-round">qr_code_scanner</span>
              Scan QR
            </button>
            <button
              className={`punch-btn ${punchedIn ? 'punch-btn-out' : 'punch-btn-in'}`}
              onClick={handlePunch}
              disabled={punching}
            >
              <span className="material-icons-round">{punchedIn ? 'logout' : 'login'}</span>
              {punching ? 'Please wait…' : punchedIn ? t('punch_out', lang) : t('punch_in', lang)}
            </button>
          </div>
        </div>

        {/* Urgent tasks alert */}
        {urgentTasks.length > 0 && (
          <div style={{ background: 'var(--red-light)', border: '1.5px solid var(--red)', borderRadius: 'var(--radius)', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="material-icons-round" style={{ color: 'var(--red)', fontSize: 22 }}>priority_high</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--red)' }}>{urgentTasks.length} Urgent Task{urgentTasks.length > 1 ? 's' : ''}</div>
              <div style={{ fontSize: 12, color: 'var(--text2)' }}>{urgentTasks[0].title}</div>
            </div>
            <button className="btn btn-xs btn-danger" style={{ marginLeft: 'auto' }} onClick={() => navigate('/worker/tasks')}>View</button>
          </div>
        )}

        {/* Quick actions */}
        <div>
          <div className="quick-grid">
            <div className="quick-item" onClick={() => navigate('/worker/stations')}>
              <div className="quick-icon" style={{ background: 'var(--blue-light)' }}>
                <span className="material-icons-round" style={{ color: 'var(--blue)' }}>checklist</span>
              </div>
              <div className="quick-label">My Stations</div>
              <div className="quick-badge">{total - done} of {total} left</div>
            </div>
            <div className="quick-item" onClick={() => navigate('/worker/leave')}>
              <div className="quick-icon" style={{ background: 'var(--green-light)' }}>
                <span className="material-icons-round" style={{ color: 'var(--green)' }}>event_available</span>
              </div>
              <div className="quick-label">{t('leave', lang)}</div>
              <div className="quick-badge">6 days left</div>
            </div>
            <div className="quick-item" onClick={() => navigate('/worker/tasks')}>
              <div className="quick-icon" style={{ background: 'var(--amber-light)' }}>
                <span className="material-icons-round" style={{ color: 'var(--amber)' }}>task_alt</span>
              </div>
              <div className="quick-label">{t('tasks', lang)}</div>
              <div className="quick-badge">{tasks.filter(x => x.status !== 'done').length} pending</div>
            </div>
            <div className="quick-item" onClick={() => navigate('/worker/issue')}>
              <div className="quick-icon" style={{ background: 'var(--red-light)' }}>
                <span className="material-icons-round" style={{ color: 'var(--red)' }}>report_problem</span>
              </div>
              <div className="quick-label">Report Issue</div>
              <div className="quick-badge">Leak or supply</div>
            </div>
          </div>
        </div>

        {/* Today's progress */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Today's Progress</div>
              <div className="card-sub">{done} of {total} stations completed</div>
            </div>
            <button className="btn btn-sm btn-outline" onClick={() => navigate('/worker/stations')}>
              View All
            </button>
          </div>
          <div className="progress-bar" style={{ marginBottom: 12 }}>
            <div className="progress-fill" style={{ width: `${total ? (done / total) * 100 : 0}%`, background: 'var(--green)' }} />
          </div>
          {workRecords.slice(0, 3).map(w => (
            <div key={w.id} className="list-item">
              <div className={`list-item-icon`}
                style={{ background: w.status === 'done' ? 'var(--green-light)' : 'var(--surface2)' }}>
                <span className="material-icons-round"
                  style={{ color: w.status === 'done' ? 'var(--green)' : 'var(--muted)' }}>
                  {w.status === 'done' ? 'check_circle' : 'radio_button_unchecked'}
                </span>
              </div>
              <div className="list-item-body">
                <div className="list-item-title">{w.locationName}</div>
                <div className="list-item-sub">{w.taskType} · {w.shift} shift</div>
              </div>
              <StatusBadge status={w.status} />
            </div>
          ))}
        </div>

        {/* Notifications preview */}
        {unread > 0 && (
          <div className="card clickable" onClick={() => navigate('/worker/notifications')}>
            <div className="card-header">
              <div className="card-title">Notifications</div>
              <span className="badge badge-red">{unread} new</span>
            </div>
            {notifications.filter(n => !n.read).slice(0, 2).map(n => (
              <div key={n.id} className="list-item">
                <div className="list-item-icon" style={{ background: 'var(--blue-light)' }}>
                  <span className="material-icons-round" style={{ color: 'var(--blue)' }}>notifications</span>
                </div>
                <div className="list-item-body">
                  <div className="list-item-title">{n.title}</div>
                  <div className="list-item-sub">{n.body}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom nav */}
      <nav className="mobile-bottom-nav">
        {[
          { icon: 'today', label: t('today', lang), path: '/worker/today' },
          { icon: 'checklist', label: t('stations', lang), path: '/worker/stations' },
          { icon: 'beach_access', label: t('leave', lang), path: '/worker/leave' },
          { icon: 'person', label: t('profile', lang), path: '/worker/profile' },
        ].map(item => (
          <div key={item.path} className={`mobile-nav-item ${window.location.pathname === item.path ? 'active' : ''}`}
            onClick={() => navigate(item.path)}>
            <span className="material-icons-round">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </nav>
    </div>
  );
};
