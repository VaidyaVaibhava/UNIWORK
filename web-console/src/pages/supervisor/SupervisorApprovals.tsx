import React, { useState } from "react";
import { useAppStore } from "../../store/appStore";
import { Sidebar } from "../../components/shared/Sidebar";
import { TopBar } from "../../components/shared/TopBar";
import { StatusBadge } from "../../components/shared/StatusBadge";
import { Avatar } from "../../components/shared/Avatar";
import { leaveLabel, fmtDateShort, fmtTime } from "../../utils/helpers";
import { Modal } from "../../components/shared/Modal";

export const SupervisorApprovals: React.FC = () => {
  const { leaveRequests, regularizationRequests, approveLeave, rejectLeave, approveRegularization, rejectRegularization } = useAppStore();
  const [tab, setTab] = useState<"leave"|"reg">("leave");
  const [rejectModal, setRejectModal] = useState<{type:"leave"|"reg";id:string}|null>(null);
  const [rejectNote, setRejectNote] = useState("");

  const pendingLeave = leaveRequests.filter(r => r.status === "pending");
  const pendingReg = regularizationRequests.filter(r => r.status === "pending");

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <TopBar title="Approvals" />
        <div className="page-body">
          <div className="tab-bar">
            <div className={`tab ${tab==="leave"?"active":""}`} onClick={()=>setTab("leave")}>
              Leave Requests {pendingLeave.length>0&&<span className="badge badge-red" style={{marginLeft:6}}>{pendingLeave.length}</span>}
            </div>
            <div className={`tab ${tab==="reg"?"active":""}`} onClick={()=>setTab("reg")}>
              Regularizations {pendingReg.length>0&&<span className="badge badge-amber" style={{marginLeft:6}}>{pendingReg.length}</span>}
            </div>
          </div>

          {tab === "leave" && (
            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
              {pendingLeave.length === 0 && <div className="empty-state"><span className="material-icons-round">beach_access</span><strong>No pending leave requests</strong></div>}
              {pendingLeave.map(req => (
                <div key={req.id} className="card">
                  <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
                    <Avatar name={req.userName} />
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:600, fontSize:15 }}>{req.userName}</div>
                      <div style={{ fontSize:13, color:"var(--muted)" }}>{leaveLabel(req.type)} · {fmtDateShort(req.startDate)}{req.startDate!==req.endDate?` – ${fmtDateShort(req.endDate)}`:""}{req.halfDay?" (Half day)":""}</div>
                    </div>
                    <StatusBadge status={req.status} />
                  </div>
                  <div style={{ background:"var(--bg)", borderRadius:"var(--radius-sm)", padding:"10px 14px", marginBottom:14, fontSize:14, color:"var(--text2)" }}>
                    <strong>Reason: </strong>{req.reason}
                  </div>
                  <div style={{ background:"var(--amber-light)", borderRadius:"var(--radius-sm)", padding:"8px 14px", marginBottom:14, fontSize:13, color:"var(--amber)", display:"flex", alignItems:"center", gap:6 }}>
                    <span className="material-icons-round" style={{fontSize:16}}>warning</span>
                    1 other team member already on leave on these dates. Coverage may drop to 83%.
                  </div>
                  <div style={{ display:"flex", gap:10 }}>
                    <button className="btn btn-success" style={{flex:1}} onClick={()=>approveLeave(req.id)}>
                      <span className="material-icons-round">check_circle</span> Approve
                    </button>
                    <button className="btn btn-danger" style={{flex:1}} onClick={()=>{setRejectModal({type:"leave",id:req.id});setRejectNote("");}}>
                      <span className="material-icons-round">cancel</span> Reject
                    </button>
                  </div>
                </div>
              ))}

              {/* Processed */}
              {leaveRequests.filter(r=>r.status!=="pending").length > 0 && (
                <>
                  <div style={{ fontSize:12, fontWeight:600, color:"var(--muted)", textTransform:"uppercase", letterSpacing:".06em", marginTop:8 }}>Recently Processed</div>
                  {leaveRequests.filter(r=>r.status!=="pending").map(req => (
                    <div key={req.id} className="card" style={{ opacity:.75 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                        <Avatar name={req.userName} size="sm" />
                        <div style={{ flex:1 }}>
                          <div style={{ fontWeight:600 }}>{req.userName}</div>
                          <div style={{ fontSize:12, color:"var(--muted)" }}>{leaveLabel(req.type)} · {fmtDateShort(req.startDate)}</div>
                        </div>
                        <StatusBadge status={req.status} />
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          )}

          {tab === "reg" && (
            <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
              {pendingReg.length === 0 && <div className="empty-state"><span className="material-icons-round">schedule</span><strong>No pending regularizations</strong></div>}
              {pendingReg.map(req => (
                <div key={req.id} className="card">
                  <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
                    <Avatar name={req.userName} />
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:600, fontSize:15 }}>{req.userName}</div>
                      <div style={{ fontSize:13, color:"var(--muted)" }}>Missed punch · {fmtDateShort(req.date)} · Submitted {fmtTime(req.submittedAt)}</div>
                    </div>
                    <StatusBadge status={req.status} />
                  </div>
                  <div style={{ background:"var(--bg)", borderRadius:"var(--radius-sm)", padding:"10px 14px", marginBottom:14, fontSize:14 }}>
                    <strong>Reason: </strong>{req.reason}
                  </div>
                  <div style={{ display:"flex", gap:10 }}>
                    <button className="btn btn-success" style={{flex:1}} onClick={()=>approveRegularization(req.id)}>
                      <span className="material-icons-round">check_circle</span> Approve
                    </button>
                    <button className="btn btn-danger" style={{flex:1}} onClick={()=>{setRejectModal({type:"reg",id:req.id});setRejectNote("");}}>
                      <span className="material-icons-round">cancel</span> Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <Modal open={!!rejectModal} title="Reject Reason" onClose={()=>setRejectModal(null)}
            footer={<>
              <button className="btn btn-outline" onClick={()=>setRejectModal(null)}>Cancel</button>
              <button className="btn btn-danger" onClick={()=>{
                if(!rejectModal) return;
                if(rejectModal.type==="leave") rejectLeave(rejectModal.id, rejectNote);
                else rejectRegularization(rejectModal.id);
                setRejectModal(null);
              }}>Confirm Reject</button>
            </>}>
            <div className="field"><label>Note (optional)</label>
              <textarea className="textarea" value={rejectNote} onChange={e=>setRejectNote(e.target.value)} rows={3} placeholder="Reason for rejection…" />
            </div>
          </Modal>
        </div>
      </div>
    </div>
  );
};
