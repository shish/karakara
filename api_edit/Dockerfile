FROM astral/uv:0.13.12-alpine AS base

    RUN apk add git

    # https://docs.astral.sh/ruff/configuration/#full-command-line-interface
    # https://mypy.readthedocs.io/en/stable/config_file.html#confval-cache_dir
    ENV HOME=/home/nonroot
    ENV RUFF_CACHE_DIR=~/.cache/ruff_cache
    ENV MYPY_CACHE_DIR=~/.cache/mypy_cache
    ENV UV_PROJECT_ENVIRONMENT=~/.cache/.uv.venv
    ENV UV_NO_SYNC=True
    ENV LITESTAR_PORT=8000
    ENV LITESTAR_HOST=0.0.0.0

    WORKDIR /app/
    ENV PATH_SOURCE=/media/source
    EXPOSE 8000

FROM base AS dependencies
    COPY pyproject.toml uv.lock ./
    RUN UV_NO_SYNC=False uv sync --no-dev
FROM dependencies AS test_dependencies
    RUN UV_NO_SYNC=False uv sync

FROM dependencies AS code
    COPY . .

FROM test_dependencies AS test
    COPY --from=code /app .
    CMD [ "/app/entrypoint.sh" ]
FROM code AS production
    CMD [ "/app/entrypoint.sh" ]
