import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../../store/appStore";

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { setActiveRole } = useAppStore();
  const [phone, setPhone] = useState("+91 98765 43210");
  const [step, setStep] = useState<"phone"|"otp">("phone");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<"worker"|"supervisor"|"admin">("worker");

  const handleSendOtp = () => { setLoading(true); setTimeout(() => { setLoading(false); setStep("otp"); }, 800); };
  const handleVerify = () => {
    setLoading(true);
    setTimeout(() => {
      setActiveRole(role);
      navigate(`/${role}/${role==="worker"?"today":"dashboard"}`);
    }, 800);
  };

  return (
    <div style={{ minHeight:"100dvh", background:"linear-gradient(135deg,#1a73e8 0%,#0d47a1 100%)", display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
      <div style={{ background:"#fff", borderRadius:20, padding:36, width:"100%", maxWidth:420, boxShadow:"0 20px 60px rgba(0,0,0,.2)" }}>
        {/* Logo */}
        <div style={{ textAlign:"center", marginBottom:28 }}>
          <div style={{ width:64, height:64, background:"linear-gradient(135deg,#1a73e8,#7c4dff)", borderRadius:18, display:"inline-flex", alignItems:"center", justifyContent:"center", fontSize:32, color:"#fff", fontWeight:800, marginBottom:12 }}>U</div>
          <div style={{ fontSize:22, fontWeight:800, color:"#1a1a1a" }}>UniWork</div>
          <div style={{ fontSize:14, color:"var(--muted)", marginTop:4 }}>University Workforce Management</div>
        </div>

        {/* Demo role selector */}
        <div style={{ background:"#f8f9fa", borderRadius:12, padding:14, marginBottom:24 }}>
          <div style={{ fontSize:12, fontWeight:600, color:"var(--muted)", marginBottom:10, textTransform:"uppercase", letterSpacing:".06em" }}>Demo — Select your role</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8 }}>
            {(["worker","supervisor","admin"] as const).map(r => (
              <button key={r} onClick={()=>setRole(r)}
                style={{ padding:"10px 6px", border:`2px solid ${role===r?"var(--brand)":"var(--border)"}`, borderRadius:10, background:role===r?"var(--brand-light)":"#fff", color:role===r?"var(--brand)":"var(--text2)", fontWeight:600, cursor:"pointer", fontSize:12, textTransform:"capitalize" }}>
                {r === "worker" ? "👷 Worker" : r === "supervisor" ? "👩‍💼 Supervisor" : "🛡️ Admin"}
              </button>
            ))}
          </div>
        </div>

        {step === "phone" ? (
          <>
            <div className="field" style={{ marginBottom:16 }}>
              <label style={{ fontSize:13, fontWeight:600, color:"var(--text2)" }}>Mobile Number</label>
              <input className="input" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91 98765 43210" style={{ fontSize:16 }} />
            </div>
            <button className="btn btn-primary w-full" onClick={handleSendOtp} disabled={loading} style={{ width:"100%", justifyContent:"center", padding:14, fontSize:15 }}>
              {loading ? "Sending OTP…" : "Send OTP →"}
            </button>
          </>
        ) : (
          <>
            <div style={{ textAlign:"center", marginBottom:16 }}>
              <div style={{ fontSize:14, color:"var(--text2)" }}>OTP sent to <strong>{phone}</strong></div>
            </div>
            <div className="field" style={{ marginBottom:8 }}>
              <label style={{ fontSize:13, fontWeight:600, color:"var(--text2)" }}>Enter OTP</label>
              <input className="input" value={otp} onChange={e=>setOtp(e.target.value)} placeholder="Enter 6-digit OTP" maxLength={6} style={{ fontSize:24, letterSpacing:12, textAlign:"center" }} />
            </div>
            <div style={{ textAlign:"center", fontSize:13, color:"var(--muted)", marginBottom:16 }}>Dev mode: any OTP works</div>
            <button className="btn btn-primary" onClick={handleVerify} disabled={loading} style={{ width:"100%", justifyContent:"center", padding:14, fontSize:15 }}>
              {loading ? "Verifying…" : "Verify & Sign In ✓"}
            </button>
            <button className="btn btn-ghost" onClick={()=>setStep("phone")} style={{ width:"100%", marginTop:8, justifyContent:"center" }}>← Change Number</button>
          </>
        )}

        <div style={{ marginTop:20, fontSize:12, color:"var(--muted)", textAlign:"center" }}>
          By signing in you agree to the university's data policy.<br/>Location data is collected only during active shifts.
        </div>
      </div>
    </div>
  );
};
