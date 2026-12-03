import React from "react";
import { useAppStore } from "../../store/appStore";
import { Sidebar } from "../../components/shared/Sidebar";
import { TopBar } from "../../components/shared/TopBar";
import { hoursSince } from "../../utils/helpers";

export const SupervisorNotifications: React.FC = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useAppStore();
  const all = [...notifications].sort((a,b) => b.createdAt.localeCompare(a.createdAt));

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <TopBar title="Notifications" />
        <div className="page-body">
          <div className="card">
            <div className="card-header">
              <div className="card-title">All Notifications</div>
              <button className="btn btn-sm btn-outline" onClick={markAllNotificationsRead}>Mark all read</button>
            </div>
            {all.map(n => (
              <div key={n.id} className={`notif-item ${!n.read?"unread":""}`} onClick={() => markNotificationRead(n.id)}>
                {!n.read && <div className="notif-unread-dot" />}
                <div className="list-item-icon" style={{ background:"var(--blue-light)", flexShrink:0 }}>
                  <span className="material-icons-round" style={{ color:"var(--blue)", fontSize:20 }}>notifications</span>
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
      </div>
    </div>
  );
};
