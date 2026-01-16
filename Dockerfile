# Use official lightweight Python image
FROM python:3.11-slim

# Set working directory inside container
WORKDIR /app

# Copy dependency file first (for caching)
COPY requirements.txt .

# Install Python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy all app files into container
COPY . .

# Expose Flask app port
EXPOSE 5000

# Start Flask app
CMD ["python", "app.py"]
