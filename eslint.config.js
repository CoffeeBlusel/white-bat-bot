const js = require('@eslint/js');

module.exports = [
    js.configs.recommended,
    {
        languageOptions: {
            ecmaVersion: 'latest',
        },
        rules: {
            'semi': ['error', 'always'],
            'no-multi-spaces': 'error',
            'no-var': 'error',
            'prefer-const': 'error',
        },
    }
];