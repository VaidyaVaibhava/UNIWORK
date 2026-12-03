import React, { useState } from "react";
import { useAppStore } from "../../store/appStore";
import { Sidebar } from "../../components/shared/Sidebar";
import { TopBar } from "../../components/shared/TopBar";

const typeIcon: Record<string,string> = {
  hostel:"apartment", campus:"school", block:"domain", floor:"layers",
  room:"bed", classroom:"menu_book", lab:"science", washroom:"wc",
  station:"restaurant", store:"inventory_2", corridor:"straighten", common_area:"groups",
};

export const AdminLocations: React.FC = () => {
  const [search, setSearch] = useState("");
  const allLocs = [
    {id:"l1",type:"hostel",name:"Hostel Block A",parent:"-"},{id:"l2",type:"floor",name:"Floor 1",parent:"Hostel Block A"},
    {id:"l3",type:"room",name:"Room 101",parent:"Floor 1"},{id:"l4",type:"washroom",name:"Washroom 1A",parent:"Floor 1"},
    {id:"l5",type:"campus",name:"Academic Block B",parent:"-"},{id:"l6",type:"classroom",name:"Class 201",parent:"Academic Block B"},
    {id:"l7",type:"lab",name:"Lab 301",parent:"Academic Block B"},{id:"l8",type:"station",name:"Central Mess Hall 1",parent:"-"},
    {id:"l9",type:"station",name:"Serving Counter 1",parent:"Central Mess Hall 1"},{id:"l10",type:"store",name:"Store Room B",parent:"-"},
  ];
  const filtered = allLocs.filter(l => l.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-content">
        <TopBar title="Locations & Geo-fences" />
        <div className="page-body">
          <div className="section-head">
            <div><div className="section-title">Location Hierarchy</div><div className="section-sub">{allLocs.length} locations configured</div></div>
            <div style={{ display:"flex", gap:10 }}>
              <button className="btn btn-outline"><span className="material-icons-round">upload</span> Import CSV</button>
              <button className="btn btn-primary"><span className="material-icons-round">add_location</span> Add Location</button>
            </div>
          </div>
          <div className="search-bar" style={{ marginBottom:16 }}>
            <span className="material-icons-round">search</span>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search locations…" />
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Name</th><th>Type</th><th>Parent</th><th>Geo-fence</th><th>QR Code</th><th>Actions</th></tr></thead>
              <tbody>
                {filtered.map(l => (
                  <tr key={l.id}>
                    <td><div style={{ display:"flex", alignItems:"center", gap:8 }}>
                      <span className="material-icons-round" style={{ fontSize:18, color:"var(--brand)" }}>{typeIcon[l.type]||"place"}</span>
                      <span style={{ fontWeight:500 }}>{l.name}</span>
                    </div></td>
                    <td><span className="badge badge-blue" style={{ textTransform:"capitalize" }}>{l.type.replace("_"," ")}</span></td>
                    <td style={{ fontSize:13, color:"var(--text2)" }}>{l.parent}</td>
                    <td><span className="badge badge-green"><span className="material-icons-round" style={{fontSize:12}}>check</span>Set</span></td>
                    <td><span className="badge badge-muted"><span className="material-icons-round" style={{fontSize:12}}>qr_code</span>Generated</span></td>
                    <td><div style={{ display:"flex", gap:6 }}>
                      <button className="btn btn-xs btn-outline"><span className="material-icons-round">edit</span></button>
                      <button className="btn btn-xs btn-outline"><span className="material-icons-round">qr_code</span></button>
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

