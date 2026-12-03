import React from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../../store/appStore";
import { Avatar } from "../../components/shared/Avatar";
import { StatusBadge } from "../../components/shared/StatusBadge";
import { deptLabel, roleLabel, fmtDate } from "../../utils/helpers";
import { Lang } from "../../types";

export const WorkerProfile: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, attendanceToday, leaveBalance, lang, setLang } = useAppStore();

  const infoRows = [
    { icon:"badge", label:"Employee ID", value:currentUser.employeeId },
    { icon:"phone", label:"Phone", value:currentUser.phone },
    { icon:"apartment", label:"Department", value:deptLabel(currentUser.department) },
    { icon:"work", label:"Role", value:roleLabel(currentUser.role) },
    { icon:"calendar_today", label:"Joined", value:fmtDate(currentUser.joiningDate) },
  ];

  return (
    <div className="mobile-shell">
      <div className="mobile-topbar">
        <div className="mobile-topbar-row">
          <button className="icon-btn" onClick={() => navigate("/worker/today")}><span className="material-icons-round">arrow_back</span></button>
          <span style={{ fontWeight:700, fontSize:17 }}>My Profile</span>
          <div />
        </div>
      </div>
      <div className="mobile-scroll">
        {/* Profile card */}
        <div className="card" style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:12, padding:"28px 20px" }}>
          <Avatar name={currentUser.name} size="lg" />
          <div style={{ textAlign:"center" }}>
            <div style={{ fontWeight:700, fontSize:20 }}>{currentUser.name}</div>
            <div style={{ color:"var(--muted)", fontSize:14 }}>{deptLabel(currentUser.department)}</div>
            <div style={{ marginTop:8 }}><StatusBadge status={currentUser.status === "active" ? "present" : "absent"} label={currentUser.status === "active" ? "Active" : "Inactive"} /></div>
          </div>
        </div>

        {/* Info */}
        <div className="card">
          <div className="card-title" style={{ marginBottom:12 }}>Personal Information</div>
          {infoRows.map(r => (
            <div key={r.label} className="list-item">
              <div className="list-item-icon" style={{ background:"var(--surface2)" }}>
                <span className="material-icons-round" style={{ color:"var(--text2)" }}>{r.icon}</span>
              </div>
              <div className="list-item-body">
                <div className="list-item-sub">{r.label}</div>
                <div className="list-item-title">{r.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Today stats */}
        <div className="card">
          <div className="card-title" style={{ marginBottom:12 }}>Today's Attendance</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12, textAlign:"center" }}>
            {[{ label:"Status", value:<StatusBadge status={attendanceToday.status} /> },
              { label:"Hours", value:<span style={{ fontWeight:700, fontSize:20 }}>{attendanceToday.totalHours.toFixed(1)}h</span> },
              { label:"Punches", value:<span style={{ fontWeight:700, fontSize:20 }}>{attendanceToday.logs.length}</span> }
            ].map(s => (
              <div key={s.label} style={{ padding:"10px 6px", background:"var(--bg)", borderRadius:"var(--radius-sm)" }}>
                <div style={{ marginBottom:4 }}>{s.value}</div>
                <div style={{ fontSize:11, color:"var(--muted)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Leave balance summary */}
        <div className="card">
          <div className="card-title" style={{ marginBottom:12 }}>Leave Balance</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10 }}>
            {[["Casual",leaveBalance.casual],["Sick",leaveBalance.sick],["Earned",leaveBalance.earned]].map(([l,v]) => (
              <div key={l as string} style={{ textAlign:"center", padding:"10px 6px", background:"var(--bg)", borderRadius:"var(--radius-sm)" }}>
                <div style={{ fontWeight:700, fontSize:20 }}>{v}</div>
                <div style={{ fontSize:11, color:"var(--muted)" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Language */}
        <div className="card">
          <div className="card-title" style={{ marginBottom:12 }}>Language / भाषा</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10 }}>
            {([["en","English"],["hi","हिंदी"],["pa","ਪੰਜਾਬੀ"]] as [Lang,string][]).map(([code,label]) => (
              <button key={code}
                onClick={() => setLang(code)}
                style={{ padding:"10px", border:`2px solid ${lang===code?"var(--brand)":"var(--border)"}`, borderRadius:"var(--radius-sm)", background:lang===code?"var(--brand-light)":"var(--surface)", color:lang===code?"var(--brand)":"var(--text)", fontWeight:600, cursor:"pointer", fontSize:13 }}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <nav className="mobile-bottom-nav">
        {[{icon:"today",label:"Today",path:"/worker/today"},{icon:"checklist",label:"Stations",path:"/worker/stations"},{icon:"beach_access",label:"Leave",path:"/worker/leave"},{icon:"person",label:"Profile",path:"/worker/profile"}].map(item=>(
          <div key={item.path} className={`mobile-nav-item ${window.location.pathname===item.path?"active":""}`} onClick={()=>navigate(item.path)}>
            <span className="material-icons-round">{item.icon}</span><span>{item.label}</span>
          </div>
        ))}
      </nav>
    </div>
  );
};
