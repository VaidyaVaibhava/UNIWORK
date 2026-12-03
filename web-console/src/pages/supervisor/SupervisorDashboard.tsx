import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../../store/appStore";
import { Sidebar } from "../../components/shared/Sidebar";
import { TopBar } from "../../components/shared/TopBar";
import { StatusBadge } from "../../components/shared/StatusBadge";
import { Avatar } from "../../components/shared/Avatar";
import { generateShiftSummary } from "../../utils/gemini";
import { roleLabel, deptLabel } from "../../utils/helpers";

export const SupervisorDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { dashboardStats, allUsers, workRecords, issues } = useAppStore();
  const [summary, setSummary] = useState("");
  const [summaryLoading, setSummaryLoading] = useState(false);
  const s = dashboardStats;

  const teamMembers = allUsers.filter(u => u.role === "worker" || u.role === "store_staff");

  const handleGenerateSummary = async () => {
    setSummaryLoading(true);
    const ctx = `
Team size: ${teamMembers.length} workers
Present today: ${s.presentToday}, Absent: ${s.absentToday}, On Leave: ${s.onLeaveToday}
Coverage: ${s.coveragePercent}% (${s.locationsDone} of ${s.locationsAssigned} locations done, ${s.locationsMissed} missed)
Open issues: ${s.openIssues}
Pending leave requests: ${s.pendingLeaveRequests}
Pending regularizations: ${s.pendingRegularizations}
Work records: ${workRecords.filter(w=>w.status==="done").length} done, ${workRecords.filter(w=>w.status==="pending").length} still pending
Recent issues: ${issues.slice(0,3).map(i=>i.category+" at "+i.locationName).join("; ")}
`;
    try {
      const r = await generateShiftSummary(ctx);
      setSummary(r);
    } catch { setSummary("Could not generate summary. Please try again."); }
    finally { setSummaryLoading(false); }
  };

  const statCards = [
    { icon:"groups", label:"Total Staff", value:s.totalStaff, color:"var(--blue)", bg:"var(--blue-light)" },
    { icon:"how_to_reg", label:"Present Today", value:s.presentToday, color:"var(--green)", bg:"var(--green-light)" },
    { icon:"person_off", label:"Absent", value:s.absentToday, color:"var(--red)", bg:"var(--red-light)" },
    { icon:"beach_access", label:"On Leave", value:s.onLeaveToday, color:"var(--purple)", bg:"var(--purple-light)" },
    { icon:"map", label:"Coverage", value:`${s.coveragePercent}%`, color:"var(--blue)", bg:"var(--blue-light)" },
    { icon:"pending_actions", label:"Pending Approvals", value:s.pendingLeaveRequests + s.pendingRegularizations, color:"var(--amber)", bg:"var(--amber-light)" },
    { icon:"error_outline", label:"Open Issues", value:s.openIssues, color:"var(--red)", bg:"var(--red-light)" },
    { icon:"cancel", label:"Missed Locations", value:s.locationsMissed, color:"var(--red)", bg:"var(--red-light)" },
  ];

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <TopBar title="Supervisor Dashboard" />
        <div className="page-body">
          {/* Stats */}
          <div className="grid-4" style={{ marginBottom:24 }}>
            {statCards.map(c => (
              <div key={c.label} className="stat-card">
                <div className="stat-icon" style={{ background:c.bg }}>
                  <span className="material-icons-round" style={{ color:c.color }}>{c.icon}</span>
                </div>
                <div className="stat-value">{c.value}</div>
                <div className="stat-label">{c.label}</div>
              </div>
            ))}
          </div>

          <div className="grid-2" style={{ marginBottom:24 }}>
            {/* Coverage by location */}
            <div className="card">
              <div className="card-header">
                <div className="card-title">Coverage by Area</div>
                <button className="btn btn-sm btn-outline" onClick={() => navigate("/supervisor/coverage")}>View All</button>
              </div>
              <div className="progress-bar" style={{ marginBottom:16 }}>
                <div className="progress-fill" style={{ width:`${s.coveragePercent}%`, background:s.coveragePercent>=80?"var(--green)":s.coveragePercent>=50?"var(--amber)":"var(--red)" }} />
              </div>
              {[
                { name:"Central Mess", done:4, total:6 },
                { name:"Hostel Block A", done:12, total:15 },
                { name:"Academic Block B", done:0, total:3 },
              ].map(loc => (
                <div key={loc.name} className="coverage-row">
                  <div className="coverage-name">{loc.name}</div>
                  <div className="coverage-bar">
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width:`${(loc.done/loc.total)*100}%`, background:loc.done===loc.total?"var(--green)":loc.done>0?"var(--amber)":"var(--red)" }} />
                    </div>
                  </div>
                  <div className="coverage-pct" style={{ color:loc.done===loc.total?"var(--green)":loc.done>0?"var(--amber)":"var(--red)" }}>{loc.done}/{loc.total}</div>
                </div>
              ))}
            </div>

            {/* AI Shift Summary */}
            <div className="card">
              <div className="card-header">
                <div>
                  <div className="card-title">AI Shift Summary</div>
                  <div className="card-sub">Powered by Gemini</div>
                </div>
                <button className="btn btn-sm btn-primary" onClick={handleGenerateSummary} disabled={summaryLoading}>
                  <span className="material-icons-round">auto_awesome</span>
                  {summaryLoading ? "Generating…" : "Generate"}
                </button>
              </div>
              {summary ? (
                <div style={{ fontSize:14, lineHeight:1.7, color:"var(--text)", background:"var(--bg)", borderRadius:"var(--radius-sm)", padding:"14px 16px", whiteSpace:"pre-wrap" }}>
                  {summary}
                </div>
              ) : (
                <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:10, padding:"24px", color:"var(--muted)", textAlign:"center" }}>
                  <span className="material-icons-round" style={{ fontSize:40, opacity:.3 }}>auto_awesome</span>
                  <div style={{ fontSize:14 }}>Click Generate to get an AI-written summary of today's shift</div>
                </div>
              )}
            </div>
          </div>

          {/* Team status table */}
          <div className="card">
            <div className="card-header">
              <div className="card-title">Team Status Today</div>
              <button className="btn btn-sm btn-outline" onClick={() => navigate("/supervisor/team")}>Manage Team</button>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr>
                  <th>Worker</th><th>Department</th><th>Status</th><th>Work Progress</th><th>Actions</th>
                </tr></thead>
                <tbody>
                  {teamMembers.map(u => {
                    const myWork = workRecords.filter(w => w.userId === u.id);
                    const done = myWork.filter(w => w.status === "done").length;
                    return (
                      <tr key={u.id} className="staff-row">
                        <td><div style={{ display:"flex", alignItems:"center", gap:8 }}><Avatar name={u.name} size="sm" />{u.name}</div></td>
                        <td><span style={{ fontSize:13, color:"var(--text2)" }}>{deptLabel(u.department)}</span></td>
                        <td><StatusBadge status={u.id==="u1"||u.id==="u3"?"present":u.id==="u2"?"late":"absent"} /></td>
                        <td>
                          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                            <div className="progress-bar" style={{ width:80 }}>
                              <div className="progress-fill" style={{ width:myWork.length?`${(done/myWork.length)*100}%`:"0%", background:"var(--green)" }} />
                            </div>
                            <span style={{ fontSize:12, color:"var(--muted)" }}>{done}/{myWork.length || 0}</span>
                          </div>
                        </td>
                        <td>
                          <div className="action-row">
                            <button className="btn btn-xs btn-outline" onClick={() => navigate("/supervisor/approvals")}>Approve</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Open Issues */}
          {issues.filter(i=>i.status!=="resolved").length > 0 && (
            <div className="card" style={{ marginTop:24 }}>
              <div className="card-header">
                <div className="card-title">Open Issues</div>
                <span className="badge badge-red">{issues.filter(i=>i.status!=="resolved").length}</span>
              </div>
              {issues.filter(i=>i.status!=="resolved").map(issue => (
                <div key={issue.id} className="list-item">
                  <div className="list-item-icon" style={{ background:"var(--red-light)" }}>
                    <span className="material-icons-round" style={{ color:"var(--red)" }}>error_outline</span>
                  </div>
                  <div className="list-item-body">
                    <div className="list-item-title">{issue.locationName}</div>
                    <div className="list-item-sub">{issue.category.replace("_"," ")} · {issue.description}</div>
                  </div>
                  <StatusBadge status={issue.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

