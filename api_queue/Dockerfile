FROM python:3.15-alpine AS base
    COPY --from=ghcr.io/astral-sh/uv:0.13 /uv /bin/
    ENV TZ=Etc/UTC
    RUN apk add --no-cache bash

FROM base AS code
    ENV UV_PROJECT_ENVIRONMENT=/venv \
        UV_COMPILE_BYTECODE=True \
        UV_PYTHON_DOWNLOADS=never \
        UV_LOCKED=True \
        UV_NO_SYNC=True
    WORKDIR /app
    COPY pyproject.toml uv.lock ./
    RUN uv sync --no-dev
    COPY . /app

    ENV HOME=/home/user
    RUN mkdir /home/user && chmod 777 /home/user

FROM code AS test
    RUN uv sync
    RUN uv run pytest
    RUN uv run mypy .

FROM code AS production
    VOLUME /logs
    VOLUME /queues
    VOLUME /media/processed
    EXPOSE 8000
    CMD ["uv", "run", "-m", "sanic", "api_queue.server.app", "--host", "0.0.0.0", "--port", "8000", "--single-process"]
    # "--workers", "4"  # workers are python.multithreading rather than async. For now, we can just stick with single process
