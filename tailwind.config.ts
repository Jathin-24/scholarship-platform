import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { ink:'#123B70', forest:'#087FE5', sage:'#F3FAFE', paper:'#F8FCFF', line:'#DFF1FC' }, boxShadow: { soft:'0 12px 35px rgba(8,127,229,.09)' } } }, plugins: [] };
export default config;
