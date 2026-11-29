.PHONY: install dev infra-up infra-down build test lint verify scripts eval embeddings

install:
	pnpm install
	python3 -m pip install -e 'services/ai-service[dev]'

dev:
	pnpm dev

infra-up:
	docker compose up -d postgres

infra-down:
	docker compose down

build:
	pnpm build

test:
	python3 -m pytest services/ai-service

lint:
	pnpm lint
	python3 -m ruff check services/ai-service
	python3 -m mypy services/ai-service/src

verify:
	./scripts/verify.sh

scripts:
	cd services/ai-service && PYTHONPATH=src python3 -m ai_service.prompts.export

eval:
	cd services/ai-service && PYTHONPATH=src python3 -m ai_service.evaluation.runner

embeddings:
	cd services/ai-service && PYTHONPATH=src python3 -c "from ai_service.infrastructure.embeddings import FastEmbedEmbedder; FastEmbedEmbedder(local_files_only=False); print('embedding model ready')"
