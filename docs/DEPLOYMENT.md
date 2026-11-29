# 部署指南

当前仓库的生产 Compose 只构建 NOVA AI 客服工作台和 Python AI 服务，不再包含旧版商城服务。

从 `.env.example` 准备部署环境变量，并在目标环境注入真实密钥。先运行 `make verify`，再使用 `docker compose -f docker-compose.yml -f infra/compose/production.yml build` 构建，随后用相同的文件参数执行 `up -d`。根目录 Compose 提供可选 PostgreSQL，用于持久保存 AI 对话。

发布后检查工作台 `/healthz` 与 AI 服务 `/ready`，并确认 CHUNG YIP 商城的签名接入可用。密钥保存在部署环境，不写入仓库或镜像。
