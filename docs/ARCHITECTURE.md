# NOVA AI 客服架构

仓库由 React 客服工作台 `apps/admin`、FastAPI 服务 `services/ai-service` 和工作台使用的共享资源包组成。CHUNG YIP 商城通过签名接口接入 AI 服务；本仓库不包含商城交易系统。

## Python 服务

```text
ai_service/
├── api/             FastAPI 路由、请求响应模型
├── application/     对话用例、工具编排、人工接管
├── domain/          会话、消息、引用、风险与策略模型
├── infrastructure/  模型、检索、邮箱和外部商城适配器
└── evaluation/      离线数据集、指标和回归评测
```

`domain` 不导入 FastAPI 或模型供应商 SDK。外部商城的客户与订单权限由商城后端校验，AI 服务只接受经过签名的业务上下文。

## 部署边界

`infra/compose/production.yml` 构建工作台与 AI 服务；可选 PostgreSQL 由根目录 `docker-compose.yml` 提供。部署说明见 [部署指南](DEPLOYMENT.md)。
