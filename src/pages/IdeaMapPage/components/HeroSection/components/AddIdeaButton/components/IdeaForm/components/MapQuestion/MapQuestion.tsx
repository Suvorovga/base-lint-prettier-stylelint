import geoDataLaishevo from '@app/common/constants/laishevo.json';
import geoDataMo from '@app/common/constants/mo.json';
import { MAP_CONSTANTS } from '@app/pages/IdeaMapPage/components/MapSection/components/Map/Map.constants';
import { Controller, useFormContext } from 'react-hook-form';
import { GeoJSON, MapContainer, TileLayer } from 'react-leaflet';

import { ControlsQuestion } from './Controls';
import type { MapQuestionProps } from './MapQuestion.interface';
import styles from './MapQuestion.module.css';
import { MarkerQuestion } from './MarkerQuestion';

export const MapQuestion = ({ name }: MapQuestionProps) => {
    const { control } = useFormContext();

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
        <Controller
            name={name}
            control={control}
            render={({ field: { onChange, value } }) => (
                <MapContainer
                    id={`map-idea-page`}
                    className={styles.map__container}
                    center={MAP_CONSTANTS.mapCenter}
                    zoom={MAP_CONSTANTS.mapZoom}
                >
                    {geoDataMo && <GeoJSON key="mo-boundary" style={getGeoStyleMo} data={geoDataMo as never} />}

                    {geoDataLaishevo && (
                        <GeoJSON key="laishevo-boundary" style={getGeoStyleLaishevo} data={geoDataLaishevo as never} />
                    )}

                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    <MarkerQuestion onChange={onChange} value={value} />
                    <ControlsQuestion />
                </MapContainer>
            )}
        />
    );
};
