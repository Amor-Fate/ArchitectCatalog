import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { API_BASE_URL } from '../config/apiConfig';
import { BuildingDisplay } from '../types/interfaces';
import BuildingCard from '../components/BuildingCard';
import BuildingModal from '../components/BuildingModal';
import './ProjectsOverview.css';

export default function ProjectsOverview() {
    const [buildings, setBuildings] = useState<BuildingDisplay[]>([]);
    const [selectedBuilding, setSelectedBuilding] = useState<BuildingDisplay | null>(null);
    const [modalOpened, setModalOpened] = useState(false);
    const { buildingId } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchBuildings = async () => {
            const response = await fetch(`${API_BASE_URL}/buildings/list/display`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    pageData: { pageNumber: 1, pageSize: 5000 }
                })
            });
            const data = await response.json();
            setBuildings(data.items);
        };

        fetchBuildings();
    }, []);

    useEffect(() => {
        if (buildingId && buildings.length > 0) {
            const building = buildings.find(b => b.id === parseInt(buildingId));
            if (building) {
                setSelectedBuilding(building);
                setModalOpened(true);
            }
        }
    }, [buildingId, buildings]);

    const handleCardClick = (building: BuildingDisplay) => {
        navigate(`/projects/${building.id}`);
    };

    const closeModal = () => {
        setModalOpened(false);
        setSelectedBuilding(null);
        navigate('/projects');
    };

    return (
        <div className="projects-overview">
            <div className="projects-grid">
                {buildings.map(building => (
                    <div key={building.id} className="project-card-wrapper" onClick={() => handleCardClick(building)}>
                        <BuildingCard building={building} onClick={() => {}} showImage={true} />
                        <span className="view-details-overlay">Виж Детайли</span>
                    </div>
                ))}
            </div>
            {selectedBuilding && (
                <BuildingModal opened={modalOpened} onClose={closeModal} building={selectedBuilding} />
            )}
        </div>
    );
}