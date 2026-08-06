const express = require('express')
const indexRouter = require('./routes/indexRouter.js')

const app = express()
const PORT = 3000

app.use(express.urlencoded({ extended: true}))
app.set('view engine', 'ejs')
app.use('/', indexRouter)



app.listen(PORT, () =>{
    console.log(`Server is running at http://localhost:${PORT}`)
} )