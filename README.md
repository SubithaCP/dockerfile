# Docker Hub JavaScript Starter

This starter package contains a minimal Node.js/Express server (`index.js`), sample images (`public/images/`), and Docker configuration (`Dockerfile`, `.dockerignore`) to build a container image and push it to **Docker Hub**.

## Build, Run, and Push to Docker Hub

Replace `<your-dockerhub-username>` and `<repo-name>` with your Docker Hub details:

```bash
# 1. Extract the zip and enter the folder
unzip docker-hub-js-starter.zip
cd docker-hub-starter

# 2. Build the Docker image
docker build -t <your-dockerhub-username>/<repo-name>:latest .

# 3. Run locally to test (opens on http://localhost:3000)
docker run --rm -p 3000:3000 <your-dockerhub-username>/<repo-name>:latest

# 4. Log in and push to Docker Hub
docker login
docker push <your-dockerhub-username>/<repo-name>:latest
```
