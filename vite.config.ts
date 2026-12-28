import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({plugins:[react()],base:'/Perceptron-Playground-app/',build:{rollupOptions:{output:{manualChunks:{math:['katex'],charts:['chart.js'],react:['react','react-dom','react-router-dom']}}}}})
