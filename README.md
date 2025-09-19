# QR Attendance System

A modern web-based attendance management system that uses QR codes for quick and efficient attendance tracking. Built with Node.js/Express backend and Next.js frontend.

## Features

- 🔐 **User Authentication** - Secure login system for faculty and students
- 📱 **QR Code Generation** - Dynamic QR codes for attendance sessions
- 📊 **Attendance Tracking** - Real-time attendance monitoring
- 👨‍🏫 **Faculty Management** - Faculty can create and manage attendance sessions
- 📈 **Session Management** - Track multiple attendance sessions
- 🎯 **Real-time Updates** - Live attendance status updates

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Icons** - Icon library
- **QR Code Libraries** - QR code generation and scanning
  - `qrcode` - QR code generation
  - `qr-code-styling` - Styled QR codes
  - `html5-qrcode` - QR code scanning

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

## Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/QR-Attendance-System.git
cd QR-Attendance-System
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
MONGODB_URI=your-mongodb-connection-string
PORT=3001
JWT_SECRET=your-jwt-secret-key
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

## Running the Application

### Start Backend Server
```bash
cd backend
node server.js
```
The backend will run on `http://localhost:3001`

### Start Frontend Development Server
```bash
cd frontend
npm run dev
```
The frontend will run on `http://localhost:3000`

## Project Structure

```
QR-Attendance-System/
├── backend/
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   ├── server.js        # Main server file
│   ├── createFaculty.js # Faculty creation utility
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/         # Next.js app directory
│   │   ├── components/  # React components
│   │   └── ...
│   ├── public/          # Static assets
│   ├── package.json
│   └── next.config.ts
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Attendance
- `GET /api/attendance` - Get attendance records
- `POST /api/attendance` - Mark attendance

### Attendance Sessions
- `GET /api/attendanceSession` - Get all sessions
- `POST /api/attendanceSession` - Create new session
- `PUT /api/attendanceSession/:id` - Update session
- `DELETE /api/attendanceSession/:id` - Delete session

## Usage

1. **Faculty Login**: Faculty members log in to create attendance sessions
2. **Generate QR Code**: Faculty generates a unique QR code for each class/session
3. **Student Attendance**: Students scan the QR code to mark their attendance
4. **Track Attendance**: Faculty can view real-time attendance data
5. **Session Management**: Manage multiple attendance sessions

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

Your Name - your.email@example.com

Project Link: [https://github.com/your-username/QR-Attendance-System](https://github.com/your-username/QR-Attendance-System)

## Acknowledgments

- Next.js team for the amazing framework
- MongoDB team for the database solution
- All contributors who helped make this project better