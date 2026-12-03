import React from "react";
import { Sidebar } from "../../components/shared/Sidebar";
import { TopBar } from "../../components/shared/TopBar";

const shifts = [
  { id:"s1", dept:"Hostel Housekeeping", name:"Morning", start:"06:00", end:"14:00", grace:15, minH:7 },
  { id:"s2", dept:"Academic Housekeeping", name:"Pre-Class", start:"05:30", end:"08:30", grace:10, minH:2.5 },
  { id:"s3", dept:"Academic Housekeeping", name:"Post-Class", start:"16:00", end:"19:00", grace:10, minH:2.5 },
  { id:"s4", dept:"Mess", name:"Breakfast", start:"06:30", end:"10:00", grace:15, minH:3 },
  { id:"s5", dept:"Mess", name:"Lunch", start:"11:30", end:"14:30", grace:10, minH:2.5 },
  { id:"s6", dept:"Mess", name:"Dinner", start:"18:00", end:"22:00", grace:15, minH:3 },
  { id:"s7", dept:"Inventory", name:"Day", start:"09:00", end:"17:00", grace:15, minH:7 },
];

const holidays = [
  { date:"2026-12-25", name:"Christmas" }, { date:"2027-01-01", name:"New Year" },
  { date:"2026-11-15", name:"Diwali" }, { date:"2027-03-14", name:"Holi" },
];

export const AdminShifts: React.FC = () => (
  <div className="app-shell">
    <Sidebar />
    <div className="main-content">
      <TopBar title="Shifts & Policies" />
      <div className="page-body">
        <div className="grid-2" style={{ gap:24 }}>
          <div>
            <div className="section-head">
              <div className="section-title">Shift Definitions</div>
              <button className="btn btn-primary btn-sm"><span className="material-icons-round">add</span> Add Shift</button>
            </div>
            <div className="card">
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Dept</th><th>Shift</th><th>Time</th><th>Grace</th><th>Min Hours</th></tr></thead>
                  <tbody>
                    {shifts.map(s => (
                      <tr key={s.id}>
                        <td style={{ fontSize:12, color:"var(--text2)" }}>{s.dept}</td>
                        <td style={{ fontWeight:600 }}>{s.name}</td>
                        <td style={{ fontFamily:"monospace", fontSize:13 }}>{s.start} – {s.end}</td>
                        <td style={{ fontSize:13 }}>{s.grace} min</td>
                        <td style={{ fontSize:13 }}>{s.minH}h</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div>
            <div className="section-head">
              <div className="section-title">Holiday Calendar</div>
              <button className="btn btn-primary btn-sm"><span className="material-icons-round">add</span> Add Holiday</button>
            </div>
            <div className="card">
              {holidays.map(h => (
                <div key={h.date} className="list-item">
                  <div className="list-item-icon" style={{ background:"var(--amber-light)" }}>
                    <span className="material-icons-round" style={{ color:"var(--amber)" }}>event</span>
                  </div>
                  <div className="list-item-body">
                    <div className="list-item-title">{h.name}</div>
                    <div className="list-item-sub">{new Date(h.date).toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
