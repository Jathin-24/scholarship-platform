import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { ink:'#17211b', forest:'#315b43', sage:'#eaf1e8', paper:'#fafbf8', line:'#e4e9e2' }, boxShadow: { soft:'0 12px 35px rgba(28,48,34,.07)' } } }, plugins: [] };
export default config;
