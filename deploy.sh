#!/bin/zsh
# Build the homepage and publish it to https://xuconnor.com (static files served by nginx from /var/www/xuconnor).
#   ./deploy.sh          build, upload, install/refresh the nginx site
#   ./deploy.sh --cert   also get the Let's Encrypt certificate for xuconnor.com + www (once DNS points here)
# Needs SSH key login to the server (same key as tidy-nook's deploy.sh; no password is stored here).
# The nginx config is only replaced when it changed, and a config nginx rejects is rolled back.
set -e
cd "$(dirname "$0")"
SERVER=${SERVER:-root@39.96.195.155}
REMOTE=/var/www/xuconnor
SSH_OPTS=(-o BatchMode=yes -o ConnectTimeout=15 -o KexAlgorithms=curve25519-sha256@libssh.org
          -o HostKeyAlgorithms=ssh-ed25519 -o Ciphers=aes128-ctr -o MACs=hmac-sha2-256)

pnpm build
[[ -f out/index.html ]] || { echo "Build produced no out/index.html"; exit 1; }

ssh "${SSH_OPTS[@]}" "$SERVER" "mkdir -p $REMOTE /tmp/xuconnor-deploy"
rsync -az --delete -e "ssh ${SSH_OPTS[*]}" out/ "$SERVER:$REMOTE/"
rsync -az -e "ssh ${SSH_OPTS[*]}" deploy/nginx-xuconnor.conf deploy/nginx-xuconnor-app.conf "$SERVER:/tmp/xuconnor-deploy/"
echo "Uploaded site to $SERVER:$REMOTE"

ssh "${SSH_OPTS[@]}" "$SERVER" "WANT_CERT=${1:-} bash -s" <<'REMOTE'
set -e
src=/tmp/xuconnor-deploy
site=/etc/nginx/sites-available/xuconnor
snippet=/etc/nginx/snippets/xuconnor-app.conf
cert=/etc/letsencrypt/live/xuconnor.com/fullchain.pem

# keep only the marked parts that apply now
render() {  # $1 = with https (yes/no)
    if [[ $1 == yes ]]; then
        sed -e '/# >>> http site/,/# <<< http site/d' "$src/nginx-xuconnor.conf"
    else
        sed -e '/# >>> https redirect/,/# <<< https redirect/d' -e '/# >>> https$/,/# <<< https$/d' "$src/nginx-xuconnor.conf"
    fi
}

install_conf() {
    local new_site=$(mktemp)
    render "$1" > "$new_site"
    if cmp -s "$new_site" "$site" && cmp -s "$src/nginx-xuconnor-app.conf" "$snippet"; then
        echo "nginx config unchanged"; rm -f "$new_site"; return
    fi
    cp -a "$site" "$site.bak" 2>/dev/null || true
    cp -a "$snippet" "$snippet.bak" 2>/dev/null || true
    install -m 644 "$new_site" "$site"; rm -f "$new_site"
    install -m 644 "$src/nginx-xuconnor-app.conf" "$snippet"
    ln -sfn "$site" /etc/nginx/sites-enabled/xuconnor
    if nginx -t 2>/tmp/xuconnor-nginx-test; then
        systemctl reload nginx; echo "nginx config installed and reloaded"
    else
        cat /tmp/xuconnor-nginx-test
        if [[ -f "$site.bak" ]]; then mv "$site.bak" "$site"; else rm -f "$site" /etc/nginx/sites-enabled/xuconnor; fi
        if [[ -f "$snippet.bak" ]]; then mv "$snippet.bak" "$snippet"; else rm -f "$snippet"; fi
        nginx -t && systemctl reload nginx
        echo "nginx rejected the new config; rolled back"; exit 1
    fi
}

if [[ -f $cert ]]; then install_conf yes; else install_conf no; fi

if [[ $WANT_CERT == --cert && ! -f $cert ]]; then
    mkdir -p /var/www/letsencrypt
    certbot certonly --webroot -w /var/www/letsencrypt -d xuconnor.com -d www.xuconnor.com \
        --non-interactive --keep-until-expiring
    install_conf yes
fi
REMOTE
echo "Done."
