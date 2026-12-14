FROM dhi.io/node:24.22.3-alpine3.24-dev@sha256:7d604b901f18f4e8660af65dab69ce256fb4080e95309e00a105b931271babfd AS build

WORKDIR /app

# Yarn workspaces need every package.json present to resolve the graph,
# so install after copying the full source rather than just the root
# manifest (installing against the root manifest alone leaves workspace
# packages under-linked, e.g. missing bins like `storybook`).
COPY . .
RUN corepack enable && \
    yarn install && \
    yarn cache clean

# Serves the assembled static output; baked into the image (not under /app,
# so it survives the docker-compose bind mount described below).
RUN npm install --prefix /opt/static-server serve@14.2.6

# Built at image-build time and written outside /app (/srv/storybooks) so
# the output survives the deployment docker-compose.yml bind-mounting the
# host checkout over /app at container start. Note this means the served
# storybook reflects the source at image-build time, not the live mount.
# cleanUrls only at depth ≤1 (it also resolves dir → index.html): deeper, it
# redirects `iframe.html?id=...` to `/iframe` dropping the query → "No Preview".
RUN yarn turbo run build-storybook && \
    rm -rf /srv/storybooks && \
    mkdir -p /srv/storybooks/lido-ui /srv/storybooks/lido-landing-ui /srv/storybooks/lido-app-ui && \
    cp -r packages/lido-ui/storybook-static/. /srv/storybooks/lido-ui/ && \
    cp -r packages/lido-landing-ui/storybook-static/. /srv/storybooks/lido-landing-ui/ && \
    cp -r packages/lido-app-ui/storybook-static/. /srv/storybooks/lido-app-ui/ && \
    cp .github/pages/index.html /srv/storybooks/index.html && \
    echo '{"cleanUrls": ["/", "/*"]}' > /srv/storybooks/serve.json

FROM dhi.io/node:24.22.3-alpine3.24@sha256:4544851709621aa77a18134101ef4cd6af39233cf57bdfe2adcc17e2e72866db
COPY --from=build /srv/storybooks /srv/storybooks
COPY --from=build /opt/static-server /opt/static-server

EXPOSE 5555

ENTRYPOINT ["node"]
CMD ["/opt/static-server/node_modules/serve/build/main.js", "-l", "5555", "/srv/storybooks"]

