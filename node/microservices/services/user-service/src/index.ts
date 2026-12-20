import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import env from './config';
import routes from './routes';

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

app.use('/', routes);

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err.message);
  res.status(500).json({ error: 'Internal Server Error', message: err.message });
});

const PORT = parseInt(env.PORT, 10);

app.listen(PORT, () => {
  console.log(`User Service running on port ${PORT} in ${env.NODE_ENV} mode`);
});
