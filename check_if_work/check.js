const port = 5688;

const express = require('express');
const app = express();
app.use(express.json());

const bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({extended: false}));

const path=require('path');
app.use(express.static(path.join(__dirname,"")));

let Pokemons=[];

app.post('/pokemon_check',(req,res) => {
    let pokemon={};
    //const BPCheckTime=new Date()+180;
    pokemon.name=req.body.name;
    pokemon.number=Number(req.body.num);
    pokemon.type=req.body.type;
    pokemon.personal=req.body.personal;
    //user.date=(BPCheckTime);
    Pokemons.push(pokemon);
    console.log(Pokemons);
    res.status(200).json("ok");
    });
    
app.get('/pokemon_check',(req,res) => {
    res.status(200).json(Pokemons);
    });
    
app.put('/pokemon_check',(req,res) => {
    let pokemon={};
    let idx=req.body.id;
    //const BPCheckTime=new Date()+180;
    pokemon.name=req.body.name;
    pokemon.number=Number(req.body.num);
    pokemon.type=req.body.type;
    pokemon.personal=req.body.personal;
    //user.date=(BPCheckTime);
    console.log(pokemon);
    Pokemons[idx]=pokemon;
    res.status(200).json("ok");
    });
    
app.delete('/pokemon_check',(req,res) => {
    let idx=req.body.id;
    Pokemons.splice(idx,1);
    res.status(200).json(Pokemons);
    });

app.get('/admin',(req,res) => {
res.status(200).sendFile(path.join(__dirname,"/check.html"));
});

app.get('/',(req,res) => {
res.status(200).sendFile(path.join(__dirname,"/check.html"));
});

app.listen(port, () => {
    console.log(`Now listening on port http://localhost:${port}`);
});