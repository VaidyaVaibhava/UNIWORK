import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../../store/appStore";
import { StatusBadge } from "../../components/shared/StatusBadge";
import { Modal } from "../../components/shared/Modal";
import { leaveLabel, fmtDateShort } from "../../utils/helpers";
import { LeaveType } from "../../types";

const LEAVE_TYPES: LeaveType[] = ["casual","sick","earned","unpaid","comp_off","emergency","maternity_paternity"];

export const WorkerLeave: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, leaveBalance, leaveRequests, applyLeave } = useAppStore();
  const myReqs = leaveRequests.filter(r => r.userId === currentUser.id).sort((a,b) => b.appliedAt.localeCompare(a.appliedAt));
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ type:"casual" as LeaveType, startDate:"", endDate:"", halfDay:false, reason:"" });

  const balanceEntries: { key: keyof typeof leaveBalance; label: string }[] = [
    { key:"casual", label:"Casual" }, { key:"sick", label:"Sick" }, { key:"earned", label:"Earned" },
    { key:"comp_off", label:"Comp Off" }, { key:"emergency", label:"Emergency" },
  ];

  return (
    <div className="mobile-shell">
      <div className="mobile-topbar">
        <div className="mobile-topbar-row">
          <button className="icon-btn" onClick={() => navigate("/worker/today")}><span className="material-icons-round">arrow_back</span></button>
          <span style={{ fontWeight:700, fontSize:17 }}>Leave Management</span>
          <button className="btn btn-sm btn-primary" onClick={() => setModal(true)}>+ Apply</button>
        </div>
      </div>

      <div className="mobile-scroll">
        {/* Balance */}
        <div className="card">
          <div className="card-title" style={{ marginBottom:12 }}>Leave Balance</div>
          <div className="leave-balance-row">
            {balanceEntries.map(e => (
              <div key={e.key} className="leave-balance-chip">
                <div className="lbc-type">{e.label}</div>
                <div className="lbc-days">{leaveBalance[e.key as keyof typeof leaveBalance]}</div>
                <div className="lbc-label">days left</div>
              </div>
            ))}
          </div>
        </div>

        {/* History */}
        <div className="card">
          <div className="card-title" style={{ marginBottom:12 }}>Leave History</div>
          {myReqs.length === 0 && <div style={{ textAlign:"center", color:"var(--muted)", padding:"24px 0", fontSize:14 }}>No leave requests yet</div>}
          {myReqs.map(req => (
            <div key={req.id} className="list-item">
              <div className="list-item-icon" style={{ background:"var(--blue-light)" }}>
                <span className="material-icons-round" style={{ color:"var(--blue)" }}>beach_access</span>
              </div>
              <div className="list-item-body">
                <div className="list-item-title">{leaveLabel(req.type)}</div>
                <div className="list-item-sub">
                  {fmtDateShort(req.startDate)}{req.startDate !== req.endDate ? ` – ${fmtDateShort(req.endDate)}` : ""}
                  {req.halfDay ? " (Half day)" : ""} · {req.reason}
                </div>
              </div>
              <StatusBadge status={req.status} />
            </div>
          ))}
        </div>
      </div>

      <Modal open={modal} title="Apply for Leave" onClose={() => setModal(false)}
        footer={<>
          <button className="btn btn-outline" onClick={() => setModal(false)}>Cancel</button>
          <button className="btn btn-primary"
            disabled={!form.startDate || !form.endDate || !form.reason.trim()}
            onClick={() => {
              applyLeave({ userId:currentUser.id, userName:currentUser.name, ...form, supervisorId:currentUser.supervisorId });
              setModal(false);
              setForm({ type:"casual", startDate:"", endDate:"", halfDay:false, reason:"" });
            }}>Submit Request</button>
        </>}>
        <div className="field"><label>Leave Type</label>
          <select className="select" value={form.type} onChange={e=>setForm(p=>({...p,type:e.target.value as LeaveType}))}>
            {LEAVE_TYPES.map(t => <option key={t} value={t}>{leaveLabel(t)}</option>)}
          </select>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
          <div className="field"><label>From</label><input type="date" className="input" value={form.startDate} onChange={e=>setForm(p=>({...p,startDate:e.target.value,endDate:p.endDate||e.target.value}))} /></div>
          <div className="field"><label>To</label><input type="date" className="input" value={form.endDate} onChange={e=>setForm(p=>({...p,endDate:e.target.value}))} /></div>
        </div>
        <div className="field">
          <label style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer" }}>
            <input type="checkbox" checked={form.halfDay} onChange={e=>setForm(p=>({...p,halfDay:e.target.checked}))} />
            Half day leave
          </label>
        </div>
        <div className="field"><label>Reason *</label>
          <textarea className="textarea" value={form.reason} onChange={e=>setForm(p=>({...p,reason:e.target.value}))} rows={3} placeholder="Reason for leave…" />
        </div>
        <div style={{ background:"var(--amber-light)", borderRadius:"var(--radius-sm)", padding:"10px 14px", fontSize:13, color:"var(--amber)", display:"flex", gap:8 }}>
          <span className="material-icons-round" style={{fontSize:16}}>info</span>
          Balance: {leaveBalance[form.type as keyof typeof leaveBalance] ?? "—"} days available for {leaveLabel(form.type)}
        </div>
      </Modal>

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
