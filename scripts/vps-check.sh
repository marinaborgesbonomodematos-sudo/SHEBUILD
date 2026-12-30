#!/usr/bin/env bash
# Diagnóstico da VPS. Só lê informações: não instala, não altera e não apaga nada.
set +e # se um comando falhar, segue para o próximo

echo "== Sistema"
uname -a
cat /etc/os-release
echo "== Memória (MB)"
free -m
echo "== Disco"
df -h /
echo "== Portas em uso"
(command -v ss && ss -tlnp || true)
exit 0
