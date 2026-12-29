import React from 'react';
import { createRoot } from 'react-dom/client';

//// @ts-ignore TS2882
import "./styles/main.scss";

const root = createRoot(document.body);
root.render(
    <>
        <nav>
            <Navigation/>
        </nav>
        <main>
            <h3>UI</h3>
        </main>
    </>
);
