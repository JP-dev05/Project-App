import { useRef } from "react";
import Input from "../Components-elements/Input";
import Modal from "../Components-elements/Modal";
import { useContext } from "react";
import { ProjectContext } from "../context/project-context";

export default function NewProject() {
  const { backHomePage, saveProject } = useContext(ProjectContext);

  const title = useRef();
  const description = useRef();
  const dueDate = useRef();
  const dialog = useRef();

  function handleClick() {
    const enteredTitle = title.current.value;
    const enteredDescription = description.current.value;
    const enteredDueDate = dueDate.current.value;

    if (
      enteredTitle.trim() === "" ||
      enteredDescription.trim() === "" ||
      enteredDueDate.trim() === ""
    ) {
      dialog.current.open();
      return;
    }

    saveProject({
      title: enteredTitle,
      description: enteredDescription,
      date: enteredDueDate,
    });
  }

  return (
    <>
      <Modal ref={dialog} buttonCaption="Okay">
        <h2 className="text-xl font-bold text-stone-700 my-4">Invalid Input</h2>
        <p
          className="text-stone-600 mb-4
        "
        >
          Oops ... looks like you forgot to enter a value
        </p>
        <p className="text-stone-600 mb-4">
          Please Make sure you provide a valid value for every input.
        </p>
      </Modal>
      <div className="w-[35rem] mt-16">
        <menu className="flex items-center justify-end gap-4 my-4">
          <li>
            <button
              onClick={backHomePage}
              className="text-stone-800 hover:text-stone-950"
            >
              Cancel
            </button>
          </li>
          <li>
            <button
              onClick={handleClick}
              className="px-6 py-2 rounded-md bg-gray-600 text-stone-50 hover:bg-gray-900"
            >
              Save
            </button>
          </li>
        </menu>
        <div>
          <Input type="text" label="title" ref={title} />
          <Input label="description" textArea ref={description} />
          <Input type="date" label="due Date" ref={dueDate} />
        </div>
      </div>
    </>
  );
}
