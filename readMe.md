# DiscussHub

A group discussion platform where users can create or join groups, and admins can manage all groups.

## Tech Stack

- Frontend: React, Vite, Tailwind CSS, React Router
- Backend: Node.js (see `backend/` folder)

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)
- Git

## Project Structure

```
DiscussHub/
├── backend/     # API server
└── frontend/    # React app
```

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd DiscussHub
```

### 2. Run the backend

```bash
cd backend
npm install
```

Create a `.env` file in `backend/` (adjust names and values to match your project):

```env
PORT=5000
DATABASE_URL=your_database_connection_string
JWT_SECRET=your_secret_key
```

Start the server:

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

### 3. Run the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

If the frontend needs the API address, create a `.env` file in `frontend/`:

```env
VITE_API_URL=http://localhost:5000
```

Start the app:

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

## Available Scripts

| Command           | What it does                   |
| ----------------- | ------------------------------ |
| `npm run dev`     | Start the development server  |
| `npm run build`   | Create a production build      |
| `npm run preview` | Preview the production build   |

## Roles

- **User:** can create a group or join one with a group ID.
- **Admin:** opens `/admin` to view and manage all groups. Admins cannot create groups.

## Troubleshooting

- **Port already in use:** change `PORT` in the backend `.env`, or stop the other process.
- **Image or import not found:** check the relative path and the file name casing.
- **Changes not showing:** stop the dev server (`Ctrl+C`) and run `npm run dev` again.