import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
        tailwindcss(),
    ],
    server: {
        // Escucha en la red local durante "npm run dev". El cliente HMR usa
        // el hostname de la página, así que también funciona por IP LAN.
        host: true,
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});
