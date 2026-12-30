import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync } from 'node:fs'

const metadata = JSON.parse(
  readFileSync(
    new URL('../model/metadata.json', import.meta.url),
    'utf-8'
  )
)

export default defineConfig({

  plugins: [
    react(),
    tailwindcss(),
  ],

  server: {
    proxy: {
      '/api': {
        target:
          'https://heart-disease-fastapi-gij8.onrender.com',

        changeOrigin: true,
        secure: true,
        timeout: 120000,
        proxyTimeout: 120000,

        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },

  define: {

    'import.meta.env.MODEL_STATS': JSON.stringify({

      accuracy: metadata.accuracy,
      f1: metadata.f1_score,
      auc: metadata.roc_auc,

      features: metadata.features.length,

      algorithm: metadata.model_type,

      training: metadata.train_rows,
      testing: metadata.test_rows,

      confusionMatrix: metadata.confusion_matrix,

      featureNames: metadata.features,

      version: metadata.model_version,

      sklearnVersion: metadata.scikit_learn_version,

    }),

  },

})