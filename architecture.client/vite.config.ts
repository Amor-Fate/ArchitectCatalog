import { fileURLToPath, URL } from 'node:url';

import { defineConfig } from 'vite';
import plugin from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import child_process from 'child_process';
import { env } from 'process';

const baseFolder =
    env.APPDATA !== undefined && env.APPDATA !== ''
        ? `${env.APPDATA}/ASP.NET/https`
        : `${env.HOME}/.aspnet/https`;

const certificateName = "architecture.client";
const certFilePath = path.join(baseFolder, `${certificateName}.pem`);
const keyFilePath = path.join(baseFolder, `${certificateName}.key`);

// Only create certificates in development mode
if (process.env.NODE_ENV !== 'production') {
    if (!fs.existsSync(baseFolder)) {
        fs.mkdirSync(baseFolder, { recursive: true });
    }

    if (!fs.existsSync(certFilePath) || !fs.existsSync(keyFilePath)) {
        if (0 !== child_process.spawnSync('dotnet', [
            'dev-certs',
            'https',
            '--export-path',
            certFilePath,
            '--format',
            'Pem',
            '--no-password',
        ], { stdio: 'inherit', }).status) {
            throw new Error("Could not create certificate.");
        }
    }
}

const target = env.ASPNETCORE_HTTPS_PORT ? `https://localhost:${env.ASPNETCORE_HTTPS_PORT}` :
    env.ASPNETCORE_URLS ? env.ASPNETCORE_URLS.split(';')[0] : 'https://localhost:7125';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [plugin()],
    optimizeDeps: {
        exclude: ['@vidstack/react', 'video-react']
    },
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
        }
    },
    server: {
        proxy: {
            '^/buildings': {
                target,
                secure: false,
                changeOrigin: true
            },

            '^/categories': {
                target,
                secure: false,
                changeOrigin: true
            },

            '^/status': {
                target,
                secure: false,
                changeOrigin: true
            },

            '^/auth': {
                target,
                secure: false,
                changeOrigin: true
            },

            '^/misc': {
                target,
                secure: false,
                changeOrigin: true
            },
            '^/offices': {
                target,
                secure: false,
                changeOrigin: true
            },
            '^/contact-me': {
                target,
                secure: false,
                changeOrigin: true
            },
            '^/swagger': {
                target,
                secure: false
            },

        },
        port: parseInt(env.DEV_SERVER_PORT || '64740'),
        // Only use HTTPS in development when certificates exist
        ...(process.env.NODE_ENV !== 'production' && fs.existsSync(keyFilePath) && fs.existsSync(certFilePath) ? {
            https: {
                key: fs.readFileSync(keyFilePath),
                cert: fs.readFileSync(certFilePath),
            }
        } : {})
    }
})
