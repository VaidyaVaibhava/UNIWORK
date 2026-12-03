import React, { useState } from "react";
import { useAppStore } from "../../store/appStore";
import { Sidebar } from "../../components/shared/Sidebar";
import { TopBar } from "../../components/shared/TopBar";
import { Avatar } from "../../components/shared/Avatar";
import { StatusBadge } from "../../components/shared/StatusBadge";
import { Modal } from "../../components/shared/Modal";
import { deptLabel, roleLabel, fmtDate } from "../../utils/helpers";

export const AdminStaff: React.FC = () => {
  const { allUsers } = useAppStore();
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("all");
  const [addModal, setAddModal] = useState(false);

  const filtered = allUsers.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.employeeId.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === "all" || u.department === deptFilter;
    return matchSearch && matchDept;
  });

  const depts = ["all","hostel_housekeeping","academic_housekeeping","mess","catering","inventory"];

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <TopBar title="Staff Management" />
        <div className="page-body">
          <div className="section-head">
            <div>
              <div className="section-title">Staff Directory</div>
              <div className="section-sub">{allUsers.filter(u=>u.status==="active").length} active · {allUsers.filter(u=>u.status==="inactive").length} inactive</div>
            </div>
            <div style={{ display:"flex", gap:10 }}>
              <button className="btn btn-outline"><span className="material-icons-round">upload</span> Import CSV</button>
              <button className="btn btn-primary" onClick={()=>setAddModal(true)}><span className="material-icons-round">person_add</span> Add Staff</button>
            </div>
          </div>

          {/* Filters */}
          <div style={{ display:"flex", gap:12, marginBottom:20, flexWrap:"wrap" }}>
            <div className="search-bar" style={{ flex:1, minWidth:200 }}>
              <span className="material-icons-round">search</span>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name or employee ID…" />
            </div>
            <select className="select" style={{ width:"auto" }} value={deptFilter} onChange={e=>setDeptFilter(e.target.value)}>
              {depts.map(d => <option key={d} value={d}>{d==="all"?"All Departments":deptLabel(d)}</option>)}
            </select>
          </div>

          <div className="table-wrap">
            <table>
              <thead><tr>
                <th>Staff Member</th><th>Employee ID</th><th>Department</th><th>Role</th><th>Joined</th><th>Status</th><th>Actions</th>
              </tr></thead>
              <tbody>
                {filtered.map(u => (
                  <tr key={u.id}>
                    <td><div style={{ display:"flex", alignItems:"center", gap:10 }}><Avatar name={u.name} size="sm" /><div><div style={{fontWeight:600}}>{u.name}</div><div style={{fontSize:12,color:"var(--muted)"}}>{u.phone}</div></div></div></td>
                    <td><code style={{ fontSize:13 }}>{u.employeeId}</code></td>
                    <td><span style={{ fontSize:13 }}>{deptLabel(u.department)}</span></td>
                    <td><span className="badge badge-blue">{roleLabel(u.role)}</span></td>
                    <td style={{ fontSize:13, color:"var(--text2)" }}>{fmtDate(u.joiningDate)}</td>
                    <td><StatusBadge status={u.status==="active"?"present":"absent"} label={u.status==="active"?"Active":"Inactive"} /></td>
                    <td>
                      <div style={{ display:"flex", gap:6 }}>
                        <button className="btn btn-xs btn-outline"><span className="material-icons-round">edit</span></button>
                        <button className="btn btn-xs btn-outline"><span className="material-icons-round">block</span></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <Modal open={addModal} title="Add New Staff Member" onClose={()=>setAddModal(false)}
          footer={<><button className="btn btn-outline" onClick={()=>setAddModal(false)}>Cancel</button><button className="btn btn-primary">Add Staff</button></>}
          wide>
          <div className="form-row">
            <div className="field"><label>Full Name *</label><input className="input" placeholder="e.g. Ramesh Kumar" /></div>
            <div className="field"><label>Employee ID *</label><input className="input" placeholder="e.g. EMP007" /></div>
          </div>
          <div className="form-row">
            <div className="field"><label>Phone *</label><input className="input" placeholder="+91 98765 43210" /></div>
            <div className="field"><label>Department *</label>
              <select className="select">
                {["hostel_housekeeping","academic_housekeeping","mess","catering","inventory"].map(d=><option key={d} value={d}>{deptLabel(d)}</option>)}
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="field"><label>Role *</label>
              <select className="select">
                {["worker","store_staff","supervisor"].map(r=><option key={r} value={r}>{roleLabel(r)}</option>)}
              </select>
            </div>
            <div className="field"><label>Joining Date *</label><input type="date" className="input" /></div>
          </div>
          <div className="field"><label>Supervisor</label><select className="select"><option>— None —</option></select></div>
        </Modal>
      </div>
    </div>
  );
};
