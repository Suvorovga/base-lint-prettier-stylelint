// import { CloseIconSmall } from '@app/common';
import { CloseIconWhite } from '@app/assets/svg';
import { Close, Content, Portal, Root, Title } from '@radix-ui/react-dialog';
import { Root as VisuallyHidden } from '@radix-ui/react-visually-hidden';
import clsx from 'clsx';
import { useEffect } from 'react';

import type { DialogProps } from './Dialog.interface';
import styles from './Dialog.module.css';

export const Dialog = ({ title, className, children, open, ...props }: DialogProps) => {
    useEffect(() => {
        const page = document.documentElement;

        if (open) {
            page.style.overflow = 'hidden';
        }

        return () => {
            page.style.overflow = 'auto';
        };
    }, [open]);

    return (
        <Root {...props} open={open}>
            <Portal>
                <div className={styles.dialog__overlay} />
                <Content className={styles.dialog} aria-describedby={undefined}>
                    <VisuallyHidden>
                        <Title>{title}</Title>
                    </VisuallyHidden>
                    <div className={styles.dialog__header}>
                        {title && <h3 className={styles.dialog__title}>{title}</h3>}
                        <Close className={styles.dialog__close}>
                            <CloseIconWhite />
                        </Close>
                    </div>
                    <div className={clsx(styles.dialog__content, className)}>{children}</div>
                </Content>
            </Portal>
        </Root>
    );
};
