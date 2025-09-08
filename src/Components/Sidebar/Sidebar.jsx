import Button from "../Components-elements/Button";
import { useContext } from "react";
import { ProjectContext } from "../context/project-context";

export default function Sidebar() {
  const {
    addProject,
    backHomePage,
    selectProject,
    projects,
    selectedProjectId,
  } = useContext(ProjectContext);

  return (
    <aside className="w-1/3 px-8 py-16 bg-cyan-950 text-stone-50 md:w-72 rounded-r-xl">
      <button
        onClick={backHomePage}
        className="mb-8 font-bold uppercase md:text-xl text-stone-200"
      >
        Your Projects
      </button>
      <div>
        <Button onClick={addProject}>+ Add Project</Button>
      </div>
      <ul className="mt-6">
        {projects.map((project) => {
          let cssClasses =
            "w-full text-left px-2 py-1 rounded-sm my-1 hover:text-stone-200 hover:bg-gray-800";

          if (project.id === selectedProjectId) {
            cssClasses += " text-stone-100 bg-gray-600";
          }

          cssClasses += " text-stone-400";

          return (
            <li key={project.id}>
              <button
                onClick={() => selectProject(project.id)}
                className={cssClasses}
              >
                {project.title}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
