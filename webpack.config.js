const path = require('path');

module.exports = {
    entry: path.join(__dirname, 'examples/src/index.tsx'),
    module: {
        rules: [
            {
                test: /\.(ts|tsx)$/,
                use: 'ts-loader',
                exclude: /node_modules/,
            },
            {
                test: /\.svg$/,
                type: 'asset/inline',
            },
            {
                test: /\.css$/,
                use: [
                    'style-loader',
                    'css-loader',
                ],
            },
        ],
    },
    resolve: {
        extensions: ['.js', '.jsx', '.ts', '.tsx'],
    },
    devServer: {
        static: path.join(__dirname, 'examples/src'),
        port: 3001,
    },
};
