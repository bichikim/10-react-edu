# React Education Project

React 학습을 위한 교육용 프로젝트입니다. React의 핵심 개념들을 단계별로 학습할 수 있도록 구성되어 있습니다.

## Tech Stack

- **React** 19.1.0
- **TypeScript** 5.7.2
- **Vite** 6.2.5
- **React Router** 7.5.0
- **React Query** (@tanstack/react-query) 5.71.1
- **Tailwind CSS** 4.0.17
- **Vitest** 1.6.1
- **Immer** 10.1.1
- **Axios** 1.8.4

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

### Testing

```bash
npx vitest
```

### Linting

```bash
npm run lint
```

## Project Structure

```
src/
├── routes/
│   ├── content1/     # JSX, Components, Props
│   ├── content2/     # State, Rendering, Hooks
│   ├── content3/     # useEffect, Refs, Custom Hooks
│   ├── content4/     # Context, Suspense, Error Boundary
│   ├── content6/     # Immer
│   └── mini-project/ # Movie Search Project
├── utils/
│   └── api/          # API utilities
└── App.tsx           # Main app with routing
```

## Learning Contents

- **Content1**: JSX, Components, Props, Events
- **Content2**: State Management, Rendering, useReducer
- **Content3**: useEffect, Refs, Custom Hooks
- **Content4**: Context API, Suspense, Error Boundary, Debounce/Throttle
- **Content6**: Immer for immutable updates
- **Mini Project**: Movie search application using React Query

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config({
  extends: [
    // Remove ...tseslint.configs.recommended and replace with this
    ...tseslint.configs.recommendedTypeChecked,
    // Alternatively, use this for stricter rules
    ...tseslint.configs.strictTypeChecked,
    // Optionally, add this for stylistic rules
    ...tseslint.configs.stylisticTypeChecked,
  ],
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config({
  plugins: {
    // Add the react-x and react-dom plugins
    'react-x': reactX,
    'react-dom': reactDom,
  },
  rules: {
    // other rules...
    // Enable its recommended typescript rules
    ...reactX.configs['recommended-typescript'].rules,
    ...reactDom.configs.recommended.rules,
  },
})
```
