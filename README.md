# 🌱 MiMo Garden — AI-Powered Smart Gardening Assistant

<div align="center">

![MiMo Garden](https://img.shields.io/badge/AI-MiMo%20V2.5-22c55e?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=for-the-badge&logo=fastapi)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

**Smart gardening powered by Xiaomi MiMo V2.5 AI — identify plants, diagnose problems, plan gardens, and grow better.**

</div>

---

## ✨ Features

| # | Feature | Description |
|---|---------|-------------|
| 🌿 | **Plant Identification** | Describe any plant and get instant AI identification with species, family, and care level |
| 💧 | **Care Schedule** | Get personalized watering, sunlight, fertilizer, and soil schedules for any plant |
| 🐛 | **Pest Diagnosis** | Describe symptoms and receive diagnosis with organic & chemical treatment options |
| 🗺️ | **Garden Planner** | Get a custom garden layout based on your space, climate, and experience level |
| 🤝 | **Companion Planting** | Find the best (and worst) plant companions for permaculture-style gardening |
| 📅 | **Seasonal Guide** | Know what to sow, harvest, and maintain based on your climate zone and month |
| 🧪 | **Soil Analysis** | Describe your soil and get amendments, suitable plants, and improvement plans |

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────┐
│              Frontend (Next.js 15)              │
│  ┌───────┐ ┌───────┐ ┌───────┐ ┌───────────┐  │
│  │Identify│ │ Care  │ │ Pest  │ │  Planner  │  │
│  └───┬───┘ └───┬───┘ └───┬───┘ └─────┬─────┘  │
│      │         │         │           │         │
│  ┌───┴───┐ ┌───┴───┐ ┌───┴───┐                │
│  │Compan.│ │Season.│ │ Soil  │                │
│  └───┬───┘ └───┬───┘ └───┬───┘                │
└──────┼─────────┼─────────┼─────────────────────┘
       │    REST API        │
┌──────┼─────────┼─────────┼─────────────────────┐
│  ┌───┴─────────┴─────────┴───┐                 │
│  │     FastAPI Backend       │                 │
│  │  (7 routers, SQLite DB)   │                 │
│  └────────────┬──────────────┘                 │
│               │                                │
│  ┌────────────┴──────────────┐                 │
│  │   MiMo V2.5 API Client   │                 │
│  │  (xiaomimimo.com/v1)      │                 │
│  └───────────────────────────┘                 │
└─────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.11+
- MiMo V2.5 API key from [platform.xiaomimimo.com](https://platform.xiaomimimo.com)

### 1. Clone & Setup
```bash
git clone https://github.com/YOUR_USERNAME/mimo-garden.git
cd mimo-garden
cp .env.example .env
# Edit .env and add your MIMO_API_KEY
```

### 2. Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

### Docker (Alternative)
```bash
docker-compose up --build
```

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/identify/` | Identify a plant from description |
| POST | `/api/care/schedule` | Get care schedule for a plant |
| POST | `/api/pest/diagnose` | Diagnose plant disease/pest |
| GET | `/api/pest/history` | View diagnosis history |
| POST | `/api/planner/layout` | Generate garden layout plan |
| POST | `/api/companion/find` | Find companion plants |
| POST | `/api/seasonal/guide` | Get seasonal planting guide |
| POST | `/api/soil/analyze` | Analyze soil and get recommendations |

## 🛠️ Tech Stack

- **AI Engine:** Xiaomi MiMo V2.5 Pro (OpenAI-compatible API)
- **Frontend:** Next.js 15, React 19, Tailwind CSS, Lucide Icons
- **Backend:** FastAPI, SQLite, httpx (async), Pydantic
- **Design:** Dark theme, glassmorphism, emerald/green color palette
- **Deployment:** Docker Compose ready

## 🤖 How MiMo AI Works in This Project

MiMo Garden is NOT a simple chatbot wrapper. It uses MiMo V2.5 as an **AI reasoning engine**:

1. **Structured Prompting:** Each feature crafts domain-specific prompts with expert persona (botanist, pathologist, soil scientist)
2. **JSON Extraction:** MiMo returns structured data that gets parsed and displayed in rich UI cards
3. **Persistent Memory:** Diagnosis history is stored in SQLite for tracking plant health over time
4. **Multi-Domain Intelligence:** 7 different expert roles powered by a single API, each with specialized knowledge

## 📄 License

MIT License — see [LICENSE](LICENSE)

---

<div align="center">

**Built with 🌱 by MiMo Garden | Powered by [Xiaomi MiMo V2.5](https://platform.xiaomimimo.com)**

</div>
