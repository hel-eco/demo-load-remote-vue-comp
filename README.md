# demo-load-remote-vue-comp

## Project setup

```
pnpm install
```

### Compiles and hot-reloads for development

```
pnpm serve
```

### Compiles and minifies for production

```
pnpm build
```

### Lints and fixes files

```
pnpm lint
```

### 本地调试

启动服务器

```ts
 await preFetchLib("hel-tpl-remote-vue-comps", {
    custom: {
        host: 'http://localhost:7001',
        enable: true,
        // 如联调模块因为一些配置不当（ 例如 LIB_NAME 配置和调用者匹配不上 ）导致无法加载，可设置custom.trust=true告诉 sdk 相信模板模块就是需要加载的模块
        trust: true,
    },
});
```
