import { Partner } from '../types/interfaces';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGlobe, faShareNodes } from '@fortawesome/free-solid-svg-icons';
import './PartnerCard.css';

interface PartnerCardProps {
    partner: Partner;
    onClick: () => void;
}

export default function PartnerCard({ partner, onClick }: PartnerCardProps) {
    return (
        <div className="partner-card" onClick={onClick}>
            <div className="partner-card-image-container">
                {partner.photoUrl ? (
                    <img 
                        src={partner.photoUrl} 
                        alt={partner.name} 
                        className="partner-card-image"
                    />
                ) : (
                    <div className="partner-card-placeholder">
                        <span>{partner.name.charAt(0).toUpperCase()}</span>
                    </div>
                )}
                <div className="partner-card-overlay">
                    <span className="view-details">Виж детайли</span>
                </div>
            </div>
            <div className="partner-card-content">
                <h3 className="partner-card-name">{partner.name}</h3>
                <p className="partner-card-description">
                    {partner.description.length > 100 
                        ? `${partner.description.substring(0, 100)}...` 
                        : partner.description}
                </p>
                <div className="partner-card-links">
                    {partner.websiteUrl && (
                        <span className="partner-link-icon" title="Уеб сайт">
                            <FontAwesomeIcon icon={faGlobe} />
                        </span>
                    )}
                    {partner.social && (
                        <span className="partner-link-icon" title="Връзка">
                            <FontAwesomeIcon icon={faShareNodes} />
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}