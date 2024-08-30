# Brook Web Full Stack

## Installation

This system is limited to Ubuntu 24.04 or Debian 12.

```bash
```

## Frontend

To start frontend application:

```bash
export NODE_OPTIONS=--openssl-legacy-provider
cd frondend/brook
npm start
```

## Backend

To start backend application:

```bash
cd backend
source venv/bin/activate
flask --app BrookBackendApplication run
```
To get started, run `sudo bash .setup.sh` to install all necessary dependencies and initialize the database.
