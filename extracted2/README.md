/**
 * ==============================================================================
 * Author: Mohab Emad Ibrhaim Hassan
 * Contact: 01061525548 (WhatsApp)
 * Email: mohab.emad3377@gmail.com
 * Project: DataPulse 7.0 Sentient Nexus Global Edition
 * Last Updated: 2025-12-05
 * ==============================================================================
 */

# DataPulse 7.0 Sentient Nexus Global Edition

Advanced AI-powered data analytics platform for real-time insights and intelligent automation.

## 📋 Project Overview

DataPulse 7.0 is a comprehensive data analytics and AI agent management platform that combines:

- **Real-time Analytics:** Monitor and analyze data streams in real-time with advanced visualization
- **AI Agents:** Deploy intelligent agents for automated data processing and insights
- **Enterprise Security:** Bank-grade security with OAuth authentication and role-based access control
- **Team Collaboration:** Work together seamlessly with role-based permissions and shared dashboards

## 🏗️ Technology Stack

### Frontend
- **React 19:** Modern UI framework with hooks and concurrent features
- **Vite:** Lightning-fast build tool and development server
- **Tailwind CSS 4:** Utility-first CSS framework with advanced features
- **TypeScript:** Type-safe JavaScript for better development experience
- **tRPC:** End-to-end type-safe APIs with automatic client generation

### Backend
- **Express 4:** Lightweight and flexible Node.js web framework
- **tRPC 11:** Type-safe RPC framework for seamless client-server communication
- **Drizzle ORM:** Modern SQL query builder with type safety
- **MySQL/TiDB:** Reliable relational database for data persistence

### Authentication
- **Manus OAuth:** Secure OAuth 2.0 implementation with session management
- **JWT:** JSON Web Tokens for stateless authentication

## 📦 Project Structure

```
datapulse_7_0_application/
├── client/                 # Frontend application
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable UI components
│   │   ├── contexts/      # React contexts
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utility functions and tRPC client
│   │   ├── App.tsx        # Main app component
│   │   └── main.tsx       # Entry point
│   ├── public/            # Static assets
│   └── index.html         # HTML template
├── server/                # Backend application
│   ├── routers.ts         # tRPC procedure definitions
│   ├── db.ts              # Database query helpers
│   ├── _core/             # Core framework files
│   └── *.test.ts          # Test files
├── drizzle/               # Database schema and migrations
│   └── schema.ts          # Table definitions
├── shared/                # Shared types and constants
├── storage/               # S3 storage helpers
├── package.json           # Project dependencies
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite configuration
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites

- **Node.js:** v18 or higher
- **pnpm:** v10 or higher (recommended package manager)
- **MySQL/TiDB:** Database connection string

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd datapulse_7_0_application
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Setup environment variables:**
   Create a `.env.local` file with the following variables:
   ```
   DATABASE_URL=mysql://user:password@localhost:3306/datapulse
   JWT_SECRET=your-secret-key-here
   VITE_APP_ID=your-app-id
   OAUTH_SERVER_URL=https://api.manus.im
   VITE_OAUTH_PORTAL_URL=https://portal.manus.im
   ```

4. **Run database migrations:**
   ```bash
   pnpm db:push
   ```

5. **Start the development server:**
   ```bash
   pnpm dev
   ```

   The application will be available at `http://localhost:3000`

## 📖 Development Guide

### Frontend Development

1. **Create a new page:**
   ```bash
   # Create file: client/src/pages/NewPage.tsx
   ```

2. **Add routing:**
   Update `client/src/App.tsx` to include the new route

3. **Use tRPC hooks:**
   ```tsx
   const { data, isLoading } = trpc.agents.list.useQuery();
   ```

### Backend Development

1. **Define a new procedure:**
   ```ts
   // In server/routers.ts
   myRouter: router({
     myProcedure: protectedProcedure.query(({ ctx }) => {
       // Implementation
     })
   })
   ```

2. **Add database queries:**
   ```ts
   // In server/db.ts
   export async function getMyData() {
     const db = await getDb();
     // Query implementation
   }
   ```

3. **Write tests:**
   ```ts
   // In server/myRouter.test.ts
   describe("myRouter", () => {
     it("should work correctly", async () => {
       // Test implementation
     })
   })
   ```

## 🧪 Testing

Run tests with:
```bash
pnpm test
```

Run tests in watch mode:
```bash
pnpm test:watch
```

## 🔨 Building

Build the project for production:
```bash
pnpm build
```

Start the production server:
```bash
pnpm start
```

## 📝 Available Scripts

| Script | Description |
| :--- | :--- |
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm check` | Run TypeScript type checking |
| `pnpm format` | Format code with Prettier |
| `pnpm test` | Run tests with Vitest |
| `pnpm db:push` | Push database schema changes |

## 🔐 Security

- **OAuth Authentication:** Secure login with Manus OAuth
- **Role-Based Access Control:** Admin and user roles
- **Protected Procedures:** tRPC procedures with authentication checks
- **Database Security:** Prepared statements and parameterized queries
- **HTTPS:** Secure communication in production

## 📊 Database Schema

### Users Table
- `id` (int): Primary key
- `openId` (varchar): OAuth identifier
- `name` (text): User name
- `email` (varchar): User email
- `role` (enum): User role (admin/user)
- `createdAt` (timestamp): Creation date
- `updatedAt` (timestamp): Last update date

### Agents Table
- `id` (int): Primary key
- `userId` (int): Owner user ID
- `name` (varchar): Agent name
- `type` (varchar): Agent type
- `status` (enum): Agent status (active/inactive/error)
- `configuration` (text): JSON configuration

### Data Sources Table
- `id` (int): Primary key
- `userId` (int): Owner user ID
- `name` (varchar): Data source name
- `type` (varchar): Data source type
- `connectionString` (text): Connection details
- `isActive` (boolean): Active status

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Create a feature branch
2. Make your changes
3. Write tests for new features
4. Run `pnpm check` and `pnpm test`
5. Submit a pull request

## 📄 License

This project is proprietary and confidential.

## 👤 Author

**Mohab Emad Ibrhaim Hassan**
- WhatsApp: 01061525548
- Email: mohab.emad3377@gmail.com

## 🆘 Support

For issues and questions, please contact the author or open an issue in the repository.

## 📚 Additional Resources

- [tRPC Documentation](https://trpc.io)
- [React Documentation](https://react.dev)
- [Drizzle ORM Documentation](https://orm.drizzle.team)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Express Documentation](https://expressjs.com)

---

**Last Updated:** December 5, 2025
**Version:** 7.0.0
