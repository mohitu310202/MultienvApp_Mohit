FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 3001
ENV FLASK_APP=app.py \
    FLASK_ENV=development \
    FLASK_DEBUG=1 
CMD ["python", "app.py"]
