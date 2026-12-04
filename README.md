# hulane-sandbox-vue

Hulane 固定测试项目（Vue 3 + Vite + TS）。只用于流程测试：Workbench 登记、Hulane 工单、Worktree、PR Checks、合并演练、设计类 Agent 演练；不承载生产代码，不含 secrets。

- 远程：`github.com/hutong236/hulane-sandbox-vue`（私有）
- 页面：待办列表（增/删），开发服务 `127.0.0.1:4113`
- 测试：`npm ci && npm test`（vitest + @vue/test-utils，jsdom）
- 构建：`npm run build`（vue-tsc + vite）；静态检查：`npm run lint`
- Hulane 初始化产物：`.hulane/`、`plan/` 不入库；`.github/workflows/pr-checks.yml`、`.github/scripts/hulane-pr-checks.sh`、`.github/workflows/build-image.yml`、`opencode.json`、`.opencode/` 已入库

复位方式与使用规则见 hulane-opencode 仓库 `docs/05-测试基线与测试项目.md`。

2026-12-04 冒烟：验证 Hulane PR Checks / verify 工作流（本分支不合入）。
