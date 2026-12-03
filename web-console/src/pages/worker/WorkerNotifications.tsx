import React from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../../store/appStore";
import { hoursSince } from "../../utils/helpers";

const typeIcon: Record<string,string> = {
  assignment:"assignment", task_change:"edit", leave_decision:"beach_access",
  regularization:"schedule", rework:"refresh", announcement:"campaign", reminder:"alarm",
};

export const WorkerNotifications: React.FC = () => {
  const navigate = useNavigate();
  const { notifications, currentUser, markNotificationRead, markAllNotificationsRead } = useAppStore();
  const mine = notifications.filter(n => n.userId === currentUser.id).sort((a,b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <div className="mobile-shell">
      <div className="mobile-topbar">
        <div className="mobile-topbar-row">
          <button className="icon-btn" onClick={() => navigate(-1)}><span className="material-icons-round">arrow_back</span></button>
          <span style={{ fontWeight:700, fontSize:17 }}>Notifications</span>
          <button className="btn btn-xs btn-ghost" onClick={markAllNotificationsRead}>Mark all read</button>
        </div>
      </div>
      <div className="mobile-scroll">
        {mine.length === 0 && <div className="empty-state"><span className="material-icons-round">notifications_none</span><strong>All clear</strong><p>No notifications yet.</p></div>}
        {mine.map(n => (
          <div key={n.id} className={`notif-item ${!n.read?"unread":""}`} onClick={() => markNotificationRead(n.id)}>
            {!n.read && <div className="notif-unread-dot" />}
            <div className="list-item-icon" style={{ background:"var(--blue-light)", flexShrink:0 }}>
              <span className="material-icons-round" style={{ color:"var(--blue)", fontSize:20 }}>{typeIcon[n.type]||"notifications"}</span>
            </div>
            <div>
              <div className="notif-title">{n.title}</div>
              <div className="notif-body">{n.body}</div>
              <div className="notif-time">{hoursSince(n.createdAt)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
