// 故意写得略乱：先跑 npm run format 看 Prettier 如何统一风格。
// 再取消下一行注释，跑 npm run lint，观察 ESLint 对「未使用变量」的报错。

export function shout(name) {
  return 'Hi ' + name;
}

// const unused = 99;
