# 🐾 PetNest Backend API

Reconstructed from frontend source code. Built with **Node.js + Express + MongoDB + JWT**.

---

## 📁 Project Structure

```
petnest-backend/
├── config/
│   ├── db.js          # MongoDB connection
│   └── seed.js        # Seed categories & sample pets
├── src/
│   ├── models/
│   │   ├── User.js
│   │   ├── Category.js
│   │   ├── Pet.js
│   │   ├── Favorite.js
│   │   └── Adoption.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── petController.js
│   │   ├── favoriteController.js
│   │   └── adoptionController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── petRoutes.js
│   │   ├── favoriteRoutes.js
│   │   └── adoptionRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   └── index.js       # Entry point
├── .env.example
└── package.json
```

---

## ⚙️ Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and fill in your values:

```
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/petnest
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### 3. Seed the database (optional)

```bash
node config/seed.js
```

### 4. Start the server

```bash
# Development
npm run dev

# Production
npm start
```

---

## 🔌 API Endpoints

### Auth

| Method | Endpoint             | Body                         | Auth |
| ------ | -------------------- | ---------------------------- | ---- |
| POST   | `/api/auth/register` | `{ name, email, password, }` | No   |
| POST   | `/api/auth/login`    | `{ email, password }`        | No   |

**Response shape** (stored in `localStorage` by frontend):

```json
{
  "token": "jwt_token",
  "id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "user"
}
```

### Pets

| Method | Endpoint               | Query Params              | Auth |
| ------ | ---------------------- | ------------------------- | ---- |
| GET    | `/api/pets/`           | `page, limit, categoryId` | No   |
| GET    | `/api/pets/categories` | —                         | No   |
| GET    | `/api/pets/:id`        | —                         | No   |

### Favorites (Wishlist)

| Method | Endpoint                | Body        | Auth      |
| ------ | ----------------------- | ----------- | --------- |
| POST   | `/api/favorites`        | `{ petId }` | ✅ Bearer |
| GET    | `/api/favorites`        | —           | ✅ Bearer |
| DELETE | `/api/favorites/:petId` | —           | ✅ Bearer |

### Adoptions

| Method | Endpoint         | Body                                   | Auth      |
| ------ | ---------------- | -------------------------------------- | --------- |
| POST   | `/api/adoptions` | `{ petId, contact, address, message }` | ✅ Bearer |
| GET    | `/api/adoptions` | —                                      | ✅ Bearer |

---

## 🔐 Auth Flow

- JWT token returned on register/login
- Token stored in `localStorage` as part of user object
- Protected routes require: `Authorization: Bearer <token>`

---

## 🚀 Deploy to Render

1. Push to GitHub
2. Create a new **Web Service** on [render.com](https://render.com)
3. Set **Build Command**: `npm install`
4. Set **Start Command**: `npm start`
5. Add all environment variables from `.env`
