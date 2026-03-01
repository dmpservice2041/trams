# trams backend

Node/Express API with PostgreSQL, RabbitMQ, and WebSockets.

## Setup

```bash
npm install
cp .env.example .env
```

Fill in your DB and RabbitMQ credentials in `.env`, then create the table:

```bash
psql -U your_user -d your_db -f schema.sql
```


## API

**Health**
```
GET /health
```

**Organizations**
```
POST   /organization       - create
GET    /organization       - list all
GET    /organization/:id   - get by ID
```

