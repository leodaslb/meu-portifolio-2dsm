const express = require('express')
const   app = express()

app.use(express.static('public'))

// usar ejs como view 
app.set('view engine', 'ejs')

//permite entender Json
app.use(express.urlencoded({ extended: true }));



let tecnologias = [
    {id: 1, nome:'Html 5', tipo: 'Frontend'},
    {id: 2, nome:'CSS 3', tipo: 'Frontend'},
    {id: 3, nome:'Javascript', tipo: 'Frontend'},
    {id: 4, nome:'Node', tipo: 'Backend'},

]
let idInicio = 5

const sobre = {
    nomeCompleto: 'Leonardo da Silva Lopes Bezerra',
    curso: 'Desenvolvimento de software Multiplataforma',
    instituicao: 'FATEC - Faculdade de Tecnologia de São Paulo',
    inicio: '2025',
}

const disciplinas = ['Lógica e algoritimos', 'Banco de dados Relacional', 'Engenharia de Software',
     'Desenvolvimento Web I','Sistemas Operacionais','Estrutura de dados','Tecnicas de Programação',
      'Matematica para Computação','Desenvolvimento Web II']

const projetos = [{tituloProjeto: 'Plataforma de Análise de dados de Exportação e Importação do estado de SP', 
    descricao: `Projeto do primeiro Semestre do curso de DSM, uma plataforma que analisa dados de exportação dos ultimos 10 anos, do estado de SP
    feito em python, utilizando a biblioteca pandas, com a plataforma google Colab`, link:'https://github.com/Templasan/DSM---Projeto-de-API-1-Semestre'   
},
    { tituloProjeto:'Plataforma de gestão integrada NeweLog',descricao:'Plataforma para gestão de processos, comerciais, administrativos e Operacional da empresa NeweLog',
        link:'https://github.com/CodexDSM/CodeX'
    }
    ]



//rota
app.get('/',(req,res) => {
    let nome = 'Leonardo'
    res.render("index",{
        nome: nome,     
    })

})
app.get('/sobre',(req,res) => {
    res.render("sobre",{
        sobre: sobre
    })

})

app.get('/disciplinas',(req,res) => {
    res.render("disciplinas",{
        disciplinas: disciplinas
    })

})



app.get('/projetos',(req,res) => {
    res.render("projetos",{
        projetos: projetos
    })

})

app.get('/contato',(req,res) => {
    res.render("contato",{
    })

})

app.get('/dashboard',(req,res) => {
    res.render("dashboard",{
        totalDisciplinas : disciplinas.length,
        totalProjetos: projetos.length,
        totalTecs: tecnologias.length
    })

})

// Mostrar tecs
app.get('/tecnologias', (req,res)=> {
    res.render("tecnologias/index",{
    titulo: "Gerenciar Tecnologias",
    listaTecnologias: tecnologias

    })
})
//mostrar formulario para adicionar tech
app.get('/tecnologias/nova', (req,res)=> {
    res.render("tecnologias/form",{
    titulo: "Adicionar Tecnologia",
    tech: null

    })
})

//recebe os dados do formulario
app.post('/tecnologias/nova', (req,res)=> {
    const {nome, tipo}= req.body //pega a tec que vc quer adicionar
    tecnologias.push({id: idInicio++,nome, tipo}) //adiciona a lista
    res.redirect('/tecnologias')
})

//trazer o formulario ja preenchido para editar
app.get('/tecnologias/editar/:id', (req,res) => {
    const id = parseInt(req.params.id) // pega o id que queremos mudar
    const tech = tecnologias.find(t => t.id === id) 

    res.render('tecnologias/form', {
        titulo: "Editar Tecnologia",
        tech: tech
    })
})

//receber o formulario com os novos valores para aquele item
app.post('/tecnologias/editar/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, tipo } = req.body;
    const index = tecnologias.findIndex(t => t.id === id);

    if (index !== -1) {
        tecnologias[index] = { id, nome, tipo };
    }
    res.redirect('/tecnologias');
});
// devolve um array q n conteha o item
app.get('/tecnologias/deletar/:id', (req, res) => {
    const id = parseInt(req.params.id);
    // Cria um novo array sem o item que corresponde ao ID
    tecnologias = tecnologias.filter(t => t.id !== id);
    res.redirect('/tecnologias');
});
app.listen(3010,() =>{console.log('App rodando')})
