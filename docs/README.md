# testeTecnico

### run backend dev
```sh
cp .env.dev.example .env
docker compose -f compose.dev.yaml up -d
npm i
npx npx prisma db push
npx prisma db seed
npm run dev
```

### run backend prod
```sh
cp .env.prod.example .env
docker compose -f compose.prod.yaml up -d
```

### run frontend
```sh
cp .env.example .env
npm i
npm run dev
```