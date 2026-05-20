# Mixed-Data Customer Segmentation Engine

[![React](https://img.shields.io/badge/React-19.0-61DAFB?logo=react&logoColor=black&style=flat-square)](#)
[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite&style=flat-square)](#)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-06B6D4?logo=tailwind_css&style=flat-square)](#)
[![Express](https://img.shields.io/badge/Express-5.0-000000?logo=express&logoColor=white&style=flat-square)](#)
[![Python](https://img.shields.io/badge/Python-3.13-3776AB?logo=python&logoColor=white&style=flat-square)](#)
[![scikit-learn](https://img.shields.io/badge/scikit--learn-1.6-F7931E?logo=scikit_learn&logoColor=white&style=flat-square)](#)

A premium, modern, end-to-end customer segmentation web application. This engine ingests arbitrary customer datasets with mixed data types (numerical and categorical attributes) and partitions them into distinct consumer personas using advanced unsupervised clustering algorithms, visualizing the high-dimensional segments using 2D PCA mapping and interactive charts.

---

## 📸 Screenshots

| 1. Application Header & Banner | 2. Dataset Ingestion & Engine Settings |
|:---:|:---:|
| ![Application Header](screenshots/app_header.png) | ![Dataset Ingestion & Settings](screenshots/ingest_and_settings.png) |
| **3. Analytics Dashboard - Part 1 (Distribution & PCA)** | **4. Analytics Dashboard - Part 2 (Metrics & Personas)** |
| ![Analytics Dashboard 1](screenshots/analytics_dashboard_1.png) | ![Analytics Dashboard 2](screenshots/analytics_dashboard_2.png) |

> [!TIP]
> *To display your screenshots in the README, save the 4 images you captured inside the `screenshots/` directory using the filenames `app_header.png`, `ingest_and_settings.png`, `analytics_dashboard_1.png`, and `analytics_dashboard_2.png` respectively.*

---

## 🛠️ Architecture & Data Flow

This application is built as a decoupled, multi-tier system combining a lightweight Node/Express API with a high-performance Python Machine Learning engine and a responsive React client.

```mermaid
graph TD
    User([User]) -->|1. Uploads CSV| ReactClient[Vite + React Frontend]
    ReactClient -->|2. Parses CSV & Configuration| ExpressAPI[Node.js / Express Backend]
    ExpressAPI -->|3. Pipes JSON via STDIN| PyEngine[Python ML Engine]
    PyEngine -->|4. Dynamic Cluster Routing| ClusterAlg{Clustering Selector}
    ClusterAlg -->|Mixed Data| KProto[K-Prototypes]
    ClusterAlg -->|Numerical Only| KMeans[K-Means]
    ClusterAlg -->|Categorical Only| KModes[K-Modes]
    KProto --> Scaler[StandardScaler & PCA Projections]
    KMeans --> Scaler
    KModes --> Scaler
    Scaler -->|5. Outputs JSON via STDOUT| ExpressAPI
    ExpressAPI -->|6. Returns Results| ReactClient
    ReactClient -->|7. Renders Recharts Maps & Profiles| User
```

---

## 🚀 Key Features

* **Drag-and-Drop Ingestion**: Parse CSV datasets securely on the client-side utilizing `papaparse`. Includes a paginated raw data preview grid.
* **Interactive Variable Configurator**: Features auto-detection of column types (Numerical vs. Categorical). Users can dynamically enable/disable variables, toggle data types, and select target cluster sizes ($K \in [2, 8]$).
* **Multi-Algorithm Routing**: The backend engine evaluates the data shape and routes payloads dynamically:
  * **K-Prototypes**: Executes when there is a mix of numerical and categorical variables.
  * **K-Means**: Runs if only numerical variables are chosen (applying standard scaling).
  * **K-Modes**: Runs if only categorical variables are chosen.
* **PCA Dimensionality Reduction**: Projects high-dimensional mixed data into 2D component coordinates (`pca_x`, `pca_y`) via `scikit-learn`'s Principal Component Analysis, mapping segments on a scatter plot.
* **Premium Analytical Dashboard**:
  * **Audience Shares**: Visualizes cluster density using a Recharts Donut chart.
  * **2D Segment Map**: Plots clusters in spatial coordinate groupings with custom interactive tooltips.
  * **Metric Intersect Chart**: A dynamic bar chart comparing average values of numerical metrics (e.g. Age, Income, Spend) per cluster.
  * **Persona Profiling Cards**: Generates statistical summaries of centroids and predicted market labels (e.g., *"Budget-Conscious Digital Locals"*, *"Premium Affluent Seniors"*).
* **CSV Result Export**: Allows exporting the raw customer file merged with its newly computed `Cluster` and PCA coordinates.

---

## 🔄 What We Improved & Why

We refactored the initial Proof of Concept (PoC) to make the system secure, flexible, and production-grade:

| Feature | Original PoC | Current Upgraded V2.0 | Why We Changed It |
| :--- | :--- | :--- | :--- |
| **Data Ingest** | Hardcoded 5-record array in React client. | Client-side drag-and-drop CSV parser. | Allowing users to ingest and run custom files is essential for utility. |
| **Schema Mapping** | Hardcoded categorical indexes `[2, 3]` in Python. | Dynamic type-detector with customizable config panel. | Prevents crashes or malformed clusters when the uploaded columns change. |
| **API Boundary** | Passed JSON as a shell CLI argument. | Streams data via **standard input (`stdin`)**. | Shell limits restrict CLI args to a few KB (triggering `E2BIG`). Stdin streaming handles megabytes. |
| **ML Flexibility** | Restrained strictly to K-Prototypes. | Automated routing to KMeans / KModes / KPrototypes. | If the user deselects all categorical or all numerical columns, K-Prototypes crashes. |
| **Visualization** | Text cards detailing raw data blocks. | Interactive Recharts Pie, Bar, and 2D Scatter Charts. | Large datasets are unreadable as list cards; visualizations expose patterns. |

---

## 📦 Tech Stack & Dependencies

### Frontend
* **React 19** & **Vite 8** (Client build runtime)
* **Tailwind CSS 4** (Modern styling system)
* **Recharts 2.15** (Responsive visual chart SVG elements)
* **Lucide React** (Clean SVG icons library)
* **PapaParse** (Fast client-side CSV parsing)

### Backend API
* **Node.js** & **Express 5** (API Gateway server)
* **Cors** (Cross-origin resource sharing helper)

### ML Engine
* **Python 3.13**
* **Pandas** (DataFrame manipulation)
* **Kmodes** (K-Prototypes & K-Modes clustering)
* **Scikit-learn** (Standard Scaling and Principal Component Analysis)

---

## ⚙️ Installation & Running

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) and [Python 3](https://www.python.org/) installed on your machine.

### 1. Python Environment Setup
Install the necessary python data science packages:
```bash
pip install pandas kmodes scikit-learn
```

### 2. Run Backend API
Navigate to the backend directory, install packages, and start the node API:
```bash
cd backend
npm install
node server.js
```
The ML API server will boot up and listen on `http://localhost:3000`.

### 3. Run Frontend App
Navigate to the frontend directory, install npm packages, and spin up the Vite dev server:
```bash
cd ../frontend
npm install --legacy-peer-deps
npm run dev
```
Open your browser and navigate to `http://localhost:5173`.