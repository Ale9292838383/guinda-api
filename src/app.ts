import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

const app = express();

// Middlewares globales
app.use(express.json());
app.use(cors());
app.use(helmet());

// Health check para probar que el servidor responde
app.get('/health', (_, res) => res.json({ ok: true }));

export default app;