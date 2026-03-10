import '@app/css/normalize.css';
import '@app/css/index.css';

import { BrowserRouter } from 'react-router-dom';

import { Router } from './router';

export const App = () => {
    return (
        <BrowserRouter>
            <Router />
        </BrowserRouter>
    );
};
