# University Workforce Management System

A comprehensive mobile-first workforce management system for university support staff including housekeeping, mess, catering, and inventory teams.

## Project Structure

```
university-workforce-app/
├── backend/              # Node.js REST API with PostgreSQL
├── mobile/              # Flutter mobile app (Android/iOS)
├── web-console/         # React admin & supervisor dashboard
└── docs/                # Documentation and setup guides
```

## Features (Phase 1 - MVP)

### Core Modules
- ✅ **Authentication**: OTP-based login with PIN/biometric unlock
- ✅ **Attendance**: GPS + selfie punch in/out with geo-fencing
- ✅ **Work Records**: Room-by-room, classroom, mess duty logging
- ✅ **Task Management**: Daily to-do lists and assignments
- ✅ **Leave Management**: Apply, approve, track balances
- ✅ **Notifications**: Push notifications for assignments and updates
- ✅ **Reports**: Attendance, work coverage, payroll export
- ✅ **Admin Configuration**: Locations, users, departments, policies

### Key Capabilities
- Offline-first mobile app with auto-sync
- Real-time supervisor dashboard
- QR code fallback for attendance
- Multi-language support (English, Hindi, Punjabi)
- Geo-fence validation with GPS coordinates
- Photo documentation for work completion
- Role-based access control
- Audit trail for all sensitive actions

## Tech Stack

### Backend
- **Runtime**: Node.js 24.x + Express
- **Database**: PostgreSQL 15+ with PostGIS
- **Authentication**: JWT + OTP via SMS gateway
- **Storage**: Local/S3 for photos and documents
- **Real-time**: Socket.io for live updates
- **Queue**: Bull + Redis for async jobs

### Mobile App
- **Framework**: Flutter 3.x
- **State Management**: Riverpod
- **Local DB**: Drift (SQLite)
- **Maps**: Google Maps / OpenStreetMap
- **Notifications**: Firebase Cloud Messaging

### Web Console
- **Framework**: React 18 + TypeScript
- **UI Library**: Material-UI / Ant Design
- **State**: Redux Toolkit or Zustand
- **Charts**: Recharts / Chart.js

## Quick Start

### Prerequisites
- Node.js 18+ and npm
- PostgreSQL 15+ with PostGIS extension
- Flutter SDK 3.x
- Redis (for background jobs)
- Firebase account (for FCM)

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database and service credentials
npm run db:migrate
npm run db:seed
npm start
```

### Mobile App Setup
```bash
cd mobile
flutter pub get
flutter run
```

### Web Console Setup
```bash
cd web-console
npm install
npm start
```

## Environment Variables

See `.env.example` files in each directory for required configuration.

## Default Admin Credentials

After seeding, login with:
- **Phone**: +919999999999
- **OTP**: 123456 (dev mode only)

## API Documentation

API docs available at `http://localhost:5000/api-docs` after starting the backend.

## Database Schema

See `backend/docs/schema.sql` for complete database structure.

## Deployment

See `docs/deployment.md` for production deployment guide.

## Testing

```bash
# Backend tests
cd backend && npm test

# Mobile tests
cd mobile && flutter test

# Web console tests
cd web-console && npm test
```

## Security Features

- TLS/HTTPS only in production
- JWT token rotation
- OTP rate limiting
- Device binding per worker
- Mock location detection
- Geo-fence validation
- Photo and location data encryption
- Role-based access control
- Comprehensive audit logging

## License

Proprietary - University Internal Use Only

## Support

For issues and questions, contact the IT helpdesk.
