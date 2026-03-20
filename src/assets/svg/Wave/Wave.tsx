import type { FC } from 'react';

import type { WaveProps } from './Wave.interface';

export const Wave: FC<WaveProps> = ({ className, ...props }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={4088.799} height="24mm" viewBox="0 0 1081.828 24" {...props}>
            <style>
                {`
                    @keyframes wave1 {
                        0%, 100% { transform: translateY(0); }
                        25% { transform: translateY(-0.3px) ; }
                        75% { transform: translateY(0.3px); }
                    }
                    
                    @keyframes wave2 {
                        0%, 100% { transform: translateY(0); }
                        25% { transform: translateY(1px); }
                        75% { transform: translateY(-1px); }
                    }
                    
                    @keyframes wave3 {
                        0%, 100% { transform: translateY(0); }
                        25% { transform: translateY(-0.3px); }
                        75% { transform: translateY(0.3px); }
                    }
                    
                    .wave-line-1 { animation: wave1 3s ease-in-out infinite; }
                    .wave-line-2 { animation: wave2 3.5s ease-in-out infinite; }
                    .wave-line-3 { animation: wave3 4s ease-in-out infinite; }
                `}
            </style>

            <g
                className="wave-line-1"
                style={{
                    display: 'inline',
                }}
            >
                <path
                    d="M1020 130s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5"
                    style={{
                        fill: 'none',
                        fillOpacity: 1,
                        fillRule: 'evenodd',
                        stroke: '#17aaab',
                        strokeWidth: 2,
                    }}
                    transform="translate(1.371 -124)"
                />
                <path
                    d="M0 130s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5"
                    style={{
                        opacity: 1,
                        fill: 'none',
                        fillOpacity: 1,
                        fillRule: 'evenodd',
                        stroke: '#17aaab',
                        strokeWidth: 2,
                    }}
                    transform="translate(1.371 -124)"
                />
                <path
                    d="M60 130s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M120 130s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M180 130s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M240 130s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M300 130s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M360 130s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M420 130s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M480 130s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M540 130s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M600 130s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M660 130s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M720 130s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M780 130s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M840 130s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M900 130s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M960 130s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5"
                    style={{
                        fill: 'none',
                        fillOpacity: 1,
                        fillRule: 'evenodd',
                        stroke: '#17aaab',
                        strokeWidth: 2,
                    }}
                    transform="translate(1.371 -124)"
                />
            </g>
            <g
                className="wave-line-2"
                style={{
                    display: 'inline',
                }}
            >
                <path
                    d="M1054.564 55.066s9.73-5 15-5c5.271 0 15 5 15 5s9.73 5 15 5c5.271 0 15-5 15-5"
                    style={{
                        fill: 'none',
                        fillOpacity: 1,
                        fillRule: 'evenodd',
                        stroke: '#17aaab',
                        strokeWidth: 2,
                    }}
                    transform="translate(-33.193 -43.153)"
                />
                <path
                    d="M34.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5"
                    style={{
                        opacity: 1,
                        fill: 'none',
                        fillOpacity: 1,
                        fillRule: 'evenodd',
                        stroke: '#17aaab',
                        strokeWidth: 2,
                    }}
                    transform="translate(-33.193 -43.153)"
                />
                <path
                    d="M94.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M154.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M214.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M274.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M334.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M394.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M454.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M514.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M574.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M634.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M694.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M754.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M814.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M874.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M934.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M994.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5"
                    style={{
                        fill: 'none',
                        fillOpacity: 1,
                        fillRule: 'evenodd',
                        stroke: '#17aaab',
                        strokeWidth: 2,
                    }}
                    transform="translate(-33.193 -43.153)"
                />
            </g>
            <g
                className="wave-line-3"
                style={{
                    display: 'inline',
                }}
            >
                <path
                    d="M1054.564 55.066s9.73-5 15-5c5.271 0 15 5 15 5s9.73 5 15 5c5.271 0 15-5 15-5"
                    style={{
                        fill: 'none',
                        fillOpacity: 1,
                        fillRule: 'evenodd',
                        stroke: '#17aaab',
                        strokeWidth: 2,
                    }}
                    transform="translate(-33.193 -37.066)"
                />
                <path
                    d="M34.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5"
                    style={{
                        opacity: 1,
                        fill: 'none',
                        fillOpacity: 1,
                        fillRule: 'evenodd',
                        stroke: '#17aaab',
                        strokeWidth: 2,
                    }}
                    transform="translate(-33.193 -37.066)"
                />
                <path
                    d="M94.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M154.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M214.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M274.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M334.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M394.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M454.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M514.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M574.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M634.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M694.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M754.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M814.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M874.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M934.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5M994.565 55.066s9.73-5 15-5 15 5 15 5 9.73 5 15 5 15-5 15-5"
                    style={{
                        fill: 'none',
                        fillOpacity: 1,
                        fillRule: 'evenodd',
                        stroke: '#17aaab',
                        strokeWidth: 2,
                    }}
                    transform="translate(-33.193 -37.066)"
                />
            </g>
        </svg>
    );
};
