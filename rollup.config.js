import copy from "rollup-plugin-copy"
import minifyHTML from "@lit-labs/rollup-plugin-minify-html-literals"
import resolve from "@rollup/plugin-node-resolve"
import terser from "@rollup/plugin-terser"

export default [
    {
        input: 'js/export.js',
        output: {
            file: 'dist/ueblueprint.js',
            format: 'es'
        },
        plugins: [
            resolve({ browser: true }),
            copy({
                targets: [{
                    src: ["assets/fonts/*"],
                    dest: "dist/font"
                }]
            })
        ]
    },
    {
        input: 'js/export.js',
        output: {
            file: 'dist/ueblueprint.min.js',
            format: 'es'
        },
        plugins: [
            resolve({ browser: true }),
            minifyHTML({
                options: {
                    minifyOptions: {
                        minifyCSS: false,
                    },
                },
            }),
            terser({
                ecma: 2022,
                module: true,
                compress: {
                    passes: 2,
                },
            }),
            copy({
                targets: [{
                    src: ["assets/fonts/*"],
                    dest: "dist/font"
                }]
            })
        ]
    }
]
