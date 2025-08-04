FROM node:alpine

WORKDIR /tmp/build
COPY . .
RUN npm ci
RUN npm run build

FROM node:alpine
COPY --from=0 /tmp/build/dist /backend
COPY --from=0 /tmp/build/package.json /backend
COPY --from=0 /tmp/build/node_modules /backend/node_modules

WORKDIR /backend

CMD ["npm", "run", "start"]