import { Modal } from '@mantine/core';
import { Partner } from '../types/interfaces';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGlobe, faShareNodes, faXmark } from '@fortawesome/free-solid-svg-icons';
import type { MouseEvent } from 'react';
import './PartnerModal.css';

interface PartnerModalProps {
    opened: boolean;
    onClose: () => void;
    partner: Partner;
}

export default function PartnerModal({ opened, onClose, partner }: PartnerModalProps) {
    const handleExternalLink = (url: string, e: MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        window.open(url, '_blank', 'noopener,noreferrer');
    };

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
                content: 'partner-modal-content',
                body: 'partner-modal-body'
            }}
        >
            <button className="partner-modal-close" onClick={onClose}>
                <FontAwesomeIcon icon={faXmark} />
            </button>
            
            <div className="partner-modal-header">
                <div className="partner-modal-image-wrapper">
                    {partner.photoUrl ? (
                        <img 
                            src={partner.photoUrl} 
                            alt={partner.name} 
                            className="partner-modal-image"
                        />
                    ) : (
                        <div className="partner-modal-placeholder">
                            <span>{partner.name.charAt(0).toUpperCase()}</span>
                        </div>
                    )}
                </div>
            </div>

            <div className="partner-modal-info">
                <h2 className="partner-modal-name">{partner.name}</h2>
                
                <div className="partner-modal-description">
                    <p>{partner.description}</p>
                </div>

                <div className="partner-modal-actions">
                    {partner.websiteUrl && (
                        <button 
                            className="partner-action-btn website-btn"
                            onClick={(e) => handleExternalLink(partner.websiteUrl, e)}
                        >
                            <FontAwesomeIcon icon={faGlobe} />
                            <span>Уеб сайт</span>
                        </button>
                    )}
                    {partner.social &&
                        (() => {
                            console.log(partner.photoUrl);
                            const value = partner.social.trim();
                            if (!value) return null;

                            const isHttpUrl = /^https?:\/\//i.test(value);
                            const isPhoneNumber =
                                /^[\d\s()+.-]{6,}$/.test(value) && !isHttpUrl;

                            if (isPhoneNumber) {
                                return (
                                    <button
                                        className="partner-action-btn social-btn cursor-default"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                        }}
                                    >
                                        <FontAwesomeIcon icon={faShareNodes} />
                                        <span>Телефон: {value}</span>
                                    </button>
                                );
                            }

                            const href = isHttpUrl ? value : `https://${value}`;

                            return (
                                <button
                                    className="partner-action-btn social-btn cursor-pointer"
                                    onClick={(e) => handleExternalLink(href, e)}
                                >
                                    <FontAwesomeIcon icon={faShareNodes} />
                                    <span>Social Media</span>
                                </button>
                            );
                        })()}
                </div>
            </div>
        </Modal>
    );
}