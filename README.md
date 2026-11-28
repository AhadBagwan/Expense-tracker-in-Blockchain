# Expense Tracker in Blockchain

A full-stack expense tracking application that leverages blockchain technology for secure, tamper-proof financial record keeping. Built with React (Vite) and Flask.

## 🌐 Live Demo

| Service | URL |
|---------|-----|
| **Frontend** | [expense-tracker-blockchain.vercel.app](https://expense-tracker-blockchain.vercel.app) |
| **Backend API** | [expense-tracker-in-blockchain.onrender.com](https://expense-tracker-in-blockchain.onrender.com) |

## ✨ Features

- **Blockchain Ledger** - Each expense is stored as an immutable block with cryptographic hashing
- **Tamper-Proof Records** - SHA-256 hashing ensures data integrity
- **Real-time Sync** - Frontend instantly reflects blockchain state
- **Category Tracking** - Organize expenses by categories
- **Responsive UI** - Modern React interface with Tailwind CSS

## 🏗️ Tech Stack

### Frontend
- React 18 + TypeScript
- Vite (Build tool)
- Tailwind CSS + shadcn/ui
- React Router
- Recharts (Data visualization)

### Backend
- Python Flask
- Flask-CORS
- Custom Blockchain implementation
- Gunicorn (Production server)

## 📁 Project Structure

```
├── frontend/                # React frontend
│   ├── src/
│   │   ├── components/      # UI components
│   │   ├── pages/           # Route pages
│   │   └── lib/             # Utilities
│   └── package.json
│
├── backend/                 # Flask backend
│   ├── server.py            # Blockchain API server
│   ├── requirements.txt     # Python dependencies
│   └── Procfile             # Render deployment config
│
└── render.yaml              # Render Blueprint
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- Python 3.11+

### Backend Setup

```bash
cd backend
python -m venv venv
.\venv\Scripts\activate        # Windows
# source venv/bin/activate     # macOS/Linux
pip install -r requirements.txt
python server.py
```

Backend runs at `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:8080`

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | API health check |
| GET | `/chain` | Get all blockchain blocks |
| POST | `/add_transaction` | Add new expense block |

### Add Transaction Example

```bash
curl -X POST http://localhost:5000/add_transaction \
  -H "Content-Type: application/json" \
  -d '{"UPI_ID": "Coffee Shop", "Amount": 150, "Category": "Food"}'
```

## ⛓️ Blockchain Structure

Each block contains:

```json
{
  "index": 2,
  "timestamp": 1775144442.73,
  "transactions": {
    "UPI_ID": "Coffee Shop",
    "Amount": 150,
    "Category": "Food"
  },
  "previous_hash": "9af776142f229988...",
  "hash": "07d90b340999a805..."
}
```

## 🌍 Deployment

### Frontend (Vercel)
```bash
cd frontend
vercel --prod
```

### Backend (Render)
1. Connect GitHub repo to Render
2. Set root directory: `backend`
3. Build command: `pip install -r requirements.txt`
4. Start command: `gunicorn server:app --bind 0.0.0.0:$PORT`

## 📝 Environment Variables

### Frontend (Vercel)
| Variable | Description |
|----------|-------------|
| `VITE_API_URL` | Backend API URL |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Made  by [Ahad Bagwan](https://github.com/AhadBagwan)
Coauthor :- [Atharva Amrutkar](https://github.com/atharvamrutkar12-glitch)
