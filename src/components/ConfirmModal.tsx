import { Button, Modal, Spinner } from 'react-bootstrap';

interface ConfirmModalProps {
  show: boolean;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
  loading?: boolean;
  error?: string;
}

export default function ConfirmModal({
  show,
  message,
  onConfirm,
  onCancel,
  confirmText = 'Yes',
  cancelText = 'No',
  loading = false,
  error,
}: ConfirmModalProps) {
  return (
    <Modal
      show={show}
      onHide={onCancel}
      centered
      dialogClassName="confirm-modal"
      backdropClassName="confirm-backdrop"
      aria-labelledby="confirm-modal-message"
    >
      <Modal.Body className="confirm-modal__body">
        <h2 id="confirm-modal-message" className="confirm-modal__message">
          {message}
        </h2>

        {error && <p className="confirm-modal__error">{error}</p>}

        <div className="confirm-modal__actions">
          <Button className="btn-brand confirm-modal__btn" onClick={onConfirm} disabled={loading}>
            {loading ? <Spinner animation="border" /> : confirmText}
          </Button>
          <Button className="btn-brand confirm-modal__btn" onClick={onCancel} disabled={loading}>
            {cancelText}
          </Button>
        </div>
      </Modal.Body>
    </Modal>
  );
}