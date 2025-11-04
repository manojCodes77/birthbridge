# 🤰 BirthBridge - Maternal & Newborn Health Coordination System

A beautiful, responsive web application for coordinating maternal and newborn healthcare with two specialized dashboards.

## 🎯 Overview

BirthBridge is a comprehensive healthcare management system designed to:

1. **Empower Healthcare Workers** - Register mothers, track pregnancies, record visits, manage deliveries, and track vaccinations
2. **Support Mothers** - View pregnancy progress, access health records, get care tips, and receive SMS reminders
3. **Monitor Babies** - Track vaccination schedules, receive health milestones, and access baby care guidelines

## ✨ Key Features

### 📱 Patient Dashboard (Mothers & Newborns)

**Pregnant Woman Profile:**

- Search profile by phone number or Aadhar
- View gestational age and pregnancy timeline
- Check vital signs (BP, hemoglobin, weight)
- See next checkup date with SMS reminders
- Access trimester-specific pregnancy tips
- View prescription reminders (iron, calcium, etc.)
- Track delivery records

**Newborn Baby Profile:**

- Auto-generated birth profile (Baby ID, weight, condition)
- Complete vaccination schedule (14 vaccines):
  - BCG, OPV, Hepatitis B, DPT, Measles/Rubella, Rotavirus, Pneumococcal
- Vaccination status: Due / Done / Overdue
- SMS reminders for upcoming vaccinations
- Baby care tips (breastfeeding, safe sleep, hygiene)
- Health monitoring guidelines

### 👨‍⚕️ Health Worker Dashboard

**Core Functions:**

1. **Register New Mother** - Aadhar, phone, LMP date → Auto-generates pregnancy timeline
2. **Record Visit** - BP, hemoglobin, weight, symptoms, doctor notes → Risk alerts
3. **Record Delivery** - Auto-creates newborn profile and vaccination schedule
4. **Update Vaccine** - Mark vaccines as completed, send reminders
5. **View Overdue List** - Mothers needing checkups, babies needing vaccines

**Automated Features:**

- Calculate pregnancy weeks from LMP
- Generate checkup schedules (monthly/bi-weekly/weekly by trimester)
- Risk assessment (high BP, low hemoglobin, symptoms)
- Auto-create baby profiles on delivery
- Auto-generate 14-vaccine vaccination schedule
- SMS notifications to parents

## 🎨 Beautiful UI/UX Design

- **Responsive Design** - Mobile-first, works on all screen sizes
- **Modern Colors** - Gradient backgrounds, color-coded status indicators
- **Smooth Animations** - Fade-in, slide-up effects, hover transitions
- **Icons & Emojis** - Visual indicators for quick understanding
- **Cards & Modals** - Clean information architecture
- **Accessible** - Large buttons, clear labels, proper contrast

## 🚀 Tech Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS 4
- **Routing**: React Router 7
- **State Management**: React Context API
- **Data**: Mock data (can be replaced with backend API)
- **Build**: Vite 7
- **Deployment**: Vercel-ready

## 🛠️ Installation & Setup

### Prerequisites

- Node.js 16+ installed

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will open at **http://localhost:5174**

## 👥 Demo Access

### Patient (Mother)

- **Search with Phone**: `9876543210`
- **Search with Aadhar**: `1234-5678-9012`

### Health Worker

- **Email**: `rajesh@health.com`
- **Password**: `demo123`

## 📂 Project Structure

```
src/
├── components/
│   ├── auth/                    # Login & authentication
│   │   ├── Login.tsx
│   │   ├── Signup.tsx
│   │   └── HealthWorkerLogin.tsx
│   ├── patient/                 # Patient dashboards
│   │   ├── PatientLookup.tsx
│   │   ├── MotherDashboard.tsx
│   │   └── BabyDashboard.tsx
│   ├── hospital/                # Health worker & hospital
│   │   ├── HealthWorkerDashboard.tsx
│   │   ├── HospitalDashboard.tsx
│   │   └── RegisterMother.tsx
│   └── ui/                      # Reusable UI components
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Input.tsx
│       ├── Alert.tsx
│       ├── Modal.tsx
│       └── LoadingSpinner.tsx
├── context/
│   ├── AuthContext.tsx          # User authentication
│   └── DataContext.tsx          # Global state management
├── pages/
│   └── Home.tsx                 # Landing page
├── types/
│   └── index.ts                 # TypeScript interfaces
├── utils/
│   └── health.ts                # Health calculations & utilities
└── App.tsx                      # Main router
```

## 🔄 Data Flow

### Mother Registration Flow

```
Health Worker registers mother (Aadhar, phone, LMP)
    ↓
System calculates pregnancy timeline (gestational weeks, due date)
    ↓
Auto-generates checkup schedule based on trimester
    ↓
Mother receives SMS with next checkup date
    ↓
Mother can access profile via phone/Aadhar
```

### Delivery to Vaccination Flow

```
Health Worker records delivery
    ↓
System auto-creates newborn profile
    ↓
Auto-generates 14-vaccine vaccination schedule
    ↓
Parent receives SMS reminders for each vaccine
    ↓
Health worker marks vaccines as completed
    ↓
System tracks vaccination status (due/done/overdue)
```

## 📊 Health Utilities

### Risk Assessment

- **High BP**: Systolic ≥ 140 or Diastolic ≥ 90
- **Low BP**: Systolic < 90 or Diastolic < 60
- **Anemia**: Hemoglobin < 10 g/dL
- **Severe Anemia**: Hemoglobin < 7 g/dL
- **Severe Symptoms**: Bleeding, severe headache, difficulty breathing

### Pregnancy Timeline

- **First Trimester**: 0-12 weeks (Tips: vitamins, hydration, prenatal care)
- **Second Trimester**: 13-27 weeks (Tips: pelvic exercises, calcium, rest)
- **Third Trimester**: 28+ weeks (Tips: labor prep, pain management, warning signs)

### Checkup Schedule

- **Weeks 0-27**: Monthly (28 days)
- **Weeks 28-33**: Bi-weekly (14 days)
- **Weeks 34+**: Weekly (7 days)

### Vaccination Schedule (Newborn)

- **Day 0**: BCG, Hepatitis B, OPV-0
- **Week 6**: OPV-1, DPT-1, Hepatitis B-1, Rotavirus-1
- **Week 10**: OPV-2, DPT-2, Hepatitis B-2, Rotavirus-2
- **Week 14**: OPV-3, DPT-3, Measles/Rubella
- **Month 9**: Measles/Rubella booster

## 🎯 Use Cases

### Use Case 1: Registering a Pregnant Mother

1. Health worker opens "Health Worker Dashboard"
2. Clicks "Register Mother"
3. Enters: Aadhar, phone, name, age, village, LMP date
4. System calculates due date and checkup schedule
5. Mother receives SMS notification
6. Mother can search her profile anytime

### Use Case 2: Recording a Visit

1. Health worker records: BP, hemoglobin, weight, symptoms
2. System flags risk alerts (high BP, low HB, symptoms)
3. Health worker adds doctor notes
4. System saves visit and updates last checkup
5. Mother can see updated vitals in her dashboard

### Use Case 3: Tracking Baby Vaccinations

1. Health worker records delivery
2. System auto-creates baby profile and vaccine schedule
3. Parent receives SMS reminders for each vaccine
4. Health worker marks vaccines as completed when given
5. Parent can see vaccination progress in baby dashboard

## 🌐 URLs & Routes

| Route                            | Description                  |
| -------------------------------- | ---------------------------- |
| `/`                              | Home page                    |
| `/patient-lookup`                | Find patient profile         |
| `/patient/mother/:motherId`      | Mother's health dashboard    |
| `/patient/baby/:babyId`          | Baby's vaccination dashboard |
| `/health-worker/login`           | Health worker login          |
| `/health-worker/dashboard`       | Health worker main dashboard |
| `/health-worker/register-mother` | Register new mother          |
| `/hospital/dashboard`            | Hospital executive dashboard |

## 📱 Responsive Design

- **Mobile**: Full-width, touch-optimized buttons
- **Tablet**: Two-column layouts
- **Desktop**: Three+ column grids with sidebars
- **Works on low bandwidth** - Optimized for rural areas

## 🔐 Security Notes

- This is a demo application using mock data
- All data is stored in React Context (lost on page refresh)
- For production:
  - Add backend API with proper authentication
  - Encrypt sensitive health data
  - Implement proper access control
  - Use secure SMS gateway

## 🎓 Educational Value

This project demonstrates:

- React hooks and context API for state management
- TypeScript for type-safe development
- Tailwind CSS for responsive design
- Component composition and reusability
- Real-world healthcare domain logic
- Date calculations and health metrics

## 🚀 Future Enhancements

- [ ] Backend API integration
- [ ] Database for persistent storage
- [ ] Real SMS gateway integration
- [ ] Multi-language support (Hindi/English)
- [ ] Offline mode for low connectivity
- [ ] Analytics & reporting
- [ ] Video consultation integration
- [ ] Doctor review and approval workflow
- [ ] Hospital inventory management
- [ ] Integration with government health programs

## 📄 License

This project is open source and available for educational purposes.

## 👩‍💻 Author

Created as a comprehensive healthcare management system demo.

---

**BirthBridge** - Empowering healthcare workers and mothers with technology for safe pregnancies and healthy newborns. 👶❤️
