FROM mcr.microsoft.com/playwright/python:v1.56.0-noble
RUN apt-get update && apt-get install -y --no-install-recommends git curl jq ffmpeg xvfb xauth libgomp1 && rm -rf /var/lib/apt/lists/* && pip install --no-cache-dir playwright==1.56.0
RUN mkdir /opt/llama && curl -fsSL --retry 3 https://github.com/ggml-org/llama.cpp/releases/download/b12900/llama-b12900-bin-ubuntu-x64.tar.gz -o /tmp/engine.tar.gz && echo 'a2030e4080284c345ff31209ca4db1221ff31c3e9fa418a326f5740682d73ed2  /tmp/engine.tar.gz' | sha256sum -c && tar -xzf /tmp/engine.tar.gz --strip-components=1 -C /opt/llama && rm /tmp/engine.tar.gz
WORKDIR /opt/research
COPY *.py workbench.html models.json worker.sh ./
ENV LD_LIBRARY_PATH=/opt/llama MATHUMO_BROWSER=chromium PYTHONUNBUFFERED=1
CMD ["bash","worker.sh","1"]
