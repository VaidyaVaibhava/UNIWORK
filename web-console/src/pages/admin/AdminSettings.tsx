import React, { useState } from "react";
import { Sidebar } from "../../components/shared/Sidebar";
import { TopBar } from "../../components/shared/TopBar";

export const AdminSettings: React.FC = () => {
  const [settings, setSettings] = useState({
    selfieRequired: true, gpsRequired: true, offlineSync: true, otpExpiry: 10,
    gpsToleranceM: 100, deviceTimeTolerance: 5, dataRetentionYears: 3,
    anomalyZonePunches: 3, anomalyFastCompletion: 5,
    emailReports: true, emailFrequency: "monthly",
  });
  const toggle = (k: string) => setSettings(p => ({ ...p, [k]: !(p as any)[k] }));

  const Section = ({ title, children }: any) => (
    <div className="card" style={{ marginBottom:16 }}>
      <div className="card-title" style={{ marginBottom:16 }}>{title}</div>
      {children}
    </div>
  );

  const Toggle = ({ label, sub, k }: { label:string; sub?:string; k:string }) => (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 0", borderBottom:"1px solid var(--border)" }}>
      <div><div style={{ fontSize:14, fontWeight:500 }}>{label}</div>{sub&&<div style={{ fontSize:12, color:"var(--muted)" }}>{sub}</div>}</div>
      <div onClick={()=>toggle(k)} style={{ width:44, height:24, borderRadius:12, background:(settings as any)[k]?"var(--green)":"var(--border)", cursor:"pointer", position:"relative", transition:"background .2s" }}>
        <div style={{ width:18, height:18, borderRadius:"50%", background:"#fff", position:"absolute", top:3, left:(settings as any)[k]?23:3, transition:"left .2s", boxShadow:"0 1px 3px rgba(0,0,0,.2)" }} />
      </div>
    </div>
  );

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <TopBar title="System Settings" />
        <div className="page-body">
          <div style={{ maxWidth:720 }}>
            <Section title="Attendance Rules">
              <Toggle label="Require selfie on punch" sub="Workers must take a selfie when punching in/out" k="selfieRequired" />
              <Toggle label="Require GPS on punch" sub="Validate location against geo-fence" k="gpsRequired" />
              <Toggle label="Allow offline punch sync" sub="Queue punches when offline, sync when connected" k="offlineSync" />
              <div style={{ padding:"10px 0", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <div><div style={{ fontSize:14, fontWeight:500 }}>GPS tolerance (metres)</div><div style={{ fontSize:12, color:"var(--muted)" }}>Radius for geo-fence validation</div></div>
                <input type="number" className="input" style={{ width:80 }} value={settings.gpsToleranceM} onChange={e=>setSettings(p=>({...p,gpsToleranceM:+e.target.value}))} />
              </div>
            </Section>

            <Section title="Anomaly Detection">
              <div style={{ padding:"10px 0", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <div><div style={{ fontSize:14, fontWeight:500 }}>Flag after N out-of-zone punches</div></div>
                <input type="number" className="input" style={{ width:80 }} value={settings.anomalyZonePunches} onChange={e=>setSettings(p=>({...p,anomalyZonePunches:+e.target.value}))} />
              </div>
              <div style={{ padding:"10px 0", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <div><div style={{ fontSize:14, fontWeight:500 }}>Fast completion threshold (mins)</div><div style={{ fontSize:12, color:"var(--muted)" }}>Flag rooms completed faster than this</div></div>
                <input type="number" className="input" style={{ width:80 }} value={settings.anomalyFastCompletion} onChange={e=>setSettings(p=>({...p,anomalyFastCompletion:+e.target.value}))} />
              </div>
            </Section>

            <Section title="Data & Reports">
              <Toggle label="Scheduled email reports" sub="Send monthly reports to admin email" k="emailReports" />
              <div style={{ padding:"10px 0", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <div><div style={{ fontSize:14, fontWeight:500 }}>Data retention period (years)</div></div>
                <input type="number" className="input" style={{ width:80 }} value={settings.dataRetentionYears} onChange={e=>setSettings(p=>({...p,dataRetentionYears:+e.target.value}))} />
              </div>
            </Section>

            <div style={{ display:"flex", justifyContent:"flex-end", gap:10 }}>
              <button className="btn btn-outline">Reset to Defaults</button>
              <button className="btn btn-primary"><span className="material-icons-round">save</span> Save Settings</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
