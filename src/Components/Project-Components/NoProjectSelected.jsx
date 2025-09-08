import noProjectImg from "../../assets/no-projects.png";
import Button from "../Components-elements/Button";
import { useContext } from "react";
import { ProjectContext } from "../context/project-context";

export default function NoProjectSelected() {
  const { addProject } = useContext(ProjectContext);

  return (
    <div className="mt-24 text-center w-2/3">
      <img
        className="w-16 h-16 object-contain mx-auto"
        src={noProjectImg}
        alt="no Project logo"
      />
      <h2 className="text-xl font-bold text-stone-800 my-4">
        No Project Selected
      </h2>
      <p className="text-stone-900 mb-4 ">
        Select a project or get started with new a one{" "}
      </p>
      <p className="mt-8">
        <Button onClick={addProject}>Create New Project</Button>
      </p>
    </div>
  );
}
