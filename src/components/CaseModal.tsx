import { useEffect, useRef } from "react";
import { Close } from "./Icons";
import type { CaseNote } from "../data";

type Props = {
  note: CaseNote | null;
  onClose: () => void;
};

export default function CaseModal({ note, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = note !== null;

  useEffect(() => {
    document.body.classList.toggle("modal-open", isOpen);
    if (isOpen) closeRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  return (
    <div
      className={`modal${isOpen ? " is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog" role="document" ref={dialogRef}>
        <div className="modal-top">
          <div>
            <p className="eyebrow" id="modal-label">
              {note?.label ?? "Contribution area"}
            </p>
            <h2 id="modal-title">{note?.title ?? "Case note"}</h2>
          </div>
          <button className="modal-close" type="button" aria-label="Close case note" onClick={onClose} ref={closeRef}>
            <Close />
          </button>
        </div>
        <div className="modal-body">
          <p className="modal-intro">{note?.intro}</p>
          <div className="case-grid">
            <div className="case-block">
              <h3>Context</h3>
              <p>{note?.context}</p>
            </div>
            <div className="case-block">
              <h3>Contribution</h3>
              <p>{note?.contribution}</p>
            </div>
            <div className="case-block">
              <h3>Working approach</h3>
              <p>{note?.approach}</p>
            </div>
            <div className="case-block">
              <h3>Related skills</h3>
              <p>{note?.skills}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
