# 📊 Business Intelligence Dashboard

A modern, premium Business Intelligence Dashboard built for sales analytics and business performance monitoring. This project showcases real-world BI capabilities including KPI tracking, data visualization, forecasting, and AI-powered business insights.

![Dashboard Preview](https://img.shields.io/badge/Status-Production_Ready-success?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2-blue?style=for-the-badge&logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-5.1-646CFF?style=for-the-badge&logo=vite)

## 🎯 Overview

This dashboard simulates a complete BI analytics platform used by data analysts and business teams to monitor KPIs, analyze sales performance, track customer behavior, and make data-driven decisions.

**Perfect for:** Portfolio showcases for Data Analyst, BI Analyst, Frontend Developer, or Full-Stack Developer roles.

## ✨ Features

### Core Analytics
- **KPI Dashboard** — 8 real-time metrics with animated counters and trend indicators
- **Sales Analytics** — Monthly revenue/profit trends, category breakdown, regional analysis
- **Customer Analytics** — Segmentation, retention rate, top customers, revenue per customer
- **Product Analytics** — Top/worst performers, category margins, sub-category analysis
- **Regional Analytics** — Geographic distribution, city-level performance, radar comparison

### Advanced Features
- **Revenue Forecasting** — Moving average + trend projection with 3-month forecast
- **AI Business Insights** — Auto-generated actionable insights with priority levels
- **Data Export** — CSV, Excel, and dashboard summary exports
- **Advanced Filtering** — Date range, region, category, segment, payment method filters
- **Global Search** — Search across products, customers, cities
- **Dark/Light Mode** — Persistent theme preference with smooth transitions
- **Responsive Design** — Perfect on desktop, tablet, and mobile

### UI/UX
- Glassmorphism design elements
- Animated counters and chart transitions
- Skeleton loading states
- Modern card-based layout
- Premium gradient accents
- Smooth hover animations

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | React 18 |
| **Build Tool** | Vite 5 |
| **Styling** | Tailwind CSS 3.4 |
| **Charts** | Recharts |
| **Icons** | Lucide React |
| **Utilities** | clsx, date-fns |
| **Export** | Custom CSV/Excel generator |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/febri1511/business-intelligence-dashboard.git

# Navigate to project
cd business-intelligence-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Folder Structure

```
src/
├── assets/            # Static assets
├── components/        # Reusable UI components
│   ├── Sidebar.jsx
│   ├── Navbar.jsx
│   ├── KPISection.jsx
│   ├── RevenueChart.jsx
│   ├── ProfitChart.jsx
│   ├── CategoryChart.jsx
│   ├── RegionChart.jsx
│   ├── CustomerAnalytics.jsx
│   ├── ProductAnalytics.jsx
│   ├── RegionalAnalytics.jsx
│   ├── ForecastChart.jsx
│   ├── TransactionsTable.jsx
│   ├── InsightsPanel.jsx
│   ├── FilterPanel.jsx
│   ├── ExportButtons.jsx
│   └── Footer.jsx
├── data/              # Business dataset
│   └── salesData.js   # 5200+ realistic transactions
├── hooks/             # Custom React hooks
│   ├── useDarkMode.js
│   └── useAnimatedCounter.js
├── utils/             # Utility functions
│   ├── analyticsUtils.js
│   ├── forecastUtils.js
│   ├── chartUtils.js
│   ├── filterUtils.js
│   ├── exportUtils.js
│   └── insightGenerator.js
├── App.jsx            # Main application
├── main.jsx           # Entry point
└── index.css          # Global styles + Tailwind
```

## 📊 Dataset

The dashboard uses a realistic synthetic dataset with **5,200+ transactions** including:

| Field | Description |
|-------|-------------|
| order_id | Unique order identifier |
| order_date | Transaction date (2023-2024) |
| customer_name | 100 unique Indonesian customers |
| customer_segment | Consumer, Corporate, Home Office |
| region | Jakarta, Bogor, Bandung, Surabaya, Medan |
| product_name | 75 realistic products |
| category | Technology, Office Supplies, Furniture |
| sales, profit | Revenue and profit figures |
| discount, shipping_cost | Cost factors |
| payment_method | 5 payment options |

## 📈 Analytics Methodology

- **KPIs**: Calculated in real-time from filtered dataset
- **Growth Metrics**: Month-over-month comparison
- **Forecasting**: Weighted combination of linear trend projection (60%) and moving average (40%)
- **Insights**: Rule-based engine analyzing patterns in category, region, seasonal, and customer data
- **Profit Margin**: Category-specific margins reflecting real industry benchmarks

## 🎨 Design Philosophy

- **Enterprise-grade UI** — Clean, professional aesthetic suitable for real business use
- **SaaS Dashboard Style** — Inspired by modern analytics platforms like Tableau, PowerBI, and Mixpanel
- **Accessibility** — High contrast, readable typography, clear visual hierarchy
- **Performance** — Optimized rendering, memoized calculations, efficient data processing

## 🌐 Deployment

This project is deploy-ready for:
- **Vercel** — `npm run build` → deploy dist folder
- **Netlify** — Connect repository, build command: `npm run build`
- **GitHub Pages** — Use gh-pages package

## 📝 Use Cases

1. **Portfolio Project** — Demonstrate data visualization and frontend skills
2. **BI Tool Prototype** — Showcase analytical thinking and dashboard design
3. **Learning Resource** — Study React patterns, chart implementation, state management
4. **Template** — Adapt for real business data with minimal modifications

## 📄 License

MIT License - Feel free to use for personal and commercial projects.

---

**Built with ❤️ for the data analytics community**
