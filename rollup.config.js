import typescript from "@rollup/plugin-typescript";
import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import json from "@rollup/plugin-json";
import del from "rollup-plugin-delete";

export default {
    input: "src/index.ts",
    output: {
        file: "dist/index.js",
        format: "es",
        sourcemap: process.env.NODE_ENV == "prod" ? false : true,
    },

    plugins: [
        json(),
        commonjs(),
        resolve(),
        del({
            targets: "dist/*",
        }),
        typescript({
            sourceMap: process.env.NODE_ENV == "prod" ? false : true,
            inlineSourceMap: process.env.NODE_ENV == "prod" ? false : true,
        }),
    ],
};
