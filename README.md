# vue3_admin_template

## Installation
### Frontend
```
cd frontend
npm install pnpm -g
pnpm install
pnpm dev
```

### Backend
```
cd backend
docker-compose up --build -d
```

## Tech Stack

| **Tech Stack**       | **Description**                                    |
| -------------------- | -------------------------------------------------- |
| **Frontend**         | Vue                                                |
| **Backend**          | Golang                                             |
| **Database**         | MySQL                                              |
| **Deployment**       | Vercel                                             |

## Note
Frontend/.env.development: backend API update fot test only
```
VITE_APP_BASE_API = '/api'
# VITE_SERVE = 'http://sph-api.atguigu.cn' # 老师提供的API地址，当不能用时，可以试试下面这个。
VITE_SERVE = 'http://127.0.0.1:10086'       # 本地运行的后端API地址
```

Sample Account: 
```
Account：admin
Password：111111
```