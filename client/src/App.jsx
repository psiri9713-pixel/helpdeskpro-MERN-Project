import {useEffect,useState} from "react";
        const API=import.meta.env.VITE_API_URL || "http://localhost:5000/api/helpdeskpro";
        const initial={"subject": "", "requester": "", "category": "", "priority": "", "status": "", "assignedTo": "", "description": "", "resolution": ""};
        export default function App(){
          const [rows,setRows]=useState([]),[form,setForm]=useState(initial),[edit,setEdit]=useState(""),[search,setSearch]=useState(""),[status,setStatus]=useState(""),[error,setError]=useState(""),[message,setMessage]=useState("");
          async function call(path="",opts={}){const r=await fetch(API+path,{...opts,headers:{"Content-Type":"application/json",...(opts.headers||{})}});const b=await r.json();if(!r.ok)throw Error(b.message||"Request failed");return b;}
          async function load(){try{setError("");const q=new URLSearchParams();if(search)q.set("search",search);if(status)q.set("status",status);setRows((await call("?"+q)).data);}catch(e){setError(e.message);}}
          useEffect(()=>{load();},[search,status]);
          function change(e){setForm({...form,[e.target.name]:e.target.value});}
          async function submit(e){e.preventDefault();try{const body=Object.fromEntries(Object.entries(form).filter(([,v])=>v!==""));await call(edit?"/"+edit:"",{method:edit?"PATCH":"POST",body:JSON.stringify(body)});setForm(initial);setEdit("");setMessage("Saved successfully");await load();}catch(e){setError(e.message);}}
          function startEdit(row){setEdit(row._id);setForm(Object.fromEntries(Object.keys(initial).map(k=>[k,row[k]?String(row[k]).slice(0,10):""])));}
          async function remove(id){if(!confirm("Delete this record?"))return;try{await call("/"+id,{method:"DELETE"});setMessage("Deleted successfully");load();}catch(e){setError(e.message);}}
          const counts=["Open", "In Progress", "Waiting for User", "Resolved", "Closed"];
          return <main><header><div><small>FULL-STACK WORKSPACE</small><h1>HelpDeskPro</h1><p>IT Support Ticket Management</p></div><b>MERN STACK</b></header>
          <section className="stats"><article><small>Visible records</small><strong>{rows.length}</strong></article>{counts.map(s=><article key={s}><small>{s}</small><strong>{rows.filter(r=>r.status===s).length}</strong></article>)}</section>
          <section className="panel"><h2>{edit?"Update record":"Create record"}</h2><form onSubmit={submit} className="form"><label>subject<input name="subject" value={form.subject||""} onChange={change} /></label>
<label>requester<input name="requester" value={form.requester||""} onChange={change} /></label>
<label>category<select name="category" value={form.category||""} onChange={change}><option value="">Select</option><option>Hardware</option><option>Software</option><option>Network</option><option>Account</option><option>Other</option></select></label>
<label>priority<select name="priority" value={form.priority||""} onChange={change}><option value="">Select</option><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select></label>
<label>status<select name="status" value={form.status||""} onChange={change}><option value="">Select</option><option>Open</option><option>In Progress</option><option>Waiting for User</option><option>Resolved</option><option>Closed</option></select></label>
<label>assignedTo<input name="assignedTo" value={form.assignedTo||""} onChange={change} /></label>
<label>description<textarea name="description" value={form.description||""} onChange={change} /></label>
<label>resolution<textarea name="resolution" value={form.resolution||""} onChange={change} /></label><div className="actions"><button>{edit?"Save changes":"Create"}</button>{edit&&<button type="button" className="secondary" onClick={()=>{setEdit("");setForm(initial);}}>Cancel</button>}</div></form>{error&&<p className="error">{error}</p>}{message&&<p className="success">{message}</p>}</section>
          <section className="panel"><h2>Manage records</h2><div className="filters"><input placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)}/><select value={status} onChange={e=>setStatus(e.target.value)}><option value="">All statuses</option>{counts.map(s=><option key={s}>{s}</option>)}</select></div>
          <div className="table"><table><thead><tr><th>subject</th><th>requester</th><th>category</th><th>priority</th><th>status</th><th>Actions</th></tr></thead><tbody>{rows.map(row=><tr key={row._id}><td>{row.subject || "—"}</td><td>{row.requester || "—"}</td><td>{row.category || "—"}</td><td>{row.priority || "—"}</td><td>{row.status || "—"}</td><td><button className="secondary" onClick={()=>startEdit(row)}>Edit</button> <button className="danger" onClick={()=>remove(row._id)}>Delete</button></td></tr>)}{!rows.length&&<tr><td colSpan="6">No records found. Add your first record.</td></tr>}</tbody></table></div></section><footer>React · Express · Node.js · MongoDB</footer></main>;
        }
