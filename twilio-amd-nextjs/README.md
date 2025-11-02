# twilio-amd-nextjs

## Overview
This project is a telephony enhancement application that utilizes Twilio's API to make outbound calls and detect whether a human or machine answers. It implements multiple strategies for Answering Machine Detection (AMD) and provides a user-friendly interface for managing calls.

## Features
- Outbound calling to US toll-free numbers.
- Multi-strategy AMD selection (Twilio native, Jambonz, Hugging Face model, Gemini Flash).
- Real-time audio processing and human detection.
- Call history logging with filtering options.
- User authentication and management.

## Tech Stack
- **Frontend/Backend**: Next.js 14+ (TypeScript)
- **Database**: PostgreSQL via Prisma ORM
- **Authentication**: Better-Auth
- **AI/ML**: Python (FastAPI) for Hugging Face/Gemini models
- **Integrations**: Twilio SDK, Jambonz for SIP-based AMD
- **Other**: Docker for service management, ESLint/Prettier for code quality

## Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- Docker (for PostgreSQL and Python service)
- Twilio account (sign up at [Twilio](https://twilio.com))

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd twilio-amd-nextjs
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up environment variables:
   - Copy `.env.example` to `.env` and fill in the required values.

4. Set up PostgreSQL:
   - Use Docker to run PostgreSQL:
     ```
     docker-compose up -d
     ```

5. Run Prisma migrations:
   ```
   npx prisma migrate dev
   ```

6. Start the development server:
   ```
   npm run dev
   ```

### Running the Python Service
1. Navigate to the `python-service` directory:
   ```
   cd python-service
   ```

2. Build and run the Python service using Docker:
   ```
   docker build -t python-service .
   docker run -p 5000:5000 python-service
   ```

## Usage
- Access the application at `http://localhost:3000`.
- Authenticate using the provided credentials.
- Use the dial interface to initiate calls and select the desired AMD strategy.
- Monitor call status and history through the UI.

## API Endpoints
- **Dial Call**: `POST /api/dial`
- **Twilio Callbacks**: `POST /api/twilio`

## Testing
- Use the provided test numbers for voicemail simulation:
  - Costco: 1-800-774-2678
  - Nike: 1-800-806-6453
  - PayPal: 1-888-221-1161
- Test human detection with your own phone.

## AMD Comparison
| Strategy         | Accuracy | Latency | Cost   |
|------------------|----------|---------|--------|
| Twilio Native    | TBD      | TBD     | TBD    |
| Jambonz          | TBD      | TBD     | TBD    |
| Hugging Face     | TBD      | TBD     | TBD    |
| Gemini Flash     | TBD      | TBD     | TBD    |

## Key Decisions
- Chose Next.js for its server-side rendering capabilities and ease of integration with APIs.
- Selected Prisma for its type-safe database interactions.
- Implemented multiple AMD strategies to enhance detection accuracy and flexibility.

## License
This project is licensed under the MIT License. See the LICENSE file for details.