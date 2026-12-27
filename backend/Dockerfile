FROM python:3.12-slim
COPY --from=ghcr.io/astral-sh/uv:latest /uv /usr/local/bin/uv
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PATH="/app/.venv/bin:$PATH"
WORKDIR /app
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev
COPY . .
RUN python manage.py collectstatic --noinput && useradd -m web && mkdir -p media && chown -R web:web /app
USER web
CMD ["sh","-c","python manage.py migrate && exec gunicorn config.wsgi:application --bind 0.0.0.0:${PORT:-8000}"]
