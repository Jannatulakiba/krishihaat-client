export default function ConfirmModal({ message, action, onConfirm, onClose }: { message: string; action: string; onConfirm: () => void; onClose: () => void }) {
  return (
    <dialog open className="modal modal-open">
      <div className="modal-box">
        <p>{message}</p>
        <div className="modal-action">
          <button className="btn" onClick={onClose}>Keep</button>
          <button className="btn btn-accent" onClick={onConfirm}>{action}</button>
        </div>
      </div>
    </dialog>
  );
}