import { createRequire } from 'node:module';
import { dirname } from 'node:path';
import { defineConfig, mergeConfig } from 'vitest/config';

import base from './vitest.config';

export default mergeConfig(
    base,
    defineConfig({
        resolve: {
            alias: {
                'zod/v3': dirname(createRequire(import.meta.url).resolve('zod/package.json')),
            },
        },
        test: {
            exclude: ['test/zod-mini.test.ts'],
            typecheck: { tsconfig: './tsconfig.zod3.json' },
        },
    })
);
