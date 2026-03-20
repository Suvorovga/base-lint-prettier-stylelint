import { queryClient } from '@app/api/queryClient';
import { QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { ToastContainer } from 'react-toastify';

interface RootProviderProps {
    children: ReactNode;
}

export const RootProvider = ({ children }: RootProviderProps) => {
    return (
        <QueryClientProvider client={queryClient}>
            {children}
            <ToastContainer position="bottom-right" autoClose={5000} closeOnClick={true} pauseOnFocusLoss draggable />
        </QueryClientProvider>
    );
};
