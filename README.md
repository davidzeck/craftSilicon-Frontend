# Enterprise Client Management UI

A pixel-perfect React + Tailwind CSS implementation of an enterprise banking Client Master / Corporate Client Profile module.

## Overview

This application replicates a legacy enterprise banking UI with:
- Dense, form-heavy layouts typical of financial systems
- Professional, conservative design aesthetic
- Modular, scalable component architecture
- Static/dummy data for MVP (backend swappable later)

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18+ | UI Framework |
| TypeScript | 5+ | Type Safety |
| Tailwind CSS | 4+ | Styling |
| Vite | 7+ | Build Tool & Dev Server |

## Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js** (v20.19+ or v22.12+ recommended)
- **npm** (v10+ recommended)

To check your versions:
```bash
node --version
npm --version
```

## Installation

1. **Clone or download the project**
   ```bash
   cd /path/to/CraftSiliconDashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   This will install all required packages including React, Tailwind CSS, and Vite.

## Running the Application

### Development Mode

Start the development server with hot-reload:
```bash
npm run dev
```

The application will be available at:
```
http://localhost:5173/
```

The dev server supports hot module replacement (HMR), so changes to your code will automatically reflect in the browser.

### Production Build

Create an optimized production build:
```bash
npm run build
```

The build output will be in the `dist/` folder.

### Preview Production Build

To preview the production build locally:
```bash
npm run preview
```

## Project Structure

```
CraftSiliconDashboard/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── FormInput.tsx     # Text input with optional search icon
│   │   ├── FormSelect.tsx    # Dropdown select component
│   │   ├── FormCheckbox.tsx  # Checkbox with label
│   │   ├── Button.tsx        # Action buttons
│   │   ├── SectionHeader.tsx # Blue section headers
│   │   ├── ClientMasterHeader.tsx
│   │   ├── TabNavigation.tsx
│   │   ├── CorporateAddressTab.tsx
│   │   ├── CorporateDetailsTab.tsx
│   │   ├── SpecialOffersTab.tsx
│   │   ├── DirectorsDetailsTab.tsx
│   │   ├── ActionPanel.tsx
│   │   ├── BehindTheScene.tsx
│   │   └── index.ts          # Barrel exports
│   ├── pages/
│   │   └── ClientMaster.tsx  # Main page component
│   ├── data/
│   │   └── dummyData.ts      # Static dropdown options
│   ├── App.tsx               # Root component
│   ├── main.tsx              # Entry point
│   └── index.css             # Global styles & Tailwind config
├── public/                   # Static assets
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

## Features

### Tabs

| Tab | Description |
|-----|-------------|
| **Corporate** | Company details, business info, registration, relationship manager |
| **Address** | Mailing address, contact info, country/region/ward selection |
| **SpecialOffers** | Checkbox permissions for greetings, offers, alerts |
| **Directors' Details** | Table displaying directors with relation and share percentage |

### Header Section
- Client ID (with search)
- Application ID (with search)
- Client Name
- Base ID (with search)
- Client Type dropdown
- Segment Type dropdown
- Sub-Segment Type dropdown
- Client Classification

### Behind The Scene Footer
- Status, Open Date, Closed Date
- Created By, Modified By, Supervised By
- Created On, Modified On, Supervised On

### Action Panel
- View, Add, Edit, Close, Save, Cancel buttons

## Dummy Data & Sample Usage

The application uses static dummy data for dropdowns and form fields. All data is stored in `src/data/dummyData.ts`.

### Available Dropdown Options

#### Header Section Dropdowns

| Field | Available Options |
|-------|-------------------|
| **Client Type** | Enterprises, Individual, Corporate |
| **Segment Type** | Corporate, Retail, SME |
| **Sub-Segment Type** | Public Limited Compa, Private Limited, Partnership |

#### Corporate Tab Dropdowns

| Field | Available Options |
|-------|-------------------|
| **Line Of Business** | Proprietary, Manufacturing, Services |
| **Identification Type** | TIN, Registration Certificate, Business License |
| **Relationship Manager** | John Doe, Jane Smith, Bob Wilson |

#### Address Tab Dropdowns

| Field | Available Options |
|-------|-------------------|
| **Country** | Tanzania, Kenya, Uganda |
| **Region** | ARUSHA, DAR ES SALAAM, MWANZA |
| **Ward** | BOMAMBUZI, WARD 2, WARD 3 |
| **District** | HAI, MOSHI, ARUSHA |

### Sample Data to Try

To fully test the system, use the following sample data:

#### Header Section
```
Client ID:            CLI001
Application ID:       APP2024001
Client Name:          Acme Corporation Ltd
Base ID:              BASE001
Client Type:          Enterprises
Segment Type:         Corporate
Sub-Segment Type:     Public Limited Compa
Client Classification: Premium
```

#### Corporate Tab
```
Company Name:              Acme Corporation Ltd
Line Of Business:          Manufacturing
Line Of Business More Info: Industrial equipment manufacturing
Nature Of Business:        Heavy machinery and tools
Identification Type:       TIN
Registration No.:          TZ123456789
Registered At:             Dar es Salaam
Registered Office:         Plot 45, Industrial Area
Business Started Year:     2010
No Of Employees/Members:   250
Comments:                  Major client since 2015
WebSite:                   www.acmecorp.co.tz
Relationship Manager:      John Doe
TIN Number:                123-456-789
```

#### Address Tab
```
Residential Address:    123 Main Street
Business Address:       456 Industrial Road
Office Address:         789 Commerce Building
Mailing Address:        P.O. Box 1234
Home Country Address:   Tanzania
Address 2:              Floor 5, Suite 502
Region:                 Arusha Region
Street:                 Uhuru Street
Country:                Tanzania
Zip Code:               12345
Region (Select):        ARUSHA
Phone (Home):           +255 27 123 4567
Ward:                   BOMAMBUZI
District:               HAI
Phone (Work):           +255 27 765 4321
Mobile:                 +255 754 123 456
Fax No:                 +255 27 123 4568
Email ID:               info@acmecorp.co.tz
Land Mark:              Near Central Market
```

#### SpecialOffers Tab
```
Can Send Greetings:              [x] Checked
Can Send Associate Special Offer: [x] Checked
Can Send Our Special Offers:      [x] Checked
Statement Online:                 [x] Checked
Mobile Alert:                     [x] Checked
```

#### Directors' Details Tab
The Directors' Details table is currently empty by default. To add directors, modify the `directorsData` array in `src/data/dummyData.ts`:

```typescript
export const directorsData = [
  { clientName: 'John Smith', relation: 'Director', sharePercent: '35%' },
  { clientName: 'Jane Doe', relation: 'Chairman', sharePercent: '40%' },
  { clientName: 'Bob Wilson', relation: 'Secretary', sharePercent: '25%' },
];
```

### Extending Dummy Data

To add more options to any dropdown, edit `src/data/dummyData.ts`:

```typescript
// Example: Adding more countries
export const countries = [
  { value: '', label: '-Select-' },
  { value: 'tanzania', label: 'Tanzania' },
  { value: 'kenya', label: 'Kenya' },
  { value: 'uganda', label: 'Uganda' },
  { value: 'rwanda', label: 'Rwanda' },      // Add new
  { value: 'burundi', label: 'Burundi' },    // Add new
];
```

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Blue | `#1f4e79` | Headers, title bar |
| Secondary Blue | `#2e75b6` | Gradients, accents |
| Header Blue | `#4472c4` | Section headers |
| Light Grey | `#f2f2f2` | Backgrounds |
| Border Grey | `#c9c9c9` | Borders |
| Input Background | `#eef3f8` | Form inputs |
| Content Background | `#e8f0f8` | Tab content area |

## Customization

### Adding New Dropdown Options

Edit `src/data/dummyData.ts` to add or modify dropdown options:

```typescript
export const clientTypes = [
  { value: '', label: '-Select-' },
  { value: 'enterprises', label: 'Enterprises' },
  // Add more options here
];
```

### Modifying Styles

Global styles and Tailwind theme customization are in `src/index.css`:

```css
@theme {
  --color-primary-blue: #1f4e79;
  --color-secondary-blue: #2e75b6;
  /* Add or modify colors here */
}
```

## Troubleshooting

### Node.js Version Warning
If you see a warning about Node.js version, upgrade to v20.19+ or v22.12+:
```bash
# Using nvm
nvm install 22
nvm use 22
```

### Port Already in Use
If port 5173 is busy, Vite will automatically try the next available port, or you can specify one:
```bash
npm run dev -- --port 3000
```

### Clear Cache
If you encounter build issues:
```bash
rm -rf node_modules/.vite
npm run dev
```

## Scripts Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## License

This project is for internal/educational use.
