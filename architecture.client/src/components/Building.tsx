import { useState } from 'react';
import { BuildingDisplayComponentProps } from '../types/interfaces';
import BuildingModal from './BuildingModal';
import BuildingCard from './BuildingCard';
import { PLACEHOLDER_BUILDING_IMAGE } from '../config/apiConfig';

export default function Building({ data }: BuildingDisplayComponentProps) {
    const [openModal, setOpenModal] = useState(false);
    const currentBuilding = data;

    const handleOpenModal = () => {
        if (!openModal)
            setOpenModal(true);
    }

    const handleCloseModal = () => {
        if (openModal)
            setOpenModal(false);
    }

    return (
        <>
            <style>
                {`
                .building-bg${currentBuilding.id} {
                    background-image: url('${currentBuilding.topImageUrl || PLACEHOLDER_BUILDING_IMAGE}');
                }
                @media screen and (orientation: portrait) {
                    .building-bg${currentBuilding.id} {
                        background-image: url('${currentBuilding.topImageUrl || PLACEHOLDER_BUILDING_IMAGE}');
                    }
                }
                `}
            </style>
            <div className={`whole-area building-shift building-bg${currentBuilding.id}`}>
                <section className='section-building-card'>
                    <BuildingCard building={currentBuilding} onClick={handleOpenModal} />
                </section>
            </div>
            {openModal && (
                <BuildingModal opened={openModal} onClose={handleCloseModal} building={currentBuilding} />
            )}
        </>
    );
}
