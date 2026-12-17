import { app } from './app.js';
import { env } from './config.js';
import { migrate } from './db/pool.js';

await migrate();
app.listen(env.PORT, () => console.log(`API listening on http://localhost:${env.PORT}`));
