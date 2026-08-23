# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

````js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    # Full-Stack Developer Portfolio

    React, TypeScript, and Vite foundation for a single-page developer portfolio.

    ## Structure

    - `src/components/`: reusable UI, navigation, and section components
    - `src/layout/`: page-level layout composition
    - `src/data/`: structured portfolio content ready to be filled in
    - `src/types/`: shared TypeScript domain interfaces
    - `src/assets/profile/`: profile imagery
    - `src/assets/projects/`: project imagery
    - `src/assets/cv/`: replaceable CV files
    - `src/assets/icons/`: local icon assets

    The portfolio uses section IDs and native anchor links for navigation. A router is intentionally not included while the site remains a single page.

    ## Commands

    ```bash
    npm run dev
    npm run build
    npm run lint
    ```
You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:
````
