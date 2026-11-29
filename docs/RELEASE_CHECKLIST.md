# AI 客服发布验收清单

## 仓库检查

- [ ] `pnpm install --frozen-lockfile`、`pnpm lint`、`pnpm typecheck`、`pnpm build` 通过
- [ ] Python Ruff、mypy 与 pytest 通过
- [ ] Compose 配置解析通过，镜像构建只包含工作台和 AI 服务
- [ ] CHUNG YIP 商城签名接入与客服会话回归通过

## 目标环境检查

- [ ] 现有客服会话、邮箱和知识库数据可读
- [ ] 工作台 `/healthz` 与 AI 服务 `/ready` 通过
- [ ] 备份、隔离恢复和回滚演练通过
- [ ] 浏览器响应式、键盘操作、错误处理和日志脱敏检查通过

仓库检查通过不代表目标环境验收完成。
