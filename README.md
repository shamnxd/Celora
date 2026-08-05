# Celora - Advanced CRM Dashboard

Celora is a modern, high-performance Customer Relationship Management (CRM) dashboard application built with Next.js App Router, TypeScript, Tailwind CSS, TanStack Query, React Hook Form, and Zod.

---

## Technical Stack

- Framework: Next.js 16 (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- State Management: TanStack Query (v5)
- Forms & Validation: React Hook Form & Zod
- Drag & Drop: @dnd-kit
- Notifications: Sonner
- Icons: Lucide React

---

## Key Features

### 1. Overview Dashboard
- High-level CRM statistics: Total Customers, Active Accounts, Active Leads, and Inactive Accounts.
- Real-time customer activity timeline and quick actions.

### 2. Customer Directory & Data Table
- Interactive data table displaying avatar, name, status badge, company, phone, and last contact date.
- Multi-column sorting (Name, Email, Company, Last Contact).
- Server-assisted pagination with configurable page size options (10, 25, 50).
- Drag-and-drop row reordering powered by @dnd-kit.

### 3. Advanced Filtering & Search
- Real-time debounced search across Name, Email, Company, and Phone fields.
- Sliding Filter Sidebar with multi-select status pills, company tag dropdowns, and date range pickers.
- Custom filter preset creation and 1-click preset restoration.
- Keyboard shortcut: Press Cmd+K (macOS) or Ctrl+K (Windows/Linux) to toggle the Filter Sidebar.

### 4. Customer Operations & Modals
- Unified Add and Edit Customer form modal with Zod schema inline validation.
- Separate View Customer profile modal featuring contact details and an interactive activity notes timeline.
- Confirmation alert dialogs for single and bulk deletion operations.

### 5. Bulk Operations & Data Export
- Multi-select checkbox selection.
- Floating bulk action bar for bulk status updates and bulk deletion.
- Downloadable CSV export for filtered or selected customer data.

---

## Project Structure

```text
src/
├── app/                  # Next.js App Router routes & layouts
│   ├── (crm)/            # Dashboard route group
│   │   ├── customers/    # Customer directory page & boundaries
│   │   ├── layout.tsx    # CRM AppShell layout (Sidebar + Header)
│   │   ├── page.tsx      # Overview Dashboard page
│   │   └── settings/     # Settings page
│   ├── api/              # REST API endpoints
│   │   └── customers/    # Customer route handlers
│   ├── globals.css       # Global styles & thin scrollbars
│   ├── layout.tsx        # Root HTML layout & font definitions
│   └── providers.tsx     # TanStack Query & Toast providers
├── components/           # UI Component Architecture
│   ├── customers/        # CustomerTable, CustomerModal, CustomerViewModal, BulkActionBar
│   ├── dashboard/        # MetricsCards overview component
│   └── filters/          # FilterSidebar drawer component
├── hooks/                # Custom React hooks (useCustomers, useDebounce, useKeyboardShortcut)
├── services/             # API data services & mock database abstraction
├── lib/                  # Helper utilities (cn, exportCsv)
├── types/                # TypeScript type definitions
└── data/                 # Mock customer dataset
```

---

## Getting Started

### Prerequisites

Ensure you have Node.js 18.0.0 or higher installed.

### Installation

1. Clone the repository:
```bash
git clone https://github.com/shamnxd/Celora.git
cd Celora
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Build & Production Deployment

To create an optimized production build:

```bash
npm run build
```

To run the production server locally:

```bash
npm run start
```

---

## Code Quality & Conventional Commits

All git commits in this repository follow the Conventional Commits specification:

Format: `<type>(<scope>): <short summary>`

Allowed Types:
- `feat`: A new feature for the user or app.
- `fix`: A bug fix.
- `refactor`: A code change that neither fixes a bug nor adds a feature.
- `style`: Changes that do not affect meaning (formatting, CSS, white-space).
- `docs`: Documentation changes only.
- `chore`: Maintenance tasks or dependency updates.

Rules:
- Summary starts with a lowercase letter.
- No trailing period at the end of the summary.
- Uses imperative mood (e.g., "add feature", "fix bug").

---

## License

Private repository. All rights reserved.
