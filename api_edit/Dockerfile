FROM python:3.15-alpine AS base
    COPY --from=ghcr.io/astral-sh/uv:0.13 /uv /bin/
    ENV TZ=Etc/UTC
    RUN apk add --no-cache git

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

    ENV PATH_SOURCE=/media/source
    ENV HOME=/home/user
    RUN mkdir /home/user && chmod 777 /home/user
    RUN git config --global user.email api_edit@karakara.uk
    RUN git config --global user.name api_edit
    RUN git config --global --add safe.directory /media/source

FROM code AS test
    ENV RUFF_CACHE_DIR=~/.cache/ruff_cache \
        MYPY_CACHE_DIR=~/.cache/mypy_cache
    RUN uv sync
    RUN uv run pytest tests
    RUN uv run mypy .
    CMD ["uv", "run", "pytest", "tests_integration"]

FROM code AS production
    EXPOSE 8000
    ENV LITESTAR_PORT=8000 \
        LITESTAR_HOST=0.0.0.0
    CMD [ "uv", "run", "litestar", "run" ]
