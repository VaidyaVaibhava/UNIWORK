import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../../store/appStore";
import { StatusBadge } from "../../components/shared/StatusBadge";
import { Modal } from "../../components/shared/Modal";
import { priorityColor, fmtTime } from "../../utils/helpers";
import { Task } from "../../types";

export const WorkerTasks: React.FC = () => {
  const navigate = useNavigate();
  const { tasks, currentUser, completeTask, addTask } = useAppStore();
  const myTasks = tasks.filter(t => t.assignedTo === currentUser.id);
  const [addModal, setAddModal] = useState(false);
  const [doneModal, setDoneModal] = useState<Task|null>(null);
  const [note, setNote] = useState("");
  const [newTask, setNewTask] = useState({ title:"", description:"", priority:"normal" as Task["priority"] });

  const groups = [
    { label:"Urgent", items: myTasks.filter(t=>t.priority==="urgent"&&t.status!=="done"), color:"var(--red)" },
    { label:"In Progress", items: myTasks.filter(t=>t.status==="in_progress"), color:"var(--blue)" },
    { label:"Pending", items: myTasks.filter(t=>t.status==="pending"&&t.priority!=="urgent"), color:"var(--amber)" },
    { label:"Done Today", items: myTasks.filter(t=>t.status==="done"), color:"var(--green)" },
  ].filter(g => g.items.length > 0);

  return (
    <div className="mobile-shell">
      <div className="mobile-topbar">
        <div className="mobile-topbar-row">
          <button className="icon-btn" onClick={() => navigate("/worker/today")}><span className="material-icons-round">arrow_back</span></button>
          <span style={{ fontWeight:700, fontSize:17 }}>My Tasks</span>
          <button className="icon-btn" onClick={() => setAddModal(true)}><span className="material-icons-round">add</span></button>
        </div>
      </div>

      <div className="mobile-scroll">
        {groups.map(g => (
          <div key={g.label}>
            <div style={{ fontSize:12, fontWeight:700, color:g.color, textTransform:"uppercase", letterSpacing:".06em", marginBottom:8, display:"flex", alignItems:"center", gap:6 }}>
              <div style={{ width:8, height:8, borderRadius:"50%", background:g.color }} />{g.label} ({g.items.length})
            </div>
            {g.items.map(task => (
              <div key={task.id} className="card" style={{ marginBottom:10 }}>
                <div style={{ display:"flex", alignItems:"flex-start", gap:10 }}>
                  <div style={{ width:4, background:priorityColor(task.priority), borderRadius:4, alignSelf:"stretch", flexShrink:0 }} />
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontWeight:600, fontSize:15 }}>{task.title}</div>
                    {task.description && <div style={{ fontSize:13, color:"var(--text2)", marginTop:3 }}>{task.description}</div>}
                    <div style={{ display:"flex", gap:8, marginTop:8, flexWrap:"wrap", alignItems:"center" }}>
                      <StatusBadge status={task.status} />
                      {task.carriedOver && <span className="badge badge-purple"><span className="material-icons-round" style={{fontSize:12}}>replay</span> Carried over</span>}
                      {task.source === "supervisor" && <span className="badge badge-blue"><span className="material-icons-round" style={{fontSize:12}}>supervisor_account</span> Assigned</span>}
                      {task.locationName && <span style={{ fontSize:12, color:"var(--muted)", display:"flex", alignItems:"center", gap:3 }}><span className="material-icons-round" style={{fontSize:13}}>location_on</span>{task.locationName}</span>}
                    </div>
                    {task.completedAt && <div style={{ fontSize:11, color:"var(--muted)", marginTop:4 }}>Completed at {fmtTime(task.completedAt)}</div>}
                  </div>
                  {task.status !== "done" && (
                    <button className="btn btn-xs btn-success" onClick={() => { setDoneModal(task); setNote(""); }}>
                      <span className="material-icons-round">check</span> Done
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ))}

        {myTasks.length === 0 && (
          <div className="empty-state">
            <span className="material-icons-round">task_alt</span>
            <strong>All caught up!</strong>
            <p>No tasks assigned for today.</p>
          </div>
        )}
      </div>

      {/* Complete task modal */}
      <Modal open={!!doneModal} title={`Complete: ${doneModal?.title}`} onClose={() => setDoneModal(null)}
        footer={<>
          <button className="btn btn-outline" onClick={() => setDoneModal(null)}>Cancel</button>
          <button className="btn btn-success" onClick={() => { if(doneModal) completeTask(doneModal.id, note); setDoneModal(null); }}>
            <span className="material-icons-round">check_circle</span> Mark Complete
          </button>
        </>}>
        <div className="field">
          <label>Completion note (optional)</label>
          <textarea className="textarea" value={note} onChange={e=>setNote(e.target.value)} placeholder="Add any notes about this task…" rows={3} />
        </div>
      </Modal>

      {/* Add task modal */}
      <Modal open={addModal} title="Add Personal Task" onClose={() => setAddModal(false)}
        footer={<>
          <button className="btn btn-outline" onClick={() => setAddModal(false)}>Cancel</button>
          <button className="btn btn-primary" disabled={!newTask.title.trim()}
            onClick={() => {
              addTask({ ...newTask, assignedTo:currentUser.id, status:"pending", source:"self" });
              setAddModal(false); setNewTask({ title:"", description:"", priority:"normal" });
            }}>Add Task</button>
        </>}>
        <div className="field"><label>Task title *</label>
          <input className="input" value={newTask.title} onChange={e=>setNewTask(p=>({...p,title:e.target.value}))} placeholder="What needs to be done?" />
        </div>
        <div className="field"><label>Description</label>
          <textarea className="textarea" value={newTask.description} onChange={e=>setNewTask(p=>({...p,description:e.target.value}))} rows={2} />
        </div>
        <div className="field"><label>Priority</label>
          <select className="select" value={newTask.priority} onChange={e=>setNewTask(p=>({...p,priority:e.target.value as Task["priority"]}))}>
            <option value="low">Low</option><option value="normal">Normal</option><option value="urgent">Urgent</option>
          </select>
        </div>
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
