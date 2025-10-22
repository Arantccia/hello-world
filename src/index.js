import type { Request, Response } from 'express';
import express from 'express';


const app = express();
const PORT = 3000;

app.get('/', (_req: Request, res: Response) => {
    res.status(200).json({
        message: "Express done!",
        status: "ok"
    })
})


app.listen(PORT, () => {
    console.log(`init port ${PORT}`)
})

greet("Hello, world")

function greet(msm: string) {
    console.log(msm)
}



