# ระบบบันทึกเวลาทำงาน (Time Attendance System)

Full-stack web application built with Next.js (TypeScript) and SQL Server for managing authentication logs and time attendance.

## 🚀 Features

- ✅ **Date Range Search**: Filter records by start and end date (default to today)
- ✅ **Dynamic Dropdowns**: Searchable user and department filters populated from database
- ✅ **Auto-search**: Automatically loads today's data on page load
- ✅ **Thailand Timezone**: All dates displayed in GMT+7
- ✅ **Responsive UI**: Modern Tailwind CSS design
- ✅ **Real-time Search**: Type to search in dropdowns
- ✅ **SQL Injection Protection**: Parameterized queries

## 📋 Prerequisites

- Node.js 18+ installed
- Access to SQL Server database
- npm or yarn package manager

## 🔧 Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

The `.env.local` file is already configured with your database credentials:

```env
DB_HOST=10.4.89.174
DB_DATABASE=NitgenAccessManager
DB_USERNAME=sa
DB_PASSWORD=Connect@123
DB_PORT=1433
TZ=Asia/Bangkok
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
mytimeattendance/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth-logs/     # GET /api/auth-logs - Fetch filtered records
│   │   │   │   └── route.ts
│   │   │   └── filters/       # GET /api/filters - Get dropdown options
│   │   │       └── route.ts
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/
│   │   ├── SearchForm.tsx     # Search form with filters
│   │   └── ResultsTable.tsx   # Results table component
│   ├── lib/
│   │   ├── database.ts        # SQL Server connection
│   │   ├── date-utils.ts      # Thailand timezone utilities
│   │   └── utils.ts           # Helper functions
│   └── types/
│       └── index.ts           # TypeScript type definitions
├── .env.local                 # Environment variables
├── .env.example              # Environment template
├── next.config.js            # Next.js configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies
```

## 🎯 API Endpoints

### GET `/api/auth-logs`

Fetch authentication logs with filtering.

**Query Parameters:**

- `startDate` (string): Start date (YYYY-MM-DD)
- `endDate` (string): End date (YYYY-MM-DD)
- `userId` (string): User ID filter
- `department` (string): Department filter

**Example:**

```
GET /api/auth-logs?startDate=2024-11-24&endDate=2024-11-24&userId=123
```

**Response:**

```json
{
  "data": [
    {
      "IndexKey": 1,
      "UserID": "123",
      "Name": "John Doe",
      "TerminalID": "T01",
      "TransactionTime": "2024-11-24T08:30:00.000Z",
      "AuthResult": "1",
      "AuthType": "Card",
      "Department": "IT"
    }
  ],
  "count": 1,
  "message": "Auth logs retrieved successfully"
}
```

### GET `/api/filters`

Get available filter options.

**Response:**

```json
{
  "data": {
    "users": [
      { "value": "all", "label": "ทั้งหมด" },
      { "value": "123", "label": "John Doe (123)" }
    ],
    "departments": [
      { "value": "all", "label": "ทั้งหมด" },
      { "value": "IT", "label": "IT" }
    ]
  },
  "message": "Filter options retrieved successfully"
}
```

## 🗄️ Database Schema

### NGAC_AUTHLOG Table

```sql
SELECT TOP 1000
  al.IndexKey,
  al.UserID,
  u.Name,
  al.TerminalID,
  al.TransactionTime,
  al.AuthResult,
  al.AuthType,
  u.Department
FROM NGAC_AUTHLOG al
LEFT JOIN NGAC_USERINFO u ON al.UserID = u.ID
WHERE al.TransactionTime >= @startDate
  AND al.TransactionTime <= @endDate
  AND al.UserID = @userId
  AND u.Department = @department
ORDER BY al.TransactionTime DESC
```

### NGAC_USERINFO Table

```sql
-- Get users for dropdown
SELECT DISTINCT ID, Name
FROM NGAC_USERINFO
WHERE ID IS NOT NULL AND Name IS NOT NULL
ORDER BY Name

-- Get departments for dropdown
SELECT DISTINCT Department
FROM NGAC_USERINFO
WHERE Department IS NOT NULL
ORDER BY Department
```

## 🛠️ Development Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
```

## 🎨 Features in Detail

### 1. **Searchable Dropdowns**

- Type to search users by name or ID
- Type to search departments
- Powered by `react-select`

### 2. **Default Date Range**

- Automatically sets start and end date to today
- Auto-searches on page load
- Thailand timezone (GMT+7)

### 3. **Date Validation**

- Prevents invalid date ranges
- End date must be >= start date
- Client-side validation

### 4. **Results Display**

- Formatted dates in Thai format (DD/MM/YYYY HH:mm:ss)
- Color-coded auth results (Green=Success, Red=Fail)
- Responsive table design
- Hover effects

## 🔒 Security

- **SQL Injection Protection**: All queries use parameterized statements
- **Environment Variables**: Sensitive data stored in `.env.local`
- **Input Validation**: Client and server-side validation
- **Type Safety**: Full TypeScript coverage

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 📝 Usage Guide

1. **Select Date Range**: Choose start and end dates (defaults to today)
2. **Select User** (optional): Type to search and select a user
3. **Select Department** (optional): Type to search and select a department
4. **Click Search**: Fetch filtered results
5. **Click Reset**: Clear filters and search today's data

## 🐛 Troubleshooting

### Database Connection Failed

- Verify SQL Server is accessible
- Check credentials in `.env.local`
- Ensure port 1433 is open

### No Data Showing

- Check if database has data for selected date range
- Verify table names match exactly (case-sensitive)
- Check browser console for errors

### Build Errors

```bash
# Clean and reinstall
rm -rf node_modules .next
npm install
npm run dev
```

## 📦 Production Build

```bash
# Build
npm run build

# Start
npm start
```

## 📄 License

Private and Proprietary

## 👨‍💻 Support

For issues or questions, contact the development team.
