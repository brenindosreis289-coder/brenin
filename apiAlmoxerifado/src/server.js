import express from express
import express from 'dotenv/config'
import route from './routes'
const app = express()

route(app)

const porta = process.env.PORTA
const end = process.env.END

app.listen(porta, () =>{
    console.log(`Servidor de Endereço: ${end}:${porta}`)
})