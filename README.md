# SakuGwej Frontend

Frontend for SakuGwej, a web application for managing and tracking your personal finances.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur) + [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin).

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin) to make the TypeScript language service aware of `.vue` types.

If the standalone TypeScript plugin doesn't feel fast enough to you, Volar has also implemented a [Take Over Mode](https://github.com/johnsoncodehk/volar/discussions/471#discussioncomment-1361669) that is more performant. You can enable it by the following steps:

1. Disable the built-in TypeScript Extension
   1. Run `Extensions: Show Built-in Extensions` from VSCode's command palette
   2. Find `TypeScript and JavaScript Language Features`, right click and select `Disable (Workspace)`
2. Reload the VSCode window by running `Developer: Reload Window` from the command palette.

## Customize configuration

See [Vite Configuration Reference](https://vitejs.dev/config/).

## Project Tree

```sh
.
├── public
│   └── favicon.ico
├── src
│   ├── assets
│   │   ├── icons
│   │   ├── base.css
│   │   ├── main.css
│   │   ├── switch.css
│   │   └── logo.svg
│   ├── components
│   │   ├── __tests__
│   │   ├── desktop
│   │   │   ├── CatatanDesktop.vue
│   │   │   ├── HomeDesktop.vue
│   │   │   ├── HutangDesktop.vue
│   │   │   ├── ProfileDesktop.vue
│   │   │   └── RekeningDesktop.vue
│   │   ├── item
│   │   │   ├── auth
│   │   │   │   ├── LoginComponent.vue
│   │   │   │   └── RegisterComponent.vue
│   │   │   ├── catatan
│   │   │   │   ├── container
│   │   │   │   ├── section
│   │   │   │   ├── Catatan.vue
│   │   │   │   ├── CatatanItem.vue
│   │   │   │   ├── TambahCatatan.vue
│   │   │   │   ├── TambahPemasukan.vue
│   │   │   │   └── TambahPengeluaran.vue
│   │   │   ├── header
│   │   │   │   └── HeaderMobile.vue
│   │   │   ├── home
│   │   │   │   ├── card
│   │   │   │   ├── container
│   │   │   │   └── Home.vue
│   │   │   ├── hutang
│   │   │   │   ├── bar
│   │   │   │   ├── container
│   │   │   │   ├── Hutang.vue
│   │   │   │   ├── HutangItem.vue
│   │   │   │   ├── TambahHutang.vue
│   │   │   │   ├── TambahHutangPiutang.vue
│   │   │   │   └── TambahPiutang.vue
│   │   │   ├── navigation
│   │   │   │   ├── MobileNavigationBar.vue
│   │   │   │   └── NavigationBar.vue
│   │   │   ├── profile
│   │   │   │   ├── mobile
│   │   │   │   ├── EditPasswordDialog.vue
│   │   │   │   ├── ExportImport.vue
│   │   │   │   ├── GeneralDesktop.vue
│   │   │   │   ├── NotificationComponent.vue
│   │   │   │   ├── SettingCard.vue
│   │   │   │   ├── ThemeComponent.vue
│   │   │   │   └── ThemeDialog.vue
│   │   │   ├── rekening
│   │   │   │   ├── bar
│   │   │   │   ├── container
│   │   │   │   ├── RekeningMobile.vue
│   │   │   │   └── TambahRekening.vue
│   │   │   └── selection
│   │   │       └── SelectionBar.vue
│   ├── router
│   │   └── index.ts
│   ├── stores
│   │   └── theme.ts
│   ├── utils
│   │   ├── databaseRepository.ts
│   │   └── parse.ts
│   ├── views
│   │   ├── CatatanView.vue
│   │   ├── HomeView.vue
│   │   ├── HutangView.vue
│   │   ├── LoginView.vue
│   │   ├── ProfileView.vue
│   │   ├── RegisterView.vue
│   │   └── RekeningView.vue
│   ├── App.vue
│   ├── Constants.vue
│   ├── Types.vue
│   └── main.ts
├── .eslintrc.cjs
├── docker-compose.yml
├── Dockerfile
├── index.html
├── package.json
├── README.md
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
