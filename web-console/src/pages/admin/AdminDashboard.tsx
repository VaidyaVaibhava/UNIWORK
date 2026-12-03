import React from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../../store/appStore";
import { Sidebar } from "../../components/shared/Sidebar";
import { TopBar } from "../../components/shared/TopBar";

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { dashboardStats: s, allUsers, issues } = useAppStore();
  const active = allUsers.filter(u => u.status === "active").length;

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <TopBar title="Admin Dashboard" />
        <div className="page-body">
          {/* Header strip */}
          <div style={{ background:"linear-gradient(135deg,#1a73e8 0%,#0d47a1 100%)", borderRadius:"var(--radius)", padding:"24px 28px", color:"#fff", marginBottom:24 }}>
            <div style={{ fontSize:22, fontWeight:700, marginBottom:4 }}>University Workforce Management</div>
            <div style={{ opacity:.8, fontSize:14 }}>Live overview · {new Date().toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long"})}</div>
            <div style={{ display:"flex", gap:32, marginTop:16 }}>
              {[["Active Staff",active],["Present",s.presentToday],["On Leave",s.onLeaveToday],["Coverage",`${s.coveragePercent}%`]].map(([l,v])=>(
                <div key={l as string}>
                  <div style={{ fontSize:28, fontWeight:700 }}>{v}</div>
                  <div style={{ fontSize:12, opacity:.75 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid-4" style={{ marginBottom:24 }}>
            {[
              { icon:"groups", label:"Total Staff", value:s.totalStaff, color:"var(--blue)", bg:"var(--blue-light)", path:"/admin/staff" },
              { icon:"pending_actions", label:"Pending Approvals", value:s.pendingLeaveRequests+s.pendingRegularizations, color:"var(--amber)", bg:"var(--amber-light)", path:"/admin/staff" },
              { icon:"error_outline", label:"Open Issues", value:s.openIssues, color:"var(--red)", bg:"var(--red-light)", path:"/admin/settings" },
              { icon:"map", label:"Coverage %", value:`${s.coveragePercent}%`, color:"var(--green)", bg:"var(--green-light)", path:"/admin/reports" },
            ].map(c => (
              <div key={c.label} className="stat-card clickable card" style={{ cursor:"pointer" }} onClick={() => navigate(c.path)}>
                <div className="stat-icon" style={{ background:c.bg }}>
                  <span className="material-icons-round" style={{ color:c.color }}>{c.icon}</span>
                </div>
                <div className="stat-value">{c.value}</div>
                <div className="stat-label">{c.label}</div>
              </div>
            ))}
          </div>

          {/* Quick links */}
          <div className="grid-2">
            {[
              { icon:"people", title:"Staff Management", sub:"Add, edit, deactivate staff. Import via CSV.", path:"/admin/staff", color:"var(--blue)" },
              { icon:"location_on", title:"Locations & Geo-fences", sub:"Manage campus, blocks, rooms, QR codes.", path:"/admin/locations", color:"var(--green)" },
              { icon:"schedule", title:"Shifts & Policies", sub:"Define shifts, leave policies, holidays.", path:"/admin/shifts", color:"var(--purple)" },
              { icon:"assessment", title:"Reports & Export", sub:"Attendance, coverage, payroll export.", path:"/admin/reports", color:"var(--amber)" },
              { icon:"history", title:"Audit Log", sub:"Full trail of all sensitive actions.", path:"/admin/audit", color:"var(--red)" },
              { icon:"settings", title:"System Settings", sub:"Anomaly rules, retention, notifications.", path:"/admin/settings", color:"var(--text2)" },
            ].map(item => (
              <div key={item.path} className="card clickable" onClick={() => navigate(item.path)}>
                <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                  <div style={{ width:48, height:48, borderRadius:"var(--radius-sm)", background:`${item.color}18`, display:"grid", placeItems:"center" }}>
                    <span className="material-icons-round" style={{ color:item.color, fontSize:26 }}>{item.icon}</span>
                  </div>
                  <div>
                    <div style={{ fontWeight:600, fontSize:15 }}>{item.title}</div>
                    <div style={{ fontSize:13, color:"var(--text2)", marginTop:2 }}>{item.sub}</div>
                  </div>
                  <span className="material-icons-round" style={{ color:"var(--muted)", marginLeft:"auto" }}>chevron_right</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

