# Next.js AMD Frontend

This project is a secure and scalable web application that implements advanced answering machine detection (AMD) using Twilio. It integrates various AMD strategies to enhance call handling and improve user experience.

## Features

- **Twilio Integration**: Seamlessly initiate and manage calls using Twilio's API.
- **Advanced Answering Machine Detection**: Utilizes multiple strategies for detecting whether a call is answered by a human or a machine.
- **Real-time Call Analysis**: Provides real-time feedback on call status and analysis.
- **User-friendly Interface**: Intuitive components for dialing numbers and selecting AMD strategies.

## Project Structure

```
nextjs-amd-frontend
├── src
│   ├── app
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── api
│   │       ├── calls
│   │       │   └── route.ts
│   │       └── twilio
│   │           └── route.ts
│   ├── components
│   │   ├── CallAnalyzer
│   │   │   ├── index.tsx
│   │   │   └── styles.module.css
│   │   ├── CallControls.tsx
│   │   └── Header.tsx
│   ├── hooks
│   │   ├── useCallStream.ts
│   │   └── useAMD.ts
│   ├── lib
│   │   ├── twilioClient.ts
│   │   └── realtime.ts
│   ├── services
│   │   ├── amd-strategies
│   │   │   ├── rfc336-heuristics.ts
│   │   │   ├── machine-learning.ts
│   │   │   └── tone-analysis.ts
│   │   └── apiClient.ts
│   ├── styles
│   │   └── globals.css
│   └── types
│       └── index.ts
├── public
│   └── favicon.ico
├── .env.example
├── next.config.js
├── package.json
├── tsconfig.json
└── README.md
```

## Getting Started

1. **Clone the repository**:
   ```
   git clone <repository-url>
   cd nextjs-amd-frontend
   ```

2. **Install dependencies**:
   ```
   npm install
   ```

3. **Set up environment variables**:
   Copy `.env.example` to `.env` and fill in the required values.

4. **Run the application**:
   ```
   npm run dev
   ```

5. **Access the application**:
   Open your browser and navigate to `http://localhost:3000`.

## Key Decisions

- **Framework Choice**: Next.js was chosen for its server-side rendering capabilities and ease of integration with APIs.
- **AMD Strategies**: The project implements multiple strategies for AMD detection to ensure high accuracy and reliability.
- **Real-time Processing**: Leveraging WebSocket connections for real-time audio processing enhances the responsiveness of the application.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.