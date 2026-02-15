import { useRef } from "react";
import { Modal, CloseButton, getDefaultZIndex, Avatar, Image } from '@mantine/core';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Swiper as SwiperType } from 'swiper';
import { Mousewheel, Keyboard, Pagination } from "swiper/modules";
import { BuildingDisplay } from '../types/interfaces';
import '@vidstack/react/player/styles/default/theme.css';
import '@vidstack/react/player/styles/default/layouts/video.css';
import { MediaPlayer, MediaProvider } from '@vidstack/react';
import { defaultLayoutIcons, DefaultVideoLayout } from '@vidstack/react/player/layouts/default';


import 'swiper/swiper-bundle.css';

interface BuildingModalProps {
    opened: boolean;
    onClose: () => void;
    building: BuildingDisplay;
}

export default function BuildingModal({ opened, onClose, building }: BuildingModalProps) {
    const swiperRef = useRef<SwiperType | null>(null);

    return (
        <Modal
            zIndex={1000}
            opened={opened}
            onClose={onClose}
            withCloseButton={false}
            fullScreen
            radius={0}
            transitionProps={{ transition: 'fade', duration: 200 }}
            padding={0}
        >
            <Swiper
                slidesPerView={'auto'}
                speed={1000}
                mousewheel={true}
                keyboard={{
                    enabled: true
                }}
                onBeforeInit={(swiper) => {
                    swiperRef.current = swiper;
                }}
                modules={[Mousewheel, Keyboard, Pagination]}
                pagination={{ clickable: true, type: 'bullets' }}
                direction="horizontal"
                resistanceRatio={0}
                spaceBetween={20}
                className="mySwiper"
                freeMode={true}
                style={{
                    ['--swiper-pagination-bullet-inactive-color' as string]: 'rgb(198, 198, 198)',
                    ['--swiper-pagination-bullet-inactive-opacity' as string]: '0.7',
                    ['--swiper-pagination-bullet-inactive-border-color' as string]: 'rgb(0, 0, 0)',
                    ['--swiper-pagination-bullet-size' as string]: '12px',
                    ['--swiper-pagination-bullet-horizontal-gap' as string]: '6px',
                    ['--swiper-pagination-color' as string]: 'rgba(10, 10, 10, 0.8)',
                }}
            >
                <CloseButton
                    className='close-modal-button'
                    size={'xl'}
                    variant="transparent"
                    aria-label='Close Modal'
                    onClick={onClose}
                    style={{ zIndex: getDefaultZIndex('modal') + 1 }}
                />
                <SwiperSlide className="mySwiperSlide info-wrapper" key={`info-${building.id}`}>
                    <div className='icon-container'>
                        <Avatar
                            src={building.icon || "avatar.png"}
                            className='icon'
                            alt="Building Icon"
                            radius="md"
                            size={'57px'}
                        />
                        <h2>{building.name}</h2>
                    </div>
                    <p><i>Клиент:</i> {building.client}</p>
                    <p><i>Статус:</i> {building.status}</p>
                    <p><i>Локация:</i> {building.location}</p>
                    <p><i>Година:</i> {building.year}</p>
                </SwiperSlide>

                {building.details.map((detail, index) => {
                    if (detail.typeId === 1) {
                        return (
                            <SwiperSlide className="mySwiperSlide info-wrapper" key={`text-${detail.id || index}`}>
                                <div dangerouslySetInnerHTML={{ __html: detail.text }} />
                            </SwiperSlide>
                        );
                    } else if (detail.typeId === 2) {
                        return (
                            <SwiperSlide className="mySwiperSlide image-wrapper" key={`image-${detail.id || index}`}>
                                <Image
                                    src={detail.url}
                                    alt="Building Image"
                                    fit="contain"
                                    className='modal-building-image'
                                />
                            </SwiperSlide>
                        );
                    } else if ([3].includes(detail.typeId)) {
                        let videoUrl = detail.url;
                        return (
                            <SwiperSlide 
                            className="mySwiperSlide video-wrapper" 
                            key={`video-${detail.id || index}`} 
                            
                            >
                                <MediaPlayer id={`media-player-${Math.random().toString(36).substr(2, 9)}`}
                                    crossOrigin 
                                    src={videoUrl}
                                >
                                    <MediaProvider />
                                    <DefaultVideoLayout icons={defaultLayoutIcons} />
                                </MediaPlayer>

                            </SwiperSlide>
                        );
                    }
                    return null;
                })}
            </Swiper>
        </Modal>
    );
}