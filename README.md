
# Sales Analytics Dashboard

A responsive sales analytics dashboard built using Next.js 15, TypeScript, Tailwind CSS and Recharts.

## Features

- Annual sales data for 2022, 2023 and 2024.
- Interactive year selector.
- Bar, Line and Pie chart visualizations.
- Custom sales threshold filter.
- REST API integration using Next.js API Routes.
- Responsive UI.
- Atomic Design component architecture.

## Tech Stack

- Next.js 15
- React
- TypeScript
- Tailwind CSS
- Recharts
- Lucide React

## Project Structure

```text
src/
├── app/
│   ├── api/sales/route.ts
│   ├── dashboard/page.tsx
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── atoms/
│   ├── molecules/
│   ├── organisms/
│   └── templates/
├── lib/
└── types/
```

## Data Source

The initial application uses synthetic sample sales data.

Kaggle dataset reference:
https://www.kaggle.com/datasets/beatafaron/fmcg-daily-sales-data-to-2022-2024

The sample JSON can be replaced with aggregated records
from the original Kaggle CSV.

## Installation

1. Clone the repository.

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Open the project.

```bash
cd sales-dashboard
```

3. Install dependencies.

```bash
npm install
```

4. Start the development server.

```bash
npm run dev
```

5. Open:

http://localhost:3000/dashboard

## API Endpoint

GET /api/sales

Returns annual sales data in JSON format.

## Atomic Design

- Atoms: Button, Card, NumberInput
- Molecules: YearSelector, ThresholdFilter, ChartTypeSwitcher
- Organisms: SalesChart
- Templates: DashboardTemplate

## Future Enhancements

- Connect a live sales database.
- Add date-range filters.
- Add CSV export functionality.
- Add authentication.
- Add sales forecasting.

## Author

Harshali Sanjay Nikumbh
