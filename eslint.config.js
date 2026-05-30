const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
    js.configs.recommended,
    {
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'script', // IMPORTANT for require()
            globals: {
                ...globals.node
            }
        },
        rules: {
            'semi': ['error', 'always'],
            'no-multi-spaces': 'error',
            'no-var': 'error',
            'prefer-const': 'error',
        },
    }
];