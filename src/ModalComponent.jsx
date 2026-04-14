import { useState } from "react";
import "./styles.css";

function ModalComponent() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="container">
      <button onClick={() => setIsModalOpen(true)} className="open-btn">
        Open Dialog
      </button>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Modal Dialog</h2>
            <p>This is the content of the modal popup.</p>
            <button onClick={() => setIsModalOpen(false)} className="close-btn">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ModalComponent;