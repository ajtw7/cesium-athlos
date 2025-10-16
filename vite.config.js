import { defineConfig } from 'vite';
import { viteStaticCopy } from 'vite-plugin-static-copy';

export default defineConfig({
  plugins: [
    viteStaticCopy({
      targets: [
        { src: 'node_modules/cesium/Build/Cesium/Assets', dest: 'Cesium' },
        { src: 'node_modules/cesium/Build/Cesium/Widgets', dest: 'Cesium' },
        { src: 'node_modules/cesium/Build/Cesium/Workers', dest: 'Cesium' },
        { src: 'node_modules/cesium/Build/Cesium/ThirdParty', dest: 'Cesium' }
      ]
    })
  ],
  server: { open: true }
});