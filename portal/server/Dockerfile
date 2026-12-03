# HACKOUT API server. Works on Railway, Render, Fly.io, or any Docker host.
# Set the values from .env.example as environment variables on your host.
FROM node:20-alpine
WORKDIR /app
COPY package.json server.js setup-airtable.js ./
ENV NODE_ENV=production PORT=8787
EXPOSE 8787
USER node
CMD ["node", "server.js"]
