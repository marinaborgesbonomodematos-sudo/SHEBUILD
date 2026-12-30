# Publicar o SHEBUILD na VPS

O build gera só arquivos estáticos (HTML, CSS e JavaScript). A VPS precisa apenas de um servidor web para entregá-los.

Troque `PORTA`, `USUARIO` e `IP` pelos dados da sua VPS. Antes de começar, rode o diagnóstico ([vps-check.sh](../scripts/vps-check.sh)): **se a porta 80 já estiver em uso, pare e descubra por qual programa.** Os passos abaixo supõem Ubuntu ou Debian.

## 1. No seu computador: gerar e enviar

Na raiz do projeto, no PowerShell:

```powershell
npm --prefix frontend run build
tar -czf shebuild.tgz -C frontend/dist .
scp -P PORTA shebuild.tgz deploy/nginx.conf USUARIO@IP:/tmp/
```

O `tar` junta o build em um arquivo só, e o `scp` copia por SSH (aqui o `-P` da porta é maiúsculo).

## 2. Na VPS: colocar os arquivos no lugar

```bash
sudo mkdir -p /var/www/shebuild
sudo tar -xzf /tmp/shebuild.tgz -C /var/www/shebuild --no-same-owner
sudo chmod -R a+rX /var/www/shebuild   # o servidor web precisa poder ler
```

## 3. Na VPS: ligar o servidor (escolha A ou B)

**A. Nginx instalado no sistema**

```bash
sudo apt update && sudo apt install -y nginx
sudo cp /tmp/nginx.conf /etc/nginx/sites-available/shebuild
sudo ln -sf /etc/nginx/sites-available/shebuild /etc/nginx/sites-enabled/shebuild
sudo rm -f /etc/nginx/sites-enabled/default   # só o atalho da página de boas-vindas
sudo nginx -t && sudo systemctl reload nginx  # só recarrega se a configuração estiver certa
```

**B. Docker** (se já estiver instalado)

```bash
sudo cp /tmp/nginx.conf /var/www/shebuild.conf
sudo docker run -d --name shebuild --restart unless-stopped -p 80:80 \
  -v /var/www/shebuild:/var/www/shebuild:ro \
  -v /var/www/shebuild.conf:/etc/nginx/conf.d/default.conf:ro \
  nginx:alpine
```

## 4. Conferir

Na VPS, os dois comandos devem responder `200`. O segundo prova que as rotas do React funcionam:

```bash
curl -s -o /dev/null -w '%{http_code}\n' http://localhost/
curl -s -o /dev/null -w '%{http_code}\n' http://localhost/desafio/hipatia
```

Depois, abra `http://IP/` no navegador e no celular. Se só funcionar dentro da VPS, veja o firewall com `sudo ufw status`; se ele estiver ativo, libere a porta com `sudo ufw allow 80/tcp`.

## Atualizar o site

Repita os passos 1 e 2. Não é preciso reiniciar nada.
