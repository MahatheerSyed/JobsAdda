import serverless from 'serverless-http';
import express, { type Request, Response, NextFunction } from 'express';
import session from 'express-session';
import MemoryStore from 'memorystore';
import { registerRoutes } from '../../server/routes';

const SessionStore = MemoryStore(session);

const app = express();

declare module 'express-session' {
  interface SessionData {
    userId?: string;
  }
}

declare module 'http' {
  interface IncomingMessage {
    rawBody: unknown;
  }
}

// Session management
app.use(session({
  secret: process.env.SESSION_SECRET || 'jobs-adda-secret-key-change-in-production',
  resave: false,
  saveUninitialized: false,
  store: new SessionStore({
    checkPeriod: 86400000,
  }),
  cookie: {
    maxAge: 24 * 60 * 60 * 1000,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
  },
}));

app.use(express.json({
  verify: (req, _res, buf) => {
    req.rawBody = buf;
  }
}));
app.use(express.urlencoded({ extended: false }));

// Register API routes
const server = registerRoutes(app);

// Error handler
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  const status = err.status || err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  res.status(status).json({ message });
});

// Export the serverless handler
export const handler = serverless(app);
