import  adapter  from '@sveltejs/adapter-netlify';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import {sveltekit} from '@sveltejs/kit/vite';
export default defineConfig({
	plugins: [tailwindcss(), sveltekit({
		adapter: adapter({
			edge: false,
			nodeVersion: 'nodejs24.x',
			split: false,
			publishs: 'build',
		})
	})]
});