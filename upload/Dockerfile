FROM node:26 AS build-frontend
    COPY package.json package-lock.json rsbuild.config.ts tsconfig.json /app/
    WORKDIR /app
    RUN npm install
    COPY frontend /app/frontend
    RUN npm run check
    RUN ./node_modules/.bin/rsbuild build --base /upload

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

    ENV HOME=/home/user
    RUN mkdir /home/user && chmod 777 /home/user

FROM code AS test
    COPY --from=build-frontend /app/dist /app/dist/
    RUN uv sync
    RUN uv run pytest

FROM code AS production
    EXPOSE 8000
    VOLUME /uploads
    COPY --from=build-frontend /app/dist /app/dist/
    CMD ["uv", "run", "uvicorn", "backend:app", "--host", "0.0.0.0", "--port", "8000"]
