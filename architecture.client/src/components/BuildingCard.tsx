import { Card, Text, Group, Avatar, Image } from '@mantine/core';
import { BuildingDisplay } from '../types/interfaces';
import { PLACEHOLDER_BUILDING_IMAGE } from '../config/apiConfig';

interface BuildingCardProps {
    building: BuildingDisplay;
    onClick: () => void;
    showImage?: boolean;
}

export default function BuildingCard({ building, onClick, showImage = false }: BuildingCardProps) {
    return (
        <Card className='building-card' shadow="xl" radius="md" withBorder maw={600} miw={300} onClick={onClick}>
            {showImage && (
                <Card.Section>
                    <Image
                        src={building.topImageUrl || PLACEHOLDER_BUILDING_IMAGE}
                        height={200}
                        alt={building.name}
                    />
                </Card.Section>
            )}
            <Card.Section style={{ padding: "32px", backdropFilter: "blur(10px)" }}>
                <Group justify="flex-start" mt="md" mb="xs">
                    <div className='icon-container'>
                        <Avatar src={building.icon || "avatar.png"} className='icon' alt="Building Icon" radius="md" size={'57px'} />
                        <Text className="icon-title">{building.name}</Text>
                    </div>
                    <Text className='icon-subtitle' size="sm" c="dimmed">
                        <b>Локация</b>: {building.location} <br />
                        <b>Статус</b>: {building.status}
                    </Text>
                </Group>
            </Card.Section>
        </Card>
    );
}