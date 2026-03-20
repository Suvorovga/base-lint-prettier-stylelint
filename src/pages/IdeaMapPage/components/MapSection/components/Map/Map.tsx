import 'leaflet/dist/leaflet.css';

import { getMarkerIcon } from '@app/assets/svg';
import geoDataLaishevo from '@app/common/constants/laishevo.json';
import geoDataMo from '@app/common/constants/mo.json';
import type { FC } from 'react';
import { GeoJSON, MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';

import { Controls } from './Controls';
import { CustomPopup } from './CustomPopup';
import { MAP_CONSTANTS } from './Map.constants';
import type { MapProps } from './Map.interface';
import styles from './Map.module.css';

export const Map: FC<MapProps> = ({ items }) => {
    const getGeoStyleLaishevo = () => {
        return {
            color: '#17aaab', // Цвет линии
            weight: 2, // Толщина линии
            opacity: 1, // Прозрачность линии
            fillColor: '#17aaab', // Цвет заливки
            fillOpacity: 0, // Прозрачность заливки
        };
    };

    const getGeoStyleMo = () => {
        return {
            color: '#17aaab', // Цвет линии
            weight: 1, // Толщина линии
            opacity: 1, // Прозрачность линии
            fillColor: '#17aaab', // Цвет заливки
            fillOpacity: 0, // Прозрачность заливки
        };
    };

    return (
        <MapContainer
            id={`map-root-page`}
            className={styles.map__container}
            center={MAP_CONSTANTS.mapCenter}
            zoom={MAP_CONSTANTS.mapZoom}
        >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {items.map((item) => (
                <Marker icon={getMarkerIcon(item.color)} key={item.uuid} position={[item.lat, item.lng]}>
                    <Popup>
                        <CustomPopup item={item} />
                    </Popup>
                </Marker>
            ))}

            {geoDataMo && <GeoJSON key="mo-boundary" style={getGeoStyleMo} data={geoDataMo as never} />}

            {geoDataLaishevo && (
                <GeoJSON key="laishevo-boundary" style={getGeoStyleLaishevo} data={geoDataLaishevo as never} />
            )}

            <Controls />
        </MapContainer>
    );
};
