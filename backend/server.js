import express from 'express'
import cors from 'cors'

const app = express()

const PORT = 5000

app.use(cors())

app.use(express.json())

app.post('/login' , (req , res) => {
   console.log("Hello Frontend" , req.body)
})

app.listen(PORT , () => {
   console.log("server is listening on port ", PORT)
})



// client id : 813996701303-r866cs9e0oe04oahqd5uld6skavsogjn.apps.googleusercontent.com
// client server : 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