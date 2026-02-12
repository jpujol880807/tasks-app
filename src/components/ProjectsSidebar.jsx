import Button from "./Button.jsx";

export default function ProjectsSidebar({onStartAddProject, projects, onSelect, selectedProjectId}) {
    return <aside className="w-1/3 px-8 py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl">
        <h2 className="mb-8 font-bold uppercase md:text-xl text-stone-200">Your Projects</h2>
        <div>
            <Button onClick={onStartAddProject}>+ Add Project</Button>
        </div>
        <ul className="mt-8">
            {projects
                .map(
                    project => {
                        const classes = `w-full text-left px-4 py-2 rounded-md hover:bg-stone-700 hover:text-stone-100 ${project.id === selectedProjectId ? 'bg-stone-800 text-stone-200' : 'text-stone-400'}`;
                        return <li key={project.id} className="">
                            <button
                                className={classes}
                                onClick={() => onSelect(project.id)}
                            >{project.title}</button>
                        </li>
                    }
                )
            }
        </ul>
    </aside>
}