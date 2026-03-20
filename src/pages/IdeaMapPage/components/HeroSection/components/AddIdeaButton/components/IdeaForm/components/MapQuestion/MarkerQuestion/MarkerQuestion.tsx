import { getMarkerIcon } from '@app/assets/svg';
import type { LatLngExpression } from 'leaflet';
import { useEffect, useState } from 'react';
import { Marker, useMapEvents } from 'react-leaflet';

import type { Coordinates } from '../MapQuestion.interface';

interface MarkerQuestionProps {
    onChange?: (value: Coordinates) => void;
    value?: Coordinates;
}
export const MarkerQuestion = ({ value, onChange }: MarkerQuestionProps) => {
    const [position, setPosition] = useState<LatLngExpression | null>(value || null);

    useEffect(() => {
        if (value == null) {
            setPosition(null);
        }
    }, [value]);

    const map = useMapEvents({
        click(e) {
            const eventTarget = e.originalEvent.target as Node;
            const controlElement = document.getElementById('controls-question-idea-form');

            if (eventTarget !== map.getContainer() && !controlElement?.contains(eventTarget)) {
                const { lat, lng } = e.latlng;
                setPosition([lat, lng]);
                if (onChange) {
                    onChange([lat, lng]);
                }
            }
        },
    });

    return position && <Marker icon={getMarkerIcon('red')} position={position} />;
};
