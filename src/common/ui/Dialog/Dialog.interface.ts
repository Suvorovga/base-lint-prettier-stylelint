import type { DialogProps as DialogPrimitiveProps } from '@radix-ui/react-dialog';

export interface DialogProps extends DialogPrimitiveProps {
    title?: string;
    className?: string;
    description?: string;
}
