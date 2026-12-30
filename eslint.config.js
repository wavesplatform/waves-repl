const tseslint = require('typescript-eslint');

module.exports = [
    { ignores: ['dist/**', 'build/**'] },
    {
        files: ['**/*.{ts,tsx,js,jsx}'],
        languageOptions: { parser: tseslint.parser },
        plugins: { '@typescript-eslint': tseslint.plugin },
        rules: {
            '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }]
        }
    }
];
