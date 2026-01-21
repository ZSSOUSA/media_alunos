const express = require('express');
const app = express();
app.use(express.json());

let alunos = [
    {id: 1, 
        nome: "Zaqueu silva", 
        mediaMatematica: 8.5},
    {id: 2, 
        nome: "Isabelle santos", 
        mediaMatematica: 7.8},
    {id: 3, 
        nome: "Yasmin Silva", 
        mediaMatematica: 9.2},
    {id: 4, 
        nome: "Jonatas Souza", 
        mediaMatematica: 6.7},
    {id: 5, 
        nome: "Clara Oliveira", 
        mediaMatematica: 8.9},
];

// listar todos
app.get('/alunos', (req, res) => { 
    res.json(alunos); }); 

// buscar por ID 
app.get('/alunos/:id', (req, res) => { 
    const id = parseInt(req.params.id); 
    const aluno = alunos.find(a => a.id === id); 

    if (!aluno) { return res.status(404).json({erro: "Aluno não encontrado"}); 
} 
res.json(aluno); }); 

//buscar nome 
app.get('/buscar', (req, res) => { 
    const nome = req.query.nome?.toLowerCase(); 
    if (!nome) { return res.status(400).json({erro: "Informe o nome na query string"}); 
} 
    const aluno = alunos.find(a => a.nome.toLowerCase().includes(nome)); 
    if (!aluno) { 
        return res.status(404).json({erro: "Aluno não encontrado"}); 
} res.json(aluno); }); 

/*CRIAR SERVIDOR */ 
app.listen(3000, () => { 
    console.log("Servidor rodando na porta http://localhost:3000"); });