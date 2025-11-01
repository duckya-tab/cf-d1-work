import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
    plugins: [vue()],
    build: {
        outDir: 'public/assets',
        emptyOutDir: true,
        lib: {
            entry: '/src/app.ts',
            formats: ['es'],
            fileName: 'app'
        },
        rollupOptions: {
            external: [],
            output: {
                assetFileNames: '[name].[ext]'
            }
        }
    }
});
