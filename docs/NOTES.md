# 学习笔记（NOTES）

## 为什么 ESLint 9 用 `eslint.config.js`

旧版 `.eslintrc.*` 仍常见，但新项目更推荐 **Flat Config**：一个数组导出多条规则块，和 `ignores` 写在一起更清晰。

## Prettier 不是「修 bug」

它不会帮你发现逻辑错误；只会把 `return 'Hi '+name` 排版成团队约定样式。质量门禁仍靠 ESLint + 测试。

## 编辑器里怎么配合

VS Code / Cursor 可装 ESLint、Prettier 扩展，并开启「保存时 format」——本仓库命令行流程与编辑器效果应对齐同一套配置。
