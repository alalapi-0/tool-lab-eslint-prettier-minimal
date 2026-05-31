# tool-lab-eslint-prettier-minimal

用 **ESLint** 抓**可疑代码**（未使用变量、明显错误模式），用 **Prettier** 统一**排版**（引号、分号、换行）。二者分工不同，常一起出现在团队仓库里。

## 分工一览

| 工具     | 主要管什么           | 本仓库命令                        |
| -------- | -------------------- | --------------------------------- |
| ESLint   | 代码质量 / 潜在 bug  | `npm run lint`                    |
| Prettier | 纯格式（好看、一致） | `npm run format` / `format:check` |

## 这个最小实验验证什么

- `eslint.config.js`：ESLint 9 **扁平配置**（Flat Config）。
- `.prettierrc`：单引号 + 分号等团队偏好。
- `src/messy.js`：故意略乱，供你亲手跑格式化对比。

## 安装与运行

```bash
cd tool-lab-eslint-prettier-minimal
npm install
npm run lint          # 应通过（unused 行默认注释掉）
npm run format:check  # 可能对 messy.js 报格式差异
npm run format        # 写回统一格式后再 check 应通过
```

### 可选：亲手触发 ESLint 报错

打开 `src/messy.js`，取消 `// const unused = 99;` 的注释，再执行：

```bash
npm run lint
```

应看到 **no-unused-vars** 类提示；修复或重新注释后应恢复通过。

## 常见失败原因

| 现象                           | 可能原因                                                                                             |
| ------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `eslint` 找不到配置            | 需在仓库根目录执行；确认存在 `eslint.config.js`                                                      |
| Prettier 与 ESLint「规则打架」 | 格式交给 Prettier；ESLint 侧可用 `eslint-config-prettier` 关闭重叠规则（本最小实验未引入，保持简单） |

笔记：[`docs/NOTES.md`](./docs/NOTES.md)。
