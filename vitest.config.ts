import {defineConfig} from 'vitest/config';
import path from 'node:path';
import {storybookTest} from '@storybook/addon-vitest/vitest-plugin';
import {playwright} from '@vitest/browser-playwright';
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    resolve: {tsconfigPaths: true},
    plugins: [tailwindcss()],
    test: {
        projects: [
            {
                extends: true,
                plugins: [
                    // The plugin will run tests for the stories defined in your Storybook config
                    // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
                    storybookTest({configDir: path.join(import.meta.dirname, '.storybook')}),
                ],
                test: {
                    name: 'storybook',
                    browser: {
                        enabled: true,
                        headless: true,
                        provider: playwright({}),
                        instances: [{browser: 'chromium'}],
                    },
                },
            },
            {
                extends: true,
                test: {
                    name: 'unit',
                    include: ['src/**/*.test.{ts,tsx}']
                }
            }
        ],
    },
});
