# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

```
dashboard
├─ README.md
├─ eslint.config.js
├─ index.html
├─ package-lock.json
├─ package.json
├─ public
│  ├─ index.html
│  ├─ logo.png
│  └─ robots.txt
├─ src
│  ├─ components
│  │  ├─ Apps.jsx
│  │  ├─ AuthPage.jsx
│  │  ├─ BuyActionWindow.css
│  │  ├─ BuyActionWindow.jsx
│  │  ├─ Dashboard.jsx
│  │  ├─ DoughnutChart.jsx
│  │  ├─ Funds.jsx
│  │  ├─ GeneralContext.jsx
│  │  ├─ Holdings.jsx
│  │  ├─ Home.jsx
│  │  ├─ Menu.jsx
│  │  ├─ Orders.jsx
│  │  ├─ Positions.jsx
│  │  ├─ Summary.jsx
│  │  ├─ TopBar.jsx
│  │  ├─ VerticalChart.jsx
│  │  └─ WatchList.jsx
│  ├─ data
│  │  └─ data.js
│  ├─ index.css
│  ├─ main.jsx
│  └─ utils
│     └─ utils.js
└─ vite.config.js

```