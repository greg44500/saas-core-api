import { loadEnv } from 'vite';
import { defineConfig } from 'vitest/config';

export default defineConfig(({ mode }) => ({
    test: {
        env: {
            ...loadEnv(mode, process.cwd(), ''),
            NODE_ENV: 'test',
            HTTP_TRUST_PROXY: 'none',
            PUBLIC_REGISTRATION_ENABLED: 'true',
            HTTP_BIND_HOST: '127.0.0.1',
            SMTP_HOST: '127.0.0.1',
            SMTP_PORT: '1025',
            SMTP_SECURE: 'false',
            SMTP_USER: 'vitest-user',
            SMTP_PASSWORD: 'vitest-password',
            SMTP_FROM_EMAIL: 'no-reply@example.test',
            SMTP_FROM_NAME: 'SAAS Core Vitest',
        },
        // Backend integration tests share one MongoDB test database.
        // Serializing files prevents one test file from deleting another's fixtures.
        fileParallelism: false,
    },
}));