import { createElectronRouter } from 'electron-router-dom'

export const { Router, registerRoute, settings } = createElectronRouter({
    port: 3000,

    types: {
        ids: ['main', 'about'],
        queryKeys: ['version'],
    },
});
