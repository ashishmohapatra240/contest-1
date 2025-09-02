import express from 'express';
import cookieParser from 'cookie-parser';
import authRoute from './routes/auth.route.js';

const app = express();

app.use(cookieParser());


app.use(express.json());


app.get("/", (req, res) => {
    console.log("here")
    res.status(200).json({ message: "Hi THere" })
})

app.use("/api/v1/auth", authRoute)

app.listen(4000, () => {
    console.log('Server is running on port 4000');
});


