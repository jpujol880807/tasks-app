import NewTask from "./NewTask.jsx";

export default function Tasks({tasks, onAdd, onDelete, projectId}) {
    return <section>
        <h2 className="text-2xl font-bold mb-4 text-stone-700">Tasks</h2>
        <NewTask onAdd={onAdd} projectId={projectId}/>
        {tasks.length <= 0 && <p className="text-stone-800 my-4">
            This project doesn't have any tasks yet. Click the "Add Task" button to create your first task and start
            organizing your work!
        </p>}
        {tasks.length > 0 && <ul className="mt-4 mt-8 rounded-md bg-stone-100">
            {tasks.map(task => <li key={task.id} className="flex justify-between my-4">
                <span>{task.title}</span>
                <button className="text-stone-700 hover:text-red-500" onClick={()=> onDelete(projectId, task.id)}>Clear</button>
            </li>)}
        </ul>}
    </section>
}