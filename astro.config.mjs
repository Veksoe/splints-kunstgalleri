// @ts-check
import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';

// https://astro.build/config
export default defineConfig({
    // site: "https://www.example.com",
    base: "./",
    trailingSlash: "always",
    integrations: [vue()],
    site: 'https://veksoe.github.io',
});
