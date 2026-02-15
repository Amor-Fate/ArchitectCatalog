import { Modal } from "@mantine/core";
import { Services } from "../types/interfaces";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import "./ServicesModal.css";

interface ServicesModalProps {
  opened: boolean;
  onClose: () => void;
  service: Services;
}

export default function ServiceModal({
  opened,
  onClose,
  service,
}: ServicesModalProps) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      size="lg"
      centered
      zIndex={10000}
      withCloseButton={false}
      overlayProps={{
        backgroundOpacity: 0.7,
        blur: 5,
      }}
      classNames={{
        content: "service-modal-content",
        body: "service-modal-body",
      }}
    >
      <button className="service-modal-close" onClick={onClose}>
        <FontAwesomeIcon icon={faXmark} />
      </button>

      <div className="service-modal-header">
        <div className="service-modal-image-wrapper">
          {service.photoUrl ? (
            <img
              src={service.photoUrl}
              alt={service.name}
              className="service-modal-image"
            />
          ) : (
            <div className="service-modal-placeholder">
              <span>{service.name.charAt(0).toUpperCase()}</span>
            </div>
          )}
        </div>
      </div>

      <div className="service-modal-info">
        <h2 className="service-modal-name">{service.name}</h2>

        <div className="service-modal-description">
          <p>{service.description}</p>
        </div>
      </div>
    </Modal>
  );
}
