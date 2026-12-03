import React, { useState } from "react";
import { useAppStore } from "../../store/appStore";
import { Sidebar } from "../../components/shared/Sidebar";
import { TopBar } from "../../components/shared/TopBar";
import { StatusBadge } from "../../components/shared/StatusBadge";
import { narrateReport } from "../../utils/gemini";

type ReportType = "attendance" | "coverage" | "leave" | "payroll";

const mockAttendance = [
  { name:"Ramesh Kumar", dept:"Mess", present:22, absent:1, leave:1, late:2, hours:176 },
  { name:"Suresh Patel", dept:"Hostel H/K", present:20, absent:2, leave:2, late:1, hours:160 },
  { name:"Anita Devi", dept:"Academic H/K", present:21, absent:1, leave:2, late:0, hours:168 },
  { name:"Mohan Lal", dept:"Inventory", present:23, absent:0, leave:1, late:3, hours:184 },
  { name:"Kavita Rani", dept:"Mess", present:19, absent:2, leave:3, late:4, hours:152 },
  { name:"Deepak Verma", dept:"Catering", present:18, absent:3, leave:3, late:2, hours:144 },
];

export const AdminReports: React.FC = () => {
  const { dashboardStats: s, leaveRequests } = useAppStore();
  const [activeReport, setActiveReport] = useState<ReportType>("attendance");
  const [narration, setNarration] = useState("");
  const [narrating, setNarrating] = useState(false);
  const [month] = useState("December 2026");

  const handleNarrate = async () => {
    setNarrating(true);
    let data = "";
    if (activeReport === "attendance") {
      data = mockAttendance.map(r => `${r.name} (${r.dept}): Present=${r.present}, Absent=${r.absent}, Leave=${r.leave}, Late=${r.late}, Hours=${r.hours}`).join("\n");
    } else if (activeReport === "coverage") {
      data = `Total locations assigned: ${s.locationsAssigned}\nCompleted: ${s.locationsDone}\nMissed: ${s.locationsMissed}\nCoverage rate: ${s.coveragePercent}%\nOpen issues: ${s.openIssues}`;
    } else if (activeReport === "leave") {
      data = leaveRequests.map(r => `${r.userName}: ${r.type} leave ${r.startDate} to ${r.endDate}, status=${r.status}`).join("\n");
    } else {
      data = mockAttendance.map(r => `${r.name}: Payable days=${r.present+r.leave}, OT hours=0, Leave deductions=${r.absent}, Total hours=${r.hours}`).join("\n");
    }
    try {
      const r = await narrateReport(activeReport, `Month: ${month}\n${data}`);
      setNarration(r);
    } catch { setNarration("Could not generate narration. Please try again."); }
    finally { setNarrating(false); }
  };

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <TopBar title="Reports & Analytics" />
        <div className="page-body">
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20 }}>
            <div className="tab-bar" style={{ marginBottom:0 }}>
              {(["attendance","coverage","leave","payroll"] as ReportType[]).map(t => (
                <div key={t} className={`tab ${activeReport===t?"active":""}`}
                  onClick={() => { setActiveReport(t); setNarration(""); }}
                  style={{ textTransform:"capitalize" }}>{t}</div>
              ))}
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <button className="btn btn-outline"><span className="material-icons-round">download</span> Export CSV</button>
              <button className="btn btn-outline"><span className="material-icons-round">picture_as_pdf</span> PDF</button>
            </div>
          </div>

          {/* AI Narration Banner */}
          <div style={{ background:"linear-gradient(135deg,#f8f0ff,#e8f0fe)", border:"1.5px solid var(--border)", borderRadius:"var(--radius)", padding:"16px 20px", marginBottom:20, display:"flex", alignItems:narration?"flex-start":"center", gap:14, flexDirection:narration?"column":"row" }}>
            {!narration ? (
              <>
                <span className="material-icons-round" style={{ color:"var(--purple)", fontSize:28 }}>auto_awesome</span>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:600 }}>AI Report Narration</div>
                  <div style={{ fontSize:13, color:"var(--text2)" }}>Let Gemini write a plain-English summary of this report with insights and recommendations</div>
                </div>
                <button className="btn btn-primary" onClick={handleNarrate} disabled={narrating}>
                  <span className="material-icons-round">auto_awesome</span>
                  {narrating ? "Generating…" : "Explain This Report"}
                </button>
              </>
            ) : (
              <>
                <div style={{ display:"flex", alignItems:"center", gap:10, width:"100%" }}>
                  <span className="material-icons-round" style={{ color:"var(--purple)" }}>auto_awesome</span>
                  <div style={{ fontWeight:600 }}>AI Summary — {month} {activeReport.charAt(0).toUpperCase()+activeReport.slice(1)} Report</div>
                  <button className="btn btn-xs btn-ghost" style={{ marginLeft:"auto" }} onClick={() => setNarration("")}>Dismiss</button>
                  <button className="btn btn-xs btn-outline" onClick={handleNarrate} disabled={narrating}>Regenerate</button>
                </div>
                <div style={{ fontSize:14, lineHeight:1.7, color:"var(--text)", whiteSpace:"pre-wrap", width:"100%" }}>{narration}</div>
              </>
            )}
          </div>

          {/* Report content */}
          {activeReport === "attendance" && (
            <div className="card">
              <div className="card-header">
                <div className="card-title">Attendance Report — {month}</div>
                <select className="select" style={{ width:"auto" }}><option>All Departments</option></select>
              </div>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Worker</th><th>Department</th><th>Present</th><th>Absent</th><th>Leave</th><th>Late</th><th>Total Hours</th></tr></thead>
                  <tbody>
                    {mockAttendance.map(r => (
                      <tr key={r.name}>
                        <td style={{ fontWeight:500 }}>{r.name}</td>
                        <td style={{ fontSize:13, color:"var(--text2)" }}>{r.dept}</td>
                        <td><span className="badge badge-green">{r.present}</span></td>
                        <td><span className="badge badge-red">{r.absent}</span></td>
                        <td><span className="badge badge-blue">{r.leave}</span></td>
                        <td><span className="badge badge-amber">{r.late}</span></td>
                        <td style={{ fontWeight:600 }}>{r.hours}h</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeReport === "coverage" && (
            <div className="card">
              <div className="card-header"><div className="card-title">Coverage Report — Today</div></div>
              <div className="grid-3" style={{ marginBottom:16 }}>
                {[{ l:"Assigned",v:s.locationsAssigned,c:"var(--blue)" },{ l:"Done",v:s.locationsDone,c:"var(--green)" },{ l:"Missed",v:s.locationsMissed,c:"var(--red)" }].map(x=>(
                  <div key={x.l} style={{ textAlign:"center", padding:16, background:"var(--bg)", borderRadius:"var(--radius-sm)" }}>
                    <div style={{ fontSize:32, fontWeight:700, color:x.c }}>{x.v}</div>
                    <div style={{ fontSize:13, color:"var(--text2)" }}>{x.l}</div>
                  </div>
                ))}
              </div>
              <div className="progress-bar" style={{ height:12, marginBottom:12 }}>
                <div className="progress-fill" style={{ width:`${s.coveragePercent}%`, background:s.coveragePercent>=80?"var(--green)":"var(--amber)" }} />
              </div>
              <div style={{ textAlign:"center", fontWeight:700, fontSize:20, color:s.coveragePercent>=80?"var(--green)":"var(--amber)" }}>{s.coveragePercent}% Coverage</div>
            </div>
          )}

          {activeReport === "leave" && (
            <div className="card">
              <div className="card-header"><div className="card-title">Leave Report — {month}</div></div>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Worker</th><th>Type</th><th>Dates</th><th>Reason</th><th>Status</th></tr></thead>
                  <tbody>
                    {leaveRequests.map(r => (
                      <tr key={r.id}>
                        <td style={{ fontWeight:500 }}>{r.userName}</td>
                        <td style={{ fontSize:13 }}>{r.type.replace("_"," ")}</td>
                        <td style={{ fontSize:13 }}>{r.startDate}{r.startDate!==r.endDate?` – ${r.endDate}`:""}</td>
                        <td style={{ fontSize:13, color:"var(--text2)" }}>{r.reason}</td>
                        <td><StatusBadge status={r.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeReport === "payroll" && (
            <div className="card">
              <div className="card-header">
                <div className="card-title">Payroll Export — {month}</div>
                <button className="btn btn-primary"><span className="material-icons-round">download</span> Export for Payroll</button>
              </div>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Worker</th><th>Payable Days</th><th>OT Hours</th><th>Leave Deductions</th><th>Total Hours</th><th>Status</th></tr></thead>
                  <tbody>
                    {mockAttendance.map(r => (
                      <tr key={r.name}>
                        <td style={{ fontWeight:500 }}>{r.name}</td>
                        <td>{r.present + r.leave}</td>
                        <td>0</td>
                        <td>{r.absent}</td>
                        <td style={{ fontWeight:600 }}>{r.hours}h</td>
                        <td><StatusBadge status="done" label="Ready" /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

