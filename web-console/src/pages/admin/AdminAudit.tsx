import React from "react";
import { Sidebar } from "../../components/shared/Sidebar";
import { TopBar } from "../../components/shared/TopBar";
import { fmtTime } from "../../utils/helpers";

const logs = [
  { id:"a1", actor:"Priya Sharma", action:"Approved leave request", entity:"LeaveRequest", entityId:"lr3", timestamp:new Date().toISOString() },
  { id:"a2", actor:"Vikram Singh", action:"Added new staff member", entity:"User", entityId:"u6", timestamp:new Date(Date.now()-3600000).toISOString() },
  { id:"a3", actor:"Priya Sharma", action:"Regularized attendance", entity:"AttendanceLog", entityId:"al-prev", timestamp:new Date(Date.now()-7200000).toISOString() },
  { id:"a4", actor:"Vikram Singh", action:"Exported payroll report", entity:"Report", entityId:"nov-2026", timestamp:new Date(Date.now()-86400000).toISOString() },
  { id:"a5", actor:"Ramesh Kumar", action:"Submitted leave request", entity:"LeaveRequest", entityId:"lr4", timestamp:new Date(Date.now()-172800000).toISOString() },
];

const actionIcon: Record<string,string> = { leave:"beach_access", staff:"person_add", attendance:"schedule", report:"assessment", task:"task_alt" };
const iconFor = (action: string) => Object.keys(actionIcon).find(k => action.toLowerCase().includes(k)) ? actionIcon[Object.keys(actionIcon).find(k => action.toLowerCase().includes(k))!] : "history";

export const AdminAudit: React.FC = () => (
  <div className="app-shell">
    <Sidebar />
    <div className="main-content">
      <TopBar title="Audit Log" />
      <div className="page-body">
        <div className="card">
          <div className="card-header">
            <div className="card-title">System Audit Trail</div>
            <button className="btn btn-sm btn-outline"><span className="material-icons-round">download</span> Export Log</button>
          </div>
          {logs.map(log => (
            <div key={log.id} className="list-item">
              <div className="list-item-icon" style={{ background:"var(--blue-light)" }}>
                <span className="material-icons-round" style={{ color:"var(--blue)" }}>{iconFor(log.action)}</span>
              </div>
              <div className="list-item-body">
                <div className="list-item-title"><strong>{log.actor}</strong> · {log.action}</div>
                <div className="list-item-sub">{log.entity} #{log.entityId} · {fmtTime(log.timestamp)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);
