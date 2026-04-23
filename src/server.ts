import express from 'express'
import cors from 'cors'
import appRoutes from './routes/routes'

const app = express()
const port = 3000

app.use(cors())
app.use(express.json())
app.use('/', appRoutes)   

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
