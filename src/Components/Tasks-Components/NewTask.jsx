import { useRef, useState } from "react";
import Modal from "../Components-elements/Modal";
import { useContext } from "react";
import { ProjectContext } from "../context/project-context";

export default function NewTask() {
  const { addTask } = useContext(ProjectContext);

  const [task, setTask] = useState("");
  const dialog = useRef();

  function handleClick() {
    if (task.trim() === "") {
      dialog.current.open();
      return;
    }

    addTask(task);
    setTask("");
  }

  function handleChange(event) {
    setTask(event.target.value);
  }

  return (
    <>
      <Modal ref={dialog} buttonCaption="Close">
        <p>Please Enter a valid Task</p>
      </Modal>
      <div className="flex items-center gap-4">
        <input
          type="text"
          className="w-64 px-2 py-1 rounded-sm bg-stone-200"
          value={task}
          onChange={handleChange}
        />
        <button
          className="text-stone-700 hover:text-stone-950"
          onClick={handleClick}
        >
          Add Task
        </button>
      </div>
    </>
  );
}
