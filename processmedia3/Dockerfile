FROM python:3.14-alpine AS base
    COPY --from=ghcr.io/astral-sh/uv:0.13 /uv /bin/
    COPY --from=mwader/static-ffmpeg:7.1.1 /ffmpeg /ffprobe /usr/local/bin/
    ENV TZ=Etc/UTC
    RUN apk add --no-cache \
        imagemagick imagemagick-jpeg imagemagick-webp imagemagick-heic libavif libheif

FROM base AS code
    WORKDIR /app
    ENV UV_PROJECT_ENVIRONMENT=/venv \
        UV_COMPILE_BYTECODE=True \
        UV_PYTHON_DOWNLOADS=never \
        UV_LOCKED=True \
        UV_NO_SYNC=True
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
    VOLUME /media/source
    VOLUME /media/processed
    ENTRYPOINT [ "uv", "run", "-m", "pm3", "--source", "/media/source", "--processed", "/media/processed" ]
    CMD ["all", "--loop", "600"]
