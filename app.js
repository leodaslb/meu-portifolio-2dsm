const express = require('express')
const   app = express()
const db = require('./db')

app.use(express.static('public'))

// usar ejs como view 
app.set('view engine', 'ejs')

//permite entender Json
app.use(express.urlencoded({ extended: true }));



const sobre = {
    nomeCompleto: 'Leonardo da Silva Lopes Bezerra',
    curso: 'Desenvolvimento de software Multiplataforma',
    instituicao: 'FATEC - Faculdade de Tecnologia de São Paulo',
    inicio: '2025',
}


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

app.get('/disciplinas',async (req,res) => {
    const [disciplinasBD] = await db.query('SELECT nome as saida from disciplinas ');
   
    res.render("disciplinas",{
        disciplinas: disciplinasBD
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

app.get('/dashboard', async (req,res) => {
    // Busca a contagem de tecnologias no banco
    const [resultadoTec] = await db.query('SELECT COUNT(*) as total FROM tecnologias');
    const totalTecs = resultadoTec[0].total;
    const [resultadoDisc] = await db.query('SELECT COUNT(*) as total FROM disciplinas')
    const totalDisc = resultadoDisc[0].total

    res.render("dashboard",{
        totalDisciplinas : totalDisc, 
        totalProjetos: projetos.length,    
        totalTecs: totalTecs
    })
})

// Mostrar tecs
app.get('/tecnologias', async (req,res)=> {
    try {
        const [linhas] = await db.query('SELECT * FROM tecnologias');
        
        res.render("tecnologias/index",{
            titulo: "Gerenciar Tecnologias",
            listaTecnologias: linhas 
        })
    } catch (erro) {
        console.log(erro);
        res.send("Erro ao buscar dados");
    }
})

// 2. FORMULÁRIO DE CRIAÇÃO
app.get('/tecnologias/nova', (req,res)=> {
    res.render("tecnologias/form",{
        titulo: "Adicionar Tecnologia",
        tech: null
    })
})

// 3. SALVAR NOVO
app.post('/tecnologias/nova', async (req,res)=> {
    const {nome, tipo} = req.body;
    
   
    await db.query('INSERT INTO tecnologias (nome, tipo) VALUES (?, ?)', [nome, tipo]);
    
    res.redirect('/tecnologias');
})


app.get('/tecnologias/editar/:id', async (req,res) => {
    const id = req.params.id;
    
    // Buscamos no banco onde o ID é igual ao passado
    const [linhas] = await db.query('SELECT * FROM tecnologias WHERE id = ?', [id]);
    
    
    if(linhas.length > 0){
        res.render('tecnologias/form', {
            titulo: "Editar Tecnologia",
            tech: linhas[0] 
        })
    } else {
        res.redirect('/tecnologias');
    }
})


app.post('/tecnologias/editar/:id', async (req, res) => {
    const id = req.params.id;
    const { nome, tipo } = req.body;

    await db.query('UPDATE tecnologias SET nome = ?, tipo = ? WHERE id = ?', [nome, tipo, id]);

    res.redirect('/tecnologias');
});


app.get('/tecnologias/deletar/:id', async (req, res) => {
    const id = req.params.id;

    await db.query('DELETE FROM tecnologias WHERE id = ?', [id]);

    res.redirect('/tecnologias');
});

app.listen(3010,() =>{console.log('App rodando com MySQL')})
