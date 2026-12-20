FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt gunicorn

COPY . .

EXPOSE 3002
ENV FLASK_APP=app.py \
    FLASK_ENV=production
CMD ["gunicorn", "--bind", "0.0.0.0:3002", "--workers", "2", "app:app"]
