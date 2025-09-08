import { createContext, useReducer } from "react";
import Sidebar from "../Sidebar/Sidebar";
import SelectedProject from "../Project-Components/selectedProject";
import NewProject from "../Project-Components/NewProject";
import NoProjectSelected from "../Project-Components/NoProjectSelected";

export const ProjectContext = createContext({
  backHomePage: () => {},
  addTask: () => {},
  deleteTask: () => {},
  addProject: () => {},
  saveProject: () => {},
  selectProject: () => {},
  deleteProject: () => {},
  tasks: [],
  projects: [],
  project: {},
  selectedProjectId: undefined,
});

function projectReducer(state, action) {
  if (action.type === "BACK_HOME") {
    return {
      ...state,
      selectedProjectId: undefined,
    };
  }

  if (action.type === "ADD_PROJECT") {
    return {
      ...state,
      selectedProjectId: null,
    };
  }

  if (action.type === "SAVE_PROJECT") {
    const newProject = {
      ...action.projectData,
      id: Math.random(),
    };

    return {
      ...state,
      selectedProjectId: undefined,
      projects: [...state.projects, newProject],
    };
  }

  if (action.type === "SELECT_PROJECT") {
    return {
      ...state,
      selectedProjectId: action.payload,
    };
  }

  if (action.type === "DELETE_PROJECT") {
    return {
      ...state,
      projects: state.projects.filter(
        (project) => project.id !== state.selectedProjectId
      ),
      selectedProjectId: undefined,
    };
  }

  if (action.type === "ADD_TASK") {
    const taskId = Math.random();
    const newTask = {
      text: action.text,
      projectId: state.selectedProjectId,
      id: taskId,
    };

    return {
      ...state,
      tasks: [newTask, ...state.tasks],
    };
  }

  if (action.type === "DELETE_TASK") {
    return {
      ...state,
      tasks: state.tasks.filter((task) => task.id !== action.payload),
    };
  }

  return state;
}

export default function ProjectContextProvider() {
  const [stateProject, projectDispatcher] = useReducer(projectReducer, {
    selectedProjectId: undefined,
    projects: [],
    tasks: [],
  });

  function backHomePage() {
    projectDispatcher({
      type: "BACK_HOME",
    });
  }

  function handleAddTask(text) {
    projectDispatcher({
      type: "ADD_TASK",
      text,
    });
  }

  function handleDeleteTask(id) {
    projectDispatcher({
      type: "DELETE_TASK",
      payload: id,
    });
  }

  function handleAddProject() {
    projectDispatcher({
      type: "ADD_PROJECT",
    });
  }

  function handleSave(projectData) {
    projectDispatcher({
      type: "SAVE_PROJECT",
      projectData,
    });
  }

  function handleSelectProject(id) {
    projectDispatcher({
      type: "SELECT_PROJECT",
      payload: id,
    });
  }

  function handleDelete() {
    projectDispatcher({
      type: "DELETE_PROJECT",
    });
  }

  const projectSelected = stateProject.projects.find(
    (project) => project.id === stateProject.selectedProjectId
  );

  const projectTasks = stateProject.tasks.filter(
    (task) => task.projectId === stateProject.selectedProjectId
  );

  let screen = <SelectedProject></SelectedProject>;

  if (stateProject.selectedProjectId === null) {
    screen = <NewProject />;
  } else if (stateProject.selectedProjectId === undefined) {
    screen = <NoProjectSelected />;
  }

  const projectCtx = {
    backHomePage: backHomePage,
    addTask: handleAddTask,
    deleteTask: handleDeleteTask,
    addProject: handleAddProject,
    saveProject: handleSave,
    selectProject: handleSelectProject,
    deleteProject: handleDelete,
    tasks: projectTasks,
    projects: stateProject.projects,
    project: projectSelected,
    selectedProjectId: stateProject.selectedProjectId,
  };

  return (
    <ProjectContext.Provider value={projectCtx}>
      <main className="h-screen my-8 flex gap-8">
        <Sidebar />
        {screen}
      </main>
    </ProjectContext.Provider>
  );
}
