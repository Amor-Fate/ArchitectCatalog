import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../config/apiConfig';
import { Partner } from '../types/interfaces';
import PartnerCard from '../components/PartnerCard';
import PartnerModal from '../components/PartnerModal';
import './PartnersOverview.css';

export default function PartnersOverview() {
    const [partners, setPartners] = useState<Partner[]>([]);
    const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);
    const [modalOpened, setModalOpened] = useState(false);
    const { partnerId } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPartners = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/misc/partners/list`, {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' }
                });
                if (response.ok) {
                    const data = await response.json();
                    const sortedData = data.sort((a: Partner, b: Partner) => a.viewOrder - b.viewOrder);
                    setPartners(sortedData);
                }
            } catch (error) {
                console.error('Error fetching partners:', error);
            }
        };

        fetchPartners();
    }, []);

    useEffect(() => {
        if (partnerId && partners.length > 0) {
            const partner = partners.find(p => p.id === parseInt(partnerId));
            if (partner) {
                setSelectedPartner(partner);
                setModalOpened(true);
            }
        }
    }, [partnerId, partners]);

    const handleCardClick = (partner: Partner) => {
        navigate(`/partners/${partner.id}`);
    };

    const closeModal = () => {
        setModalOpened(false);
        setSelectedPartner(null);
        navigate('/partners');
    };

    return (
        <div className="partners-overview">
            <div className="partners-header">
                <h1>Нашите Партньори</h1>
                <p>Ние си сътрудничим с водещи в индустрията, за да постигнем изключителни резултати</p>
            </div>
            <div className="partners-grid">
                {partners.map(partner => (
                    <PartnerCard 
                        key={partner.id} 
                        partner={partner} 
                        onClick={() => handleCardClick(partner)} 
                    />
                ))}
            </div>
            {selectedPartner && (
                <PartnerModal 
                    opened={modalOpened} 
                    onClose={closeModal} 
                    partner={selectedPartner} 
                />
            )}
        </div>
    );
}