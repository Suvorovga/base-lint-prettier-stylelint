import { useEffect } from 'react';

import type { useLockBodyScrollProps } from './useLockBodyScroll.interface';

export const useLockBodyScroll = ({ shouldLock }: useLockBodyScrollProps): void => {
    useEffect(() => {
        if (shouldLock) {
            // Сохраняем текущее значение overflow
            const originalStyle = window.getComputedStyle(document.body).overflow;

            // Запоминаем ширину скролла для компенсации
            const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;

            // Блокируем скролл
            document.body.style.overflow = 'hidden';
            document.body.style.paddingRight = `${scrollBarWidth}px`;

            // Восстанавливаем при размонтировании
            return () => {
                document.body.style.overflow = originalStyle;
                document.body.style.paddingRight = '0px';
            };
        }
    }, [shouldLock]);
};
