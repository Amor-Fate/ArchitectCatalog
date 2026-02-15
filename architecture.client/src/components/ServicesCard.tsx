import { Services } from "../types/interfaces";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faGlobe, faShareNodes } from "@fortawesome/free-solid-svg-icons";
import "./PartnerCard.css";

interface ServicesCardProps {
  service: Services;
  onClick: () => void;
}

export default function ServicesCard({ service, onClick }: ServicesCardProps) {
  return (
    <div className="partner-card" onClick={onClick}>
      <div className="partner-card-image-container">
        {service.photoUrl ? (
          <img
            src={service.photoUrl}
            alt={service.name}
            className="partner-card-image"
          />
        ) : (
          <div className="partner-card-placeholder">
            <span>{service.name.charAt(0).toUpperCase()}</span>
          </div>
        )}
        <div className="partner-card-overlay">
          <span className="view-details">Виж детайли</span>
        </div>
      </div>
      <div className="partner-card-content">
        <h3 className="partner-card-name">{service.name}</h3>
        {/* <p className="partner-card-description">
          {partner.description.length > 100
            ? `${partner.description.substring(0, 100)}...`
            : partner.description}
        </p> */}
      </div>
    </div>
  );
}
