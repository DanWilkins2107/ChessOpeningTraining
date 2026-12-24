import { useId, useState } from 'react';
import { ChevronIcon } from './elements/ChevronIcon/ChevronIcon';
import { DeleteIcon } from './elements/DeleteIcon/DeleteIcon';
import { MainLineIcon } from './elements/MainLineIcon/MainLineIcon';
import { PromoteIcon } from './elements/PromoteIcon/PromoteIcon';
import './EditingTools.css';

export function EditingTools() {
  const headingId = useId();
  const [open, setOpen] = useState(true);

  return (
    <section className="editing-tools" aria-labelledby={headingId}>
      <h2 id={headingId} className="editing-tools-heading">
        <button
          type="button"
          className="editing-tools-toggle"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          Editing tools
          <ChevronIcon className="editing-tools-icon editing-tools-chevron" />
        </button>
      </h2>
      {open && (
        <div className="editing-tools-buttons">
          <button type="button" className="editing-tools-button" disabled>
            <MainLineIcon className="editing-tools-icon" />
            Make main line
          </button>
          <button type="button" className="editing-tools-button" disabled>
            <PromoteIcon className="editing-tools-icon" />
            Promote
          </button>
          <button
            type="button"
            className="editing-tools-button editing-tools-delete"
            disabled
          >
            <DeleteIcon className="editing-tools-icon" />
            Delete
          </button>
        </div>
      )}
    </section>
  );
}
