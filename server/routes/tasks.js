const express = require("express"); 
const Task = require("../models/Task"); 
const router = express.Router(); 
router.get("/", async (req, res) => { 
try { 
const tasks = await Task.find().sort({ createdAt: -1 }); 
res.json(tasks); 
} catch (err) { 
res.status(500).json({ error: "Could not fetch tasks" }); 
} 
}); 
router.post("/", async (req, res) => { 
try { 
if (!req.body.title || !req.body.title.trim()) { 
return res.status(400).json({ error: "Title is required" }); 
} 
const task = await Task.create({ title: req.body.title }); 
res.status(201).json(task); 

} catch (err) { 
res.status(500).json({ error: "Could not create task" }); 
} 
}); 
router.put("/:id", async (req, res) => { 
try { 
const task = await Task.findByIdAndUpdate(req.params.id, req.body, { 
new: true, 
runValidators: true, 
}); 
if (!task) return res.status(404).json({ error: "Task not found" }); 
res.json(task); 
} catch (err) { 
res.status(400).json({ error: "Invalid update" }); 
} 
}); 
router.delete("/:id", async (req, res) => { 
try { 
const task = await Task.findByIdAndDelete(req.params.id); 
if (!task) return res.status(404).json({ error: "Task not found" }); 
res.json({ message: "Task deleted" }); 
} catch (err) { 
res.status(400).json({ error: "Invalid id" }); 
} 
}); 
module.exports = router;