import Input from "./Input.jsx";
import {useRef} from "react";
import Modal from "./Modal.jsx";

export default function NewProject({onAddProject, onCancel}) {
    const titleRef = useRef();
    const descriptionRef = useRef();
    const dueDateRef = useRef();
    const modalRef = useRef();

    function handleSave() {
        const title = titleRef.current.value;
        const description = descriptionRef.current.value;
        const dueDate = dueDateRef.current.value;

        if (!title.trim() || !description.trim() || !dueDate.trim()) {
            modalRef.current.open();
            return;
        }

        onAddProject({title, description, dueDate});
    }

    return <>
        <Modal ref={modalRef}>
            <h2 className="text-xl font-bold text-stone-500 my-4">Invalid Input</h2>
            <p className="text-stone-400 mb-4">Oops ... looks like you forgot to enter a value.</p>
            <p className="text-stone-400 mb-4">Please make sure you provide a valid value for every input field.</p>
        </Modal>
        <div className="w-140 mt-16">
            <menu className="flex items-center justify-end gap-4 my-4">
                <li>
                    <button className="text-stone-800 hover:text-stone-950" onClick={onCancel}>
                        Cancel
                    </button>
                </li>
                <li>
                    <button className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950"
                            onClick={handleSave}>Save
                    </button>
                </li>
            </menu>
            <div>
                <Input type="text" ref={titleRef} label="Title" placeholder="My new project"/>
                <Input ref={descriptionRef} label="Description" isTextArea placeholder="My new project"/>
                <Input type="date" ref={dueDateRef} label="Due Date"/>
            </div>
        </div>
    </>
}