const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());


const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'especialistas'
});


db.connect((err) => {
  if (err) {
    console.error('❌ Erro ao conectar no MySQL:', err);
    return;
  }
  console.log('✅ Conexão bem-sucedida ao MySQL!');
  db.end(); 
});
