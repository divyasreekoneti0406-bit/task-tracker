import { useEffect, useState } from "react"; 
import "./App.css"; 
const API = "http://localhost:5000/api/tasks"; 
function App() { 
const [tasks, setTasks] = useState([]); 
const [title, setTitle] = useState(""); 
const [error, setError] = useState(""); 
const loadTasks = async () => { 
try { 
const res = await fetch(API); 
setTasks(await res.json()); 
} catch { 
setError("Cannot reach server"); 
} 
}; 
useEffect(() => { 
loadTasks(); 
}, []); 

const addTask = async (e) => { 
e.preventDefault(); 
setError(""); 
const res = await fetch(API, { 
method: "POST", 
headers: { "Content-Type": "application/json" }, 
body: JSON.stringify({ title }), 
}); 
if (!res.ok) { 
const data = await res.json(); 
return setError(data.error); 
} 
setTitle(""); 
loadTasks(); 
}; 
const toggleTask = async (task) => { 
await fetch(API + "/" + task._id, { 
method: "PUT", 
headers: { "Content-Type": "application/json" }, 
body: JSON.stringify({ completed: !task.completed }), 
}); 
loadTasks(); 
}; 
const deleteTask = async (id) => { 
await fetch(API + "/" + id, { method: "DELETE" }); 
loadTasks(); 
}; 
return ( 
<div className="app"> 
<h1>Task Tracker</h1> 
<form onSubmit={addTask}> 
<input 
value={title} 
onChange={(e) => setTitle(e.target.value)} 
placeholder="Add a new task" 
/> 
<button type="submit">Add</button> 
</form> 
{error && <p className="error">{error}</p>} 
<ul> 
{tasks.map((t) => ( 
<li key={t._id}> 
<span 

className={t.completed ? "done" : ""} 
onClick={() => toggleTask(t)} 
> 
{t.title} 
</span> 
<button onClick={() => deleteTask(t._id)}>Delete</button> 
</li> 
))} 
</ul> 
</div> 
); 
} 
export default App;