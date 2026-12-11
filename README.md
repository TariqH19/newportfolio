# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## AIB sandbox JWKS

The public JWKS endpoints are served directly from `public/.well-known/`:

- `/.well-known/jwks.json` publishes the RSA-2048 public signing key using `PS256` and an RFC 7638 thumbprint as its `kid`.
- `/.well-known/jwks-revoked.json` is an empty JWKS set, as the AIB sandbox requires the URL but does not use revoked keys.

The private key was generated once and is kept outside the repository in local secret storage (`~/Library/Application Support/tariq-portfolio/secrets/aib-pisp-sandbox-private.pem`, file mode `0600`). Do not commit it, put it in `public/`, expose it through `VITE_*` variables, or bundle it in the browser. The portfolio has no backend; use a backend/local secret store for any signing operation. The `.gitignore` rules exclude common local private-key files. Rotate keys deliberately by replacing the key in local secret storage and updating the public JWKS; do not generate keys during builds or deployments.

References: [AIB Developer Portal](https://developer.aib.ie/) and its [current Open Banking API profile](https://openbankinguk.github.io/read-write-api-site3/v4.0.1/).

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
