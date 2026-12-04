FROM node:22-slim

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm ci --omit=dev

# Copy server source code
COPY . .

# Create uploads folder & allow non-root HF Spaces user to write uploads, OCR data, and CLIP cache
RUN mkdir -p uploads && chmod -R 777 /app

# Hugging Face Spaces routes traffic to port 7860
ENV PORT=7860
EXPOSE 7860

CMD ["node", "server.js"]