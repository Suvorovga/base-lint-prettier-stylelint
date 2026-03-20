import L from 'leaflet';

export const getMarkerIcon = (color: string) => {
    // Базовая SVG иконка маркера
    const svgTemplate = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
            <path fill="${color}" d="M16 0C9.2 0 4 5.2 4 12c0 8 12 20 12 20s12-12 12-20c0-6.8-5.2-12-12-12zm0 16c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z"/>
            <circle fill="white" cx="16" cy="12" r="2"/>
        </svg>
    `;

    return L.divIcon({
        html: svgTemplate,
        className: 'custom-marker',
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
    });
};
