import React from "react";
import { useAppStore } from "../../store/appStore";
import { Sidebar } from "../../components/shared/Sidebar";
import { TopBar } from "../../components/shared/TopBar";
import { Avatar } from "../../components/shared/Avatar";
import { StatusBadge } from "../../components/shared/StatusBadge";
import { deptLabel, roleLabel } from "../../utils/helpers";

const mockStatus = (id: string) => ["u1","u3","u6"].includes(id) ? "present" : id==="u2" ? "late" : id==="u5" ? "on_leave" : "absent";

export const SupervisorTeam: React.FC = () => {
  const { allUsers } = useAppStore();
  const team = allUsers.filter(u => u.role !== "admin" && u.role !== "super_admin");

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <TopBar title="My Team" />
        <div className="page-body">
          <div className="grid-auto">
            {team.map(u => (
              <div key={u.id} className="card">
                <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
                  <Avatar name={u.name} />
                  <div>
                    <div style={{ fontWeight:600 }}>{u.name}</div>
                    <div style={{ fontSize:12, color:"var(--muted)" }}>{u.employeeId}</div>
                  </div>
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:13 }}>
                    <span style={{ color:"var(--text2)" }}>Role</span>
                    <span style={{ fontWeight:500 }}>{roleLabel(u.role)}</span>
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:13 }}>
                    <span style={{ color:"var(--text2)" }}>Dept</span>
                    <span style={{ fontWeight:500 }}>{deptLabel(u.department)}</span>
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:13 }}>
                    <span style={{ color:"var(--text2)" }}>Today</span>
                    <StatusBadge status={mockStatus(u.id)} />
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:13 }}>
                    <span style={{ color:"var(--text2)" }}>Phone</span>
                    <span style={{ fontWeight:500 }}>{u.phone}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
