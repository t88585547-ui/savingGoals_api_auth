import app from './app.js';
import dotenv from 'dotenv';
import { connectDatabase } from './db.js';
import router from './routes/router.js';
dotenv.config();
const PORT = process.env.PORT || 3000;
app.use('/api', router);
connectDatabase().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
});
//# sourceMappingURL=index.js.map