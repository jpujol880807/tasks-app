import {useState} from "react";

export default function NewTask({projectId, onAdd}) {
    const [title, setTitle] = useState('');
    function handleInputChange(e) {
        setTitle(e.target.value);
    }
    function handleAddTask() {
        if (!title.trim()) {
            return;
        }
        onAdd(projectId, {title});
        setTitle('');
    }
    return <div className="flex items-center gap-4">
        <input type="text" className="w-64 px-2 py-1 rounded-sm bg-stone-200" value={title} onChange={handleInputChange}/>
        <button className="text-stone-700 hover:text-stone-950" onClick={handleAddTask}>Add Task</button>
    </div>
}