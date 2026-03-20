import type { LatLngExpression } from 'leaflet';

interface mapConstants {
    mapCenter: LatLngExpression;
    mapZoom: number;
}

export const MAP_CONSTANTS: mapConstants = {
    mapCenter: [55.425917079831966, 49.52161999999996],
    mapZoom: 12,
};
