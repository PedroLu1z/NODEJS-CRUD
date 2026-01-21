import express from 'express'

import "dotenv/config";
import { PrismaClient } from '../generated/prisma/client'

const prisma = new PrismaClient()

export { prisma }

const app = express();
app.use(express.json())

const carro = [];

app.get('/carros', (req, res) =>{
    res.status(200).json(carro);
});

app.listen(3000, (req, res)=>{
    console.log("Servidor rodando...")
});


app.post('/carros', async (req, res) =>{
    await prisma.carro.create({
        data:{
            nome_carro: req.body.nome_carro,
            marca: req.body.marca,
            ano: req.body.ano,
            km_rodado: req.body.km_rodado
        }
    })
    res.status(201).json(req.body);
})