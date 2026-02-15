import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config/apiConfig';
import { Furniture } from '../types/interfaces';
import './CustomFurniture.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

export default function CustomFurniture() {
    const [furnitureItems, setFurnitureItems] = useState<Furniture[]>([]);
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const fetchFurniture = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/misc/furnitures/list`, {
                    method: 'GET'
                });
                if (response.ok) {
                    const data = await response.json();
                    const sortedData = data.sort((a: Furniture, b: Furniture) => a.viewOrder - b.viewOrder);
                    setFurnitureItems(sortedData);
                }
            } catch (error) {
                console.error('Error fetching furniture:', error);
            }
        };

        fetchFurniture();
    }, []);

    const isImageUrl = (content: string): boolean => {
        // Check if content starts with http or https (as per admin disclaimer)
        return content.startsWith('http://') || content.startsWith('https://');
    };

    const imageItems = furnitureItems.filter(item => isImageUrl(item.content));

    const openLightbox = (item: Furniture) => {
        const imageIndex = imageItems.findIndex(img => img.id === item.id);
        setCurrentImageIndex(imageIndex);
        setLightboxOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        setLightboxOpen(false);
        document.body.style.overflow = '';
    };

    const goToPrevious = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => 
            prev === 0 ? imageItems.length - 1 : prev - 1
        );
    };

    const goToNext = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => 
            prev === imageItems.length - 1 ? 0 : prev + 1
        );
    };

    const handleKeyDown = (e: KeyboardEvent) => {
        if (!lightboxOpen) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') setCurrentImageIndex(prev => prev === 0 ? imageItems.length - 1 : prev - 1);
        if (e.key === 'ArrowRight') setCurrentImageIndex(prev => prev === imageItems.length - 1 ? 0 : prev + 1);
    };

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [lightboxOpen, imageItems.length]);

    return (
        <div className="custom-furniture">
            <div className="furniture-header">
                <h1>Мебели по Поръчка</h1>
                <p>Уникални мебели, създадени специално за вас</p>
            </div>

            <div className="furniture-content">
                {furnitureItems.map(item => (
                    isImageUrl(item.content) ? (
                        <div 
                            key={item.id} 
                            className="furniture-image-item"
                            onClick={() => openLightbox(item)}
                        >
                            <img src={item.content} alt="Furniture" />
                            <div className="furniture-image-overlay">
                                <span>Виж Снимка</span>
                            </div>
                        </div>
                    ) : (
                        <div key={item.id} className="furniture-text-item">
                            <p>{item.content}</p>
                        </div>
                    )
                ))}
            </div>

            {/* Lightbox Modal */}
            {lightboxOpen && imageItems.length > 0 && (
                <div className="furniture-lightbox" onClick={closeLightbox}>
                    <button className="lightbox-close" onClick={closeLightbox}>
                        <FontAwesomeIcon icon={faXmark} />
                    </button>

                    {imageItems.length > 1 && (
                        <button className="lightbox-nav lightbox-prev" onClick={goToPrevious}>
                            <FontAwesomeIcon icon={faChevronLeft} />
                        </button>
                    )}

                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <img 
                            src={imageItems[currentImageIndex]?.content} 
                            alt="Furniture" 
                        />
                    </div>

                    {imageItems.length > 1 && (
                        <button className="lightbox-nav lightbox-next" onClick={goToNext}>
                            <FontAwesomeIcon icon={faChevronRight} />
                        </button>
                    )}

                    <div className="lightbox-counter">
                        {currentImageIndex + 1} / {imageItems.length}
                    </div>
                </div>
            )}
        </div>
    );
}