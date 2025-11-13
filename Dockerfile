FROM ubuntu:latest
LABEL authors="komay"

ENTRYPOINT ["top", "-b"]