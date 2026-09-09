# 🌾 KrishiDrishti (कृषिदृष्टि)
> **National Agricultural Commodity Price Intelligence & Decision Support System (DSS)**

KrishiDrishti is an AI-powered forecasting platform designed to predict mandi modal prices, analyze supply arrivals, quantify macroeconomic & weather factors using SHAP explainability, and simulate market interventions (e.g., buffer stock releases, import/export duties) to safeguard farmers and consumers.

---

## 🚀 Key Features

- **Multi-Horizon Price Forecasting**: Predicts prices across **7-day**, **14-day**, and **30-day** horizons for major commodities (**Onion**, **Potato**, **Tur Dal**).
- **Explainable AI (XAI)**: SHAP-driven factor attribution explaining how weather, arrivals, diesel costs, and past momentum influence forecast shifts.
- **Scenario Simulator**: Interactive policy sandbox to test "What-if" market scenarios (e.g., arrival drops, rainfall shocks, fuel price changes).
- **Mandi Intelligence**: Tracks arrivals, modal prices, min/max bands, and price volatility across major agricultural hubs (Lasalgaon, Achalda, Latur).
- **DSS Executive Reporting**: Export one-click PDF decision-support intelligence briefings.

---

## 🛠️ Architecture & Tech Stack

### **Backend**
- **Framework**: [FastAPI](https://fastapi.tiangolo.com/) (Python 3.11+)
- **Machine Learning**: [XGBoost](https://xgboost.readthedocs.io/), [scikit-learn](https://scikit-learn.org/) (Gradient Boosting Regressors)
- **Explainability**: [SHAP](https://shap.readthedocs.io/)
- **Data Engineering**: [Pandas](https://pandas.pydata.org/), [NumPy](https://numpy.org/)
- **Server**: [Uvicorn](https://www.uvicorn.org/)

### **Frontend**
- **Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Visualizations**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **PDF Generation**: [jspdf](https://github.com/parallax/jsPDF) & [jspdf-autotable](https://github.com/simonbengtsson/jsPDF-AutoTable)

---

## 📂 Repository Structure

```text
KrishiDrishti/
├── backend/
│   ├── data/                 # Cleaned mandi & weather time-series datasets
│   ├── models/               # Pre-trained ML models & accuracy metrics
│   ├── main.py               # FastAPI application with prediction & simulation endpoints
│   ├── requirements.txt      # Python dependencies
│   ├── retrain_all_models.py # Retraining script for all horizons and commodities
│   └── 2_fetch_weather.py    # Open-Meteo weather data pipeline
├── frontend/
│   ├── public/               # Static assets
│   ├── src/
│   │   ├── components/       # Dashboard, Sidebar, TopBar components
│   │   ├── api.js            # Backend API client
│   │   ├── App.jsx           # Main application view
│   │   └── index.css         # Styling & custom classes
│   ├── package.json          # Node dependencies and scripts
│   └── vite.config.js        # Vite configuration
├── .gitignore                # Comprehensive Git ignore rules
└── README.md                 # Project documentation
```

---

## ⚡ Getting Started

### Prerequisites
- **Python**: 3.10+ (Recommended: 3.11)
- **Node.js**: 18+ and npm

---

### 1. Backend Setup

1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```

2. Create and activate a virtual environment:
   - **Windows (PowerShell)**:
     ```powershell
     python -m venv venv
     .\venv\Scripts\Activate.ps1
     ```
   - **macOS / Linux**:
     ```bash
     python3 -m venv venv
     source venv/bin/activate
     ```

3. Install required dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Start the FastAPI development server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```
   The API will be live at `http://localhost:8000`. You can test interactive API docs at `http://localhost:8000/docs`.

---

### 2. Frontend Setup

1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. (Optional) Configure environment variables:
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   Default `VITE_API_BASE_URL` is set to `http://localhost:8000`.

4. Start the frontend development server:
   ```bash
   npm run dev
   ```
   Open the printed URL (typically `http://localhost:5173`) in your browser.

---

## 📡 API Reference

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/commodities` | `GET` | Lists all supported agricultural commodities |
| `/api/dashboard-data?commodity={name}` | `GET` | Fetches historical mandi prices, multi-horizon forecasts, SHAP drivers, and market intelligence |
| `/api/simulate` | `POST` | Simulates price reaction to user-defined market shock parameters |

---

## 🔄 Retraining Models

To retrain all commodity models with fresh data:
```bash
cd backend
python retrain_all_models.py
```

---

## 📄 License
This project is developed for Smart India Hackathon (SIH).
