import '@app/css/normalize.css';
import '@app/css/index.css';

import { BrowserRouter } from 'react-router-dom';

import { RootProvider } from './app/providers/RootProvider';
import { Router } from './app/router';

export const App = () => {
    return (
        <RootProvider>
            <BrowserRouter>
                <Router />
            </BrowserRouter>
        </RootProvider>
    );
};
