import React from 'react';
import { createRoot } from 'react-dom/client';

import { Routes } from './routes'

const root = createRoot(document.body);
root.render(
    <React.StrictMode>
        <Routes />
    </React.StrictMode>
);
