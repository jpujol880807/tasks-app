import {createPortal} from "react-dom";
import {useImperativeHandle, useRef} from "react";
import Button from "./Button.jsx";

export default function Modal({children, closeLabel='Close', ref}) {
    const dialogRef = useRef();
    useImperativeHandle(ref, () => ({
        open() {
            dialogRef.current.showModal();
        },
        close() {
            dialogRef.current.close();
        }
    }));
    return createPortal(<dialog ref={dialogRef} className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 backdrop:bg-stone-900/90 rounded-md p-4 shadow-md">
        {children}
        <form method="dialog" className="mt-4 text-right">
            <Button type="submit">{closeLabel}</Button>
        </form>
    </dialog>, document.getElementById('modal-root'))
}