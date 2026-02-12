import ProjectsSidebar from "./components/ProjectsSidebar.jsx";
import NewProject from "./components/NewProject.jsx";
import NoProjectSelected from "./components/NoProjectSelected.jsx";
import {useState} from "react";
import ProjectDetails from "./components/ProjectDetails.jsx";

function App() {
    const [projectsState, setProjectsState] = useState({
        selectedProjectId: undefined,
        projects: []
    });

    function handleAddProject(projectData) {
        setProjectsState(prevState => ({
            ...prevState,
            projects: [...prevState.projects, {
                id: crypto.randomUUID(),
                title: projectData.title,
                description: projectData.description,
                dueDate: projectData.dueDate,
                tasks: []
            }],
            selectedProjectId: prevState.projects.length > 0 ? prevState.projects[0].id : null
        }))
    }

    function handleCancelAddProject() {
        setProjectsState(prevState => ({...prevState, selectedProjectId: undefined}));
    }

    function handleStartAddProject() {
        setProjectsState(prevState => ({...prevState, selectedProjectId: null}));
    }

    function handleSelectProject(projectId) {
        setProjectsState(prevState => ({...prevState, selectedProjectId: projectId}));
    }

    function onDeleteProject(projectId) {
        setProjectsState(prevState => {
            const updatedProjects = prevState.projects.filter(project => project.id !== projectId);
            const isDeletedProjectSelected = prevState.selectedProjectId === projectId;
            return {
                ...prevState,
                projects: updatedProjects,
                selectedProjectId: isDeletedProjectSelected ? (updatedProjects.length > 0 ? updatedProjects[0].id : undefined) : prevState.selectedProjectId
            }
        });
    }

    function handleAddTask(projectId, taskData) {
        setProjectsState(prevState => {
            const updatedProjects = prevState.projects.map(project => {
                if (project.id === projectId) {
                    return {
                        ...project,
                        tasks: [...project.tasks, {
                            id: crypto.randomUUID(),
                            title: taskData.title
                        }]
                    };
                }
                return project;
            });
            return {
                ...prevState,
                projects: updatedProjects
            };
        });
    }

    function handleDeleteTask(projectId, taskId) {
        setProjectsState(prevState => {
            const updatedProjects = prevState.projects.map(project => {
                if (project.id === projectId) {
                    return {
                        ...project,
                        tasks: project.tasks.filter(task => task.id !== taskId)
                    };
                }
                return project;
            });
            return {
                ...prevState,
                projects: updatedProjects
            };
        });
    }

    let content;
    switch (projectsState.selectedProjectId) {
        case null:
            content = <NewProject onAddProject={handleAddProject} onCancel={handleCancelAddProject}/>;
            break;
        case undefined:
            content = <NoProjectSelected onStartAddProject={handleStartAddProject}/>;
            break;
        default:
            content = <ProjectDetails
                project={projectsState.projects.find(project => project.id === projectsState.selectedProjectId)}
                onDelete={onDeleteProject}
                onAddTask={handleAddTask}
                onDeleteTask={handleDeleteTask}
            />;
    };

    return (
        <main className="h-screen flex my-8 gap-8">
            <ProjectsSidebar
                onStartAddProject={handleStartAddProject}
                projects={projectsState.projects}
                onSelect={handleSelectProject}
                selectedProjectId={projectsState.selectedProjectId}
            />
            {content}
        </main>
    );
}

export default App;
