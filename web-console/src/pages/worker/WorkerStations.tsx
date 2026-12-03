import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../../store/appStore";
import { StatusBadge } from "../../components/shared/StatusBadge";
import { Modal } from "../../components/shared/Modal";
import { classifyIssue } from "../../utils/gemini";

export const WorkerStations: React.FC = () => {
  const navigate = useNavigate();
  const { workRecords, markWorkDone, markWorkSkipped } = useAppStore();
  const [tab, setTab] = useState<"pending"|"done">("pending");
  const [expanded, setExpanded] = useState<string|null>(null);
  const [skipModal, setSkipModal] = useState<{id:string}|null>(null);
  const [skipReason, setSkipReason] = useState("locked");
  const [issueModal, setIssueModal] = useState<{id:string; name:string}|null>(null);
  const [issueDesc, setIssueDesc] = useState("");
  const [classifying, setClassifying] = useState(false);
  const [classResult, setClassResult] = useState<any>(null);

  const filtered = workRecords.filter(w => tab === "pending" ? w.status !== "done" : w.status === "done");

  const handleClassifyIssue = async () => {
    if (!issueDesc.trim()) return;
    setClassifying(true);
    try {
      const r = await classifyIssue(issueDesc);
      setClassResult(r);
    } catch { setClassResult(null); }
    finally { setClassifying(false); }
  };

  const sevColor: Record<string,string> = { low:"var(--green)", medium:"var(--amber)", high:"var(--red)", critical:"var(--red)" };

  return (
    <div className="mobile-shell">
      <div className="mobile-topbar">
        <div className="mobile-topbar-row">
          <button className="icon-btn" onClick={() => navigate("/worker/today")}>
            <span className="material-icons-round">arrow_back</span>
          </button>
          <span style={{ fontWeight: 700, fontSize: 17 }}>My Stations</span>
          <span style={{ fontSize: 13, color: "var(--muted)" }}>
            {workRecords.filter(w=>w.status==="done").length}/{workRecords.length} done
          </span>
        </div>
        {/* progress */}
        <div style={{ marginTop: 10 }}>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width:`${workRecords.length?(workRecords.filter(w=>w.status==="done").length/workRecords.length)*100:0}%`, background:"var(--green)" }} />
          </div>
        </div>
      </div>

      <div className="mobile-scroll">
        <div className="station-tabs">
          {(["pending","done"] as const).map(t2 => (
            <div key={t2} className={`station-tab ${tab===t2?"active":""}`} onClick={()=>setTab(t2)}>
              {t2 === "pending" ? `Pending (${workRecords.filter(w=>w.status!=="done").length})` : `Done (${workRecords.filter(w=>w.status==="done").length})`}
            </div>
          ))}
        </div>

        {filtered.map(w => (
          <div key={w.id} className="station-card">
            <div className="station-card-header" onClick={() => setExpanded(expanded===w.id?null:w.id)}>
              <div className="list-item-icon" style={{ background: w.status==="done"?"var(--green-light)":"var(--blue-light)" }}>
                <span className="material-icons-round" style={{ color: w.status==="done"?"var(--green)":"var(--blue)" }}>
                  {w.status==="done"?"check_circle":"radio_button_unchecked"}
                </span>
              </div>
              <div className="station-info">
                <div className="station-name">{w.locationName}</div>
                <div className="station-sub">{w.taskType} · {w.shift} shift{w.checklist?` · ${w.checklist.filter(c=>c.done).length}/${w.checklist.length} items`:""}</div>
              </div>
              <StatusBadge status={w.status} />
              <span className="material-icons-round" style={{ color:"var(--muted)", fontSize:20 }}>
                {expanded===w.id?"expand_less":"expand_more"}
              </span>
            </div>

            {expanded===w.id && w.status!=="done" && (
              <div className="station-card-body">
                {/* checklist */}
                {w.checklist && w.checklist.length > 0 && (
                  <div>
                    <div style={{ fontSize:12, fontWeight:600, color:"var(--muted)", marginBottom:6, textTransform:"uppercase" }}>Checklist</div>
                    {w.checklist.map(ci => (
                      <div key={ci.id} className="checklist-item">
                        <input type="checkbox" id={ci.id} checked={ci.done} readOnly />
                        <label htmlFor={ci.id}>{ci.label}</label>
                      </div>
                    ))}
                  </div>
                )}

                <div className="station-actions">
                  <button className="station-action-btn done" onClick={() => markWorkDone(w.id)}>
                    <span className="material-icons-round">check_circle</span> Mark Done
                  </button>
                  <button className="station-action-btn skip" onClick={() => setSkipModal({id:w.id})}>
                    <span className="material-icons-round">fast_forward</span> Skip
                  </button>
                </div>
                <button className="station-action-btn issue" style={{ width:"100%" }}
                  onClick={() => { setIssueModal({id:w.id, name:w.locationName}); setIssueDesc(""); setClassResult(null); }}>
                  <span className="material-icons-round">report_problem</span> Report Issue
                </button>
              </div>
            )}

            {expanded===w.id && w.status==="done" && (
              <div className="station-card-body">
                <div style={{ display:"flex", alignItems:"center", gap:8, color:"var(--green)", fontWeight:600, fontSize:14 }}>
                  <span className="material-icons-round">check_circle</span>
                  Completed {w.completedAt ? `at ${new Date(w.completedAt).toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"})}` : ""}
                </div>
                {w.notes && <div style={{ fontSize:13, color:"var(--text2)" }}>{w.notes}</div>}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Skip modal */}
      <Modal open={!!skipModal} title="Skip Reason" onClose={() => setSkipModal(null)}
        footer={<>
          <button className="btn btn-outline" onClick={() => setSkipModal(null)}>Cancel</button>
          <button className="btn btn-primary" onClick={() => { if(skipModal) markWorkSkipped(skipModal.id, skipReason); setSkipModal(null); }}>Confirm Skip</button>
        </>}>
        <div className="field">
          <label>Why are you skipping?</label>
          <select className="select" value={skipReason} onChange={e=>setSkipReason(e.target.value)}>
            <option value="locked">Room / Area Locked</option>
            <option value="occupied">Occupied</option>
            <option value="student_request">Student Request</option>
            <option value="other">Other</option>
          </select>
        </div>
      </Modal>

      {/* Issue + AI Classification modal */}
      <Modal open={!!issueModal} title={`Report Issue — ${issueModal?.name}`} onClose={() => { setIssueModal(null); setClassResult(null); }}
        footer={!classResult ? (
          <><button className="btn btn-outline" onClick={() => setIssueModal(null)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleClassifyIssue} disabled={!issueDesc.trim()||classifying}>
              <span className="material-icons-round">auto_awesome</span>
              {classifying ? "Classifying…" : "AI Classify & Submit"}
            </button></>
        ) : (
          <><button className="btn btn-outline" onClick={() => setClassResult(null)}>Edit</button>
            <button className="btn btn-success" onClick={() => { setIssueModal(null); setClassResult(null); }}>
              <span className="material-icons-round">send</span> Submit Issue
            </button></>
        )}>
        {!classResult ? (
          <div className="field">
            <label>Describe the problem (any language)</label>
            <textarea className="textarea" value={issueDesc} onChange={e=>setIssueDesc(e.target.value)}
              placeholder="e.g. Tap is dripping, टोंटी से पानी टपक रहा है, pipe leaking…" rows={4} />
            <div style={{ fontSize:12, color:"var(--muted)", display:"flex", alignItems:"center", gap:4 }}>
              <span className="material-icons-round" style={{fontSize:14}}>auto_awesome</span>
              Gemini will auto-classify category, severity, and routing
            </div>
          </div>
        ) : (
          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            <div style={{ background:"var(--green-light)", border:"1.5px solid var(--green)", borderRadius:"var(--radius)", padding:"14px 16px" }}>
              <div style={{ display:"flex", alignItems:"center", gap:6, color:"var(--green)", fontWeight:700, fontSize:14, marginBottom:10 }}>
                <span className="material-icons-round">auto_awesome</span> AI Classification Complete
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                {[["Category", classResult.category.replace("_"," ")], ["Severity", classResult.severity], ["Route To", classResult.routeTo]].map(([k,v]) => (
                  <div key={k} style={{ background:"var(--surface)", borderRadius:8, padding:"8px 12px" }}>
                    <div style={{ fontSize:11, color:"var(--muted)", fontWeight:600, textTransform:"uppercase" }}>{k}</div>
                    <div style={{ fontSize:14, fontWeight:600, color: k==="Severity"? sevColor[v as string] : "var(--text)", textTransform:"capitalize" }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop:10, fontSize:13, color:"var(--text2)", background:"var(--surface)", borderRadius:8, padding:"8px 12px" }}>
                <strong>Suggested:</strong> {classResult.suggestedAction}
              </div>
            </div>
          </div>
        )}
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
