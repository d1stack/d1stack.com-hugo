FROM localhost/claude-cli:latest

RUN apt-get update && apt-get install -y hugo
