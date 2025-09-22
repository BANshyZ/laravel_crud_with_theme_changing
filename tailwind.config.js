/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: 'class',
    content: [
        "./resources/**/*.blade.php",
        "./resources/**/*.js",
        "./resources/views/**/*.blade.php",
        "./resources/views/components/**/*.blade.php",
    ],
    theme: {
        extend: {},
    },
    plugins: [],
}
