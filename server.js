import express from "express";
import { PrismaClient } from './generated/prisma/index.js'

const prisma = new PrismaClient()

const app = express();
app.use(express.json()) // configura o express para usar o formato json

app.post('/usuarios', async (req,res) =>{ // Rota utilizada para a criação de users com o método post
    await prisma.user.create({
        data: {
            email: req.body.email,
            name: req.body.name,
            age: req.body.age
        }
    })

    res.status(201).json(req.body)
    
})

app.get('/usuarios', async (req,res) =>{
    let users  = []
    if(req.query){ // Aqui utilizamos os QueryParams para filtrar os usuarios, apenas se existirem queryParams
        users = await prisma.user.findMany({
            where: { // utilizamos o where para fazer o filtro dos dados assim como no MySQL
                name: req.query.name,
                email: req.query.email,
                age: req.query.age
            }
        })
    }else{ // caso não existam query params vamos mostrar todo os users
       users = await prisma.user.findMany(); // mostra todos os cadastros
       
    }
    res.status(200).json(users);
    
});

app.put('/usuarios/:id', async (req,res) =>{ // Rota para a atualização de dados do usuario onde usamos como parametro o id, pois ele é único
    await prisma.user.update({
        where: {
            id: req.params.id
        },
        data: { // no data passamos os novos dados que serão alterados
            email: req.body.email,
            name: req.body.name,
            age: req.body.age
        }
    })

    res.status(201).json(req.body)

})

app.delete('/usuarios/:id', async (req,res) => {
    await prisma.user.delete({
        where: { 
            id: req.params.id
        }
    })
    res.status(200).json({message: 'Usuário deletadi com Sucesso!'})
})



/*1) tipo de rota / Método HTTP
2) Endereço*/

app.listen(3000) // o Método listen é utilizado para informar em qual porta o servidor vai rodar.

/*
Criar nossa API de Usuários

- Criar um usuário
- Listar todos os usuários
- Editar um usuário
- Deletar um usuário
*/