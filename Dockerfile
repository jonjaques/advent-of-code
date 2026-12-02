FROM mcr.microsoft.com/devcontainers/base:ubuntu-22.04

ENV NODE_EXTRA_CA_CERTS=/etc/ssl/certs/ca-certificates.crt

ARG CMAKE_VERSION=3.31.10
ARG BUN_VERSION=1.4.5
ARG TARGETARCH

SHELL ["/bin/bash", "-o", "pipefail", "-c"]

RUN apt-get update \
	&& DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends \
	build-essential \
	ca-certificates \
	curl \
	git \
	unzip \
	libncursesw5-dev \
	libreadline-dev \
	python-is-python3 \
	python3 \
	python3-pip \
	wget \
	&& update-ca-certificates \
	&& rm -rf /var/lib/apt/lists/*


# Install CMake using the upstream binary installer https://cmake.org/download/
RUN TARGET_ARCH=${TARGETARCH:-amd64} \
	&& if [ "${TARGET_ARCH}" = "arm64" ]; then CMAKE_PLATFORM=linux-aarch64; else CMAKE_PLATFORM=linux-x86_64; fi \
	&& CMAKE_INSTALLER="cmake-${CMAKE_VERSION}-${CMAKE_PLATFORM}.sh" \
	&& wget -q "https://github.com/Kitware/CMake/releases/download/v${CMAKE_VERSION}/${CMAKE_INSTALLER}" -O "/tmp/${CMAKE_INSTALLER}" \
	&& chmod +x "/tmp/${CMAKE_INSTALLER}" \
	&& "/tmp/${CMAKE_INSTALLER}" --skip-license --prefix=/usr/local \
	&& rm -f "/tmp/${CMAKE_INSTALLER}"

# Install Bun system-wide, pinned to match mise.toml
ENV BUN_INSTALL=/usr/local
RUN curl -fsSL https://bun.sh/install | bash -s "bun-v${BUN_VERSION}" \
	&& bun --version

RUN git clone --branch future https://github.com/justinmeza/lci.git /tmp/lci \
	&& cd /tmp/lci \
	&& chmod +x ./install.py \
	&& ./install.py --prefix /usr/local \
	&& rm -rf /tmp/lci
