Mini CRM - Campaign Management

A lightweight CRM web application to create and manage marketing campaigns with AI-generated message suggestions.

Table of Contents
- [Project Overview](#project-overview)
- [Local Setup Instructions](#local-setup-instructions)
- [Architecture](#architecture)
- [Tech Stack & AI Tools](#tech-stack--ai-tools)
- [Known Limitations / Assumptions](#known-limitations--assumptions)


## Project Overview
Mini CRM allows users to:
- Create campaigns with a name, audience size, and custom rules.
- Generate AI-based marketing message suggestions.
- Store campaigns in a MongoDB database.
- View, edit, and manage campaigns from a frontend dashboard.

---

## Local Setup Instructions

### Prerequisites
- Node.js >= 18
- npm >= 9
- MongoDB (local or cloud)
- OpenAI API Key

### Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd Backend
Install dependencies:
npm install

## Architecture

Frontend (React)
      │
      │  REST API
      ▼
Backend (Node.js + Express)
      │
      │  MongoDB Driver
      ▼
MongoDB Database

AI Integration:
Backend → OpenAI API → Generates message suggestions → Frontend

## Tech Stack & AI Tools

Frontend: React, Axios, React-Toastify, CSS

Backend: Node.js, Express, dotenv, Axios

Database: MongoDB

AI Integration: OpenAI GPT API for campaign message generation

Other Tools: Nodemon for live backend reloads


## Known Limitations / Assumptions
AI suggestions rely on OpenAI API; rate limits may cause fallback to mock suggestions.

Only basic rule fields are supported: spend, visits, inactiveDays.

Frontend secret key is required for AI suggestion requests.

No authentication or user roles implemented.

Default campaign message used if no AI suggestion is selected.



## Author

Kanav Sobti