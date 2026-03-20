import type { FC } from 'react';

import type { BoatProps } from './Boat.interface';

export const Boat: FC<BoatProps> = ({ className, fill = '#17aaab', ...props }) => {
    return (
        <svg
            className={className}
            xmlns="http://www.w3.org/2000/svg"
            width={42}
            height={42}
            viewBox="0 0 84 82.407402"
            version="1.1"
            id="svg1"
            fill={fill}
            {...props}
        >
            <defs id="defs1" />
            <g id="layer1" transform="translate(-28.000001,-47.59259)">
                <path
                    style={{
                        fill: fill,
                        fillOpacity: '1',
                        fillRule: 'evenodd',
                        stroke: '#000000',
                        strokeWidth: '0',
                    }}
                    d="m 75.000002,105 h 5 c 0,0 0,0 -2e-6,-55.000003 -10e-7,-14.999998 -49.999999,45 -39.999998,45 H 75 Z"
                    id="path3"
                />
                <path
                    style={{
                        fill: fill,
                        fillOpacity: '1',
                        fillRule: 'evenodd',
                        stroke: '#000000',
                        strokeWidth: '0',
                    }}
                    d="M 28.000001,107.00001 H 112 l -11,10 H 39.000002 Z"
                    id="path4"
                />
                <path
                    style={{
                        fill: fill,
                        fillOpacity: '1',
                        fillRule: 'evenodd',
                        stroke: '#000000',
                        strokeWidth: '0',
                    }}
                    d="m 42.08333,120 h 55.833343 l -11.16667,9.99999 H 53.249999 Z"
                    id="path5"
                />
            </g>
        </svg>
    );
};
