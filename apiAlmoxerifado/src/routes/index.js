import express from 'express';

const route = (app) => {
    let message = 'Bem-vindo, execução feita com suucesso!'
    app.route('/').get((req, res) =>res.status(200).send(message))
app.use(express.json())
}

export default route;