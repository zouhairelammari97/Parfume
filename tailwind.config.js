@@ -0,0 +1,24 @@
/** @type {import('tailwindcss').Config} */
module.exports = {
content: [
    "./src/**/*.{js,jsx,ts,tsx}",
],
darkMode: 'class',
theme: {
    extend: {
    colors: {
        luxury: {
        purple: '#6d00ff',
        gold: '#d4af37',
        darkPurple: '#4a0080',
        lightGold: '#f4e5c2',
        }
    },
    fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        inter: ['Inter', 'sans-serif'],
    }
    },
},
plugins: [],
}