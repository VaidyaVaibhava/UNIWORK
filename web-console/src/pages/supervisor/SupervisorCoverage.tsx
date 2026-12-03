import React from "react";
import { useAppStore } from "../../store/appStore";
import { Sidebar } from "../../components/shared/Sidebar";
import { TopBar } from "../../components/shared/TopBar";
import { StatusBadge } from "../../components/shared/StatusBadge";

const coverageData = [
  { area:"Central Mess — Hall 1", assigned:6, done:4, missed:0, workers:["Ramesh Kumar","Kavita Rani"] },
  { area:"Hostel Block A — Floor 1", assigned:8, done:7, missed:1, workers:["Suresh Patel"] },
  { area:"Hostel Block A — Floor 2", assigned:7, done:5, missed:1, workers:["Suresh Patel"] },
  { area:"Academic Block B — Floor 1", assigned:3, done:0, missed:2, workers:["Anita Devi"] },
  { area:"Academic Block B — Floor 2", assigned:4, done:4, missed:0, workers:["Anita Devi"] },
  { area:"Store Room B", assigned:5, done:3, missed:0, workers:["Mohan Lal"] },
];

export const SupervisorCoverage: React.FC = () => {
  const { dashboardStats } = useAppStore();
  const s = dashboardStats;
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <TopBar title="Coverage Map" />
        <div className="page-body">
          <div className="grid-3" style={{ marginBottom:24 }}>
            {[
              { label:"Assigned", value:s.locationsAssigned, color:"var(--blue)" },
              { label:"Completed", value:s.locationsDone, color:"var(--green)" },
              { label:"Missed", value:s.locationsMissed, color:"var(--red)" },
            ].map(c => (
              <div key={c.label} className="stat-card">
                <div className="stat-value" style={{ color:c.color }}>{c.value}</div>
                <div className="stat-label">{c.label} Locations</div>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="card-header">
              <div className="card-title">Area-wise Breakdown</div>
              <span className="badge badge-blue">Today</span>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Area</th><th>Workers</th><th>Progress</th><th>Status</th></tr></thead>
                <tbody>
                  {coverageData.map(row => {
                    const pct = Math.round((row.done/row.assigned)*100);
                    const status = row.done===row.assigned?"done":row.done===0?"absent":"in_progress";
                    return (
                      <tr key={row.area}>
                        <td style={{ fontWeight:500 }}>{row.area}</td>
                        <td style={{ fontSize:13, color:"var(--text2)" }}>{row.workers.join(", ")}</td>
                        <td>
                          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                            <div className="progress-bar" style={{ width:100 }}>
                              <div className="progress-fill" style={{ width:`${pct}%`, background:pct===100?"var(--green)":pct>0?"var(--amber)":"var(--red)" }} />
                            </div>
                            <span style={{ fontSize:12, color:"var(--muted)", whiteSpace:"nowrap" }}>{row.done}/{row.assigned}</span>
                          </div>
                        </td>
                        <td><StatusBadge status={status} label={pct===100?"Complete":pct>0?"In Progress":"Not Started"} /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
