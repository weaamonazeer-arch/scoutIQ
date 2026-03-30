# ScoutIQ - Esports Talent Scouting Platform

A comprehensive full-stack web platform for Counter-Strike 2 (CS2) talent scouting, designed for esports clubs and coaches to discover and evaluate players using advanced analytics and filtering systems.

## 🚀 Features

### For Players
- **Profile Management**: Create detailed player profiles with CS2-specific information
- **Demo Upload**: Upload CS2 demo files for performance analysis
- **Performance Analytics**: View detailed statistics, trends, and skill scores
- **Skill Tracking**: Monitor improvement across multiple metrics

### For Clubs/Scouts
- **Advanced Player Search**: Filter players by skill, consistency, discipline, location, and more
- **Detailed Player Reports**: Comprehensive analytics including soft skills and behavioral metrics
- **Shortlist Management**: Save and organize promising candidates with notes
- **Performance Charts**: Visual analytics using Recharts for better insights

### Core Metrics
- **Skill Score**: Weighted combination of K/D ratio, ADR, headshot %, win rate, clutch performance
- **Consistency Score**: Stability analysis of performance across matches
- **Discipline Score**: Based on quit rates and match completion behavior
- **Improvement Score**: Tracks player progression over time

## 🛠 Tech Stack

### Backend
- **Node.js** + **Express.js**
- **PostgreSQL** with **Prisma ORM**
- **JWT Authentication**
- **Multer** for file uploads
- **bcryptjs** for password hashing

### Frontend
- **React 18** with **React Router**
- **Tailwind CSS** for styling
- **Recharts** for data visualization
- **Lucide React** for icons
- **Axios** for API communication

### DevOps
- **Docker** + **Docker Compose**
- **Multi-container setup** (Frontend, Backend, PostgreSQL)
- **Persistent volumes** for data storage
- **Automatic migrations** and seeding

## 🎨 Design System

### Color Palette
- Background: `#0F1115`
- Card Background: `#161A22`
- Border: `#232A36`
- Primary Navy: `#0B1F3B`
- Accent Neon Green: `#39FF88`
- Text Main: `#EAEAEA`
- Text Muted: `#9AA4B2`

### UI Features
- Dark mode only (default)
- Modern rounded corners and clean spacing
- Responsive design for all screen sizes
- Smooth transitions and professional layout
- Premium esports SaaS aesthetic

## 📋 Quick Start

### Prerequisites
- Docker and Docker Compose installed on your system
- Git for cloning the repository

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd scouitq
```

2. **Start the application**
```bash
docker compose up --build
```

That's it! The entire platform will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Database**: Automatically provisioned and seeded

### Demo Accounts

The platform comes pre-seeded with demo data:

**Club Account:**
- Email: `club@scouitq.com`
- Password: `club123`

**Player Accounts:**
- Email: `player1@scouitq.com` through `player10@scouitq.com`
- Password: `player123`

## 📁 Project Structure

```
scouitq/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema
│   │   └── seed.js            # Seed data script
│   ├── middleware/
│   │   └── auth.js            # Authentication middleware
│   ├── routes/
│   │   ├── auth.js            # Authentication routes
│   │   ├── player.js          # Player-specific routes
│   │   ├── club.js            # Club-specific routes
│   │   └── demo.js            # Demo upload routes
│   ├── utils/
│   │   └── scoring.js         # Scoring algorithms
│   ├── server.js              # Express server
│   ├── package.json
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── pages/             # React page components
│   │   ├── contexts/          # React contexts
│   │   ├── App.js             # Main app component
│   │   └── index.js           # Entry point
│   ├── public/
│   ├── package.json
│   ├── tailwind.config.js
│   └── Dockerfile
├── uploads/                   # Demo file storage
├── docker-compose.yml         # Docker configuration
└── README.md
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Player Routes
- `GET /api/player/profile` - Get player profile
- `PUT /api/player/profile` - Update player profile
- `GET /api/player/matches` - Get player matches
- `GET /api/player/analytics` - Get player analytics

### Club Routes
- `GET /api/club/players` - Search and filter players
- `GET /api/club/player/:id` - Get detailed player report
- `POST /api/club/shortlist` - Add player to shortlist
- `GET /api/club/shortlist` - Get club shortlist
- `DELETE /api/club/shortlist/:playerId` - Remove from shortlist

### Demo Upload
- `POST /api/demo/upload` - Upload CS2 demo file
- `GET /api/demo/files` - List uploaded files

## 🎯 Key Features Explained

### Demo Upload System
- Players upload `.dem` files from CS2 matches
- Backend processes demos and generates realistic match statistics
- Each demo generates 5-10 match records with comprehensive stats
- Updates player's aggregated scores automatically

### Scoring Engine
The platform uses sophisticated algorithms to calculate player metrics:

**Skill Score Formula:**
```
SkillScore = (ADR/100 * 25) + (KD/2 * 25) + (HS% * 20) + (WinRate * 15) + (ClutchRate * 10) + (UtilityDamage/200 * 5)
```

**Consistency Score:** Based on variance of ADR and K/D ratios across recent matches

**Discipline Score:** Calculated from quit rates and match completion patterns

### Advanced Filtering
Clubs can filter players by:
- Age range and nationality
- Preferred in-game role
- Minimum performance thresholds
- Skill, consistency, and discipline scores
- Geographic location

## 🔒 Security Features

- **JWT-based authentication** with secure token handling
- **Role-based access control** (Player vs Club permissions)
- **Input validation** using express-validator
- **Password hashing** with bcryptjs
- **CORS protection** and security headers

## 🚀 Deployment

The Docker setup makes deployment incredibly simple:

1. **Development**: `docker compose up --build`
2. **Production**: Update environment variables and run the same command

The platform includes:
- **Health checks** for all services
- **Automatic database migrations**
- **Persistent data storage**
- **Volume mounting** for uploaded files

## 📊 Database Schema

### Core Tables
- **users**: Authentication and role management
- **players**: Player profiles and CS2-specific data
- **matches**: Individual match performance records
- **club_shortlist**: Club's saved players with notes

### Relationships
- Users → Players (1:1 for PLAYER role)
- Players → Matches (1:many)
- Users → ClubShortlist (1:many for CLUB role)
- Players → ClubShortlist (1:many)

## 🎮 Demo Data

The seed script creates:
- **1 Club user** for testing club features
- **10 Player profiles** with realistic CS2 player names
- **100+ Match records** with authentic performance statistics
- **Diverse skill levels** and play styles

## 🔄 Future Enhancements

Planned features include:
- **Cross-game identity** tracking
- **Smart alerts** for player availability
- **Advanced analytics** with machine learning
- **Team composition** recommendations
- **Video integration** for match analysis
- **Mobile applications** for iOS and Android

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test with the Docker setup
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Check the demo accounts for testing
- Review the API documentation above
- Ensure Docker is properly configured
- Verify all containers are running correctly

---

**ScoutIQ** - The future of esports talent discovery. 🎯
