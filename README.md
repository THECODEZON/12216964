# AI-Powered Support Ticket System

## Project Overview
This is a production-ready AI-Powered Support Ticket System designed for enterprise IT services. It allows employees to raise support tickets which are automatically categorized and prioritized using an AI logic (Keyword-based / Extensible to OpenAI). Admins can manage tickets via a dynamic dashboard with real-time analytics.

## Tech Stack
- **Frontend**: React.js, Tailwind CSS, Chart.js, Framer Motion, Axios.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JWT Authentication.
- **DevOps**: Docker, Docker Compose, GitHub Actions.

## Features
1. **Authentication & Roles**: Secure Login/Register for Employees and Admins.
2. **Raise Ticket**: Employees can submit tickets with auto-generated IDs.
3. **AI Classification**: Automatically assigns Category (Network, Hardware, etc.) and Priority (Low, Medium, High) based on description.
4. **Ticket Workflow**: Status lifecycle (Open -> In Progress -> Resolved -> Closed).
5. **Admin Dashboard**: Visual analytics of ticket stats using Chart.js.
6. **Search & Filter**: Filter tickets by status and priority.
7. **Responsive UI**: Modern UI with sidebar and animations.

## Project Structure
```
/
├── backend/            # Node.js API
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── utils/          # AI Logic
│   └── server.js
├── frontend/           # React App
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── utils/
├── .github/workflows/  # CI Pipeline
├── docker-compose.yml
└── README.md
```

## How to Run Locally

### Prerequisites
- Node.js & npm
- MongoDB (Running locally or via Docker)

### Steps
1. **Clone the repo**
   ```bash
   git clone <repo-url>
   cd support-ticket-system
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   # Create .env file with MONGO_URI and JWT_SECRET
   npm start
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm start
   ```

4. **Using Docker (Recommended)**
   ```bash
   docker-compose up --build
   ```
   - Frontend: `http://localhost:80`
   - Backend: `http://localhost:5000`

## AI Logic Explanation
The system uses a `classifyTicket` utility in `backend/utils/aiService.js`. It scans the ticket description for keywords to determine:
- **Category**: e.g., "wifi" -> Network, "laptop" -> Hardware.
- **Priority**: e.g., "urgent" -> High, "slow" -> Medium.
*Note: This can be easily replaced with an OpenAI API call.*

## Deployment
- **Docker**: The application is fully containerized.
- **CI/CD**: GitHub Actions workflow runs on push to build and test images.
- **Cloud**: Deploy the `docker-compose.yml` to an AWS EC2 instance or Azure VM.
