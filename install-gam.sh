#!/usr/bin/env bash
# Install GAM (Google Apps Manager) - Google Workspace CLI
# https://github.com/GAM-team/GAM

set -e

GAM_VERSION="7.43.04"
GAM_ARCH="linux-x86_64-glibc2.35"
GAM_URL="https://github.com/GAM-team/GAM/releases/download/v${GAM_VERSION}/gam-${GAM_VERSION}-${GAM_ARCH}.tar.xz"
INSTALL_DIR="${HOME}/bin/gam"

echo "Installing GAM ${GAM_VERSION}..."
mkdir -p "${INSTALL_DIR}"
curl -L -o /tmp/gam-linux.tar.xz "${GAM_URL}"
tar -xf /tmp/gam-linux.tar.xz -C "${INSTALL_DIR}" --strip-components=1
rm /tmp/gam-linux.tar.xz

ln -sf "${INSTALL_DIR}/gam" /usr/local/bin/gam

echo ""
echo "GAM installed successfully!"
gam version
