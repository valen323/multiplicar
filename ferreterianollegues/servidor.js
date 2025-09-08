//con esta linea llamamos a la libreria express
const express = require('express');
//con esta linea llamamos a la libreria cors
const cors = require('cors');
//con esta linea creamos una instancia de express
const servidor = express();
//midelware aqui se llaman
//con esta linea le decimos a express que vamos a usar cors
servidor.use(cors());
//con esta linea le decimos a express que vamos a usar json
servidor.use(express.json());
//esta es la funcion que se ejecuta cuando se haga
//la peticion a la ruta raiz
Tabnine | Edit | Test | Explain | Document
servidor.post('/')