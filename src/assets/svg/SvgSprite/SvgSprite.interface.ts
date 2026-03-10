import type { SVGProps } from 'react';

export type NameSvg = 'close-icon-white';

export interface SvgSpriteProps extends SVGProps<SVGSVGElement> {
    name: NameSvg;
    className?: string;
}
