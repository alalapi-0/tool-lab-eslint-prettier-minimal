# 运行记录

## 本机环境

- 操作系统：macOS 26.3.1（darwin）
- Node 版本：v25.6.1
- 是否需要账号：否
- 是否需要 API Key：否

## 运行命令

```
npm install
npm run lint
npm run format
npm run format:check
```

## 运行结果

（2026-05-19）`eslint .` 通过；`prettier --check` 在 `format` 后通过。

## 报错记录

无（本次自检）。取消 `src/messy.js` 里 `unused` 注释可复现 ESLint 告警（见 README）。

## 我是否真正理解了这个工具的一句话总结

ESLint 盯逻辑与坏味道，Prettier 统一排版；两者分工不同，常一起构成提交前的质量门禁。
