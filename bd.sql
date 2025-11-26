CREATE DATABASE portfolio_db;
USE portfolio_db;

CREATE TABLE tecnologias (
    id INT AUTO_INCREMENT PRIMARY	 KEY,
    nome VARCHAR(255) NOT NULL	,
    tipo VARCHAR(255) NOT NULL
);

INSERT INTO tecnologias (nome, tipo) VALUES ('Node.js', 'Backend');
INSERT INTO tecnologias (nome, tipo) VALUES ('HTML5', 'Frontend');
select * from tecnologias;

create table disciplinas (
	id int auto_increment primary key,
    nome varchar(30)
);
insert into disciplinas (nome) values ('Logica e algoritimos');
INSERT INTO disciplinas (nome) VALUES ('Desenvolvimento Web I');
INSERT INTO disciplinas (nome) VALUES ('Design Digital');
INSERT INTO disciplinas (nome) VALUES ('Engenharia de Software I');
INSERT INTO disciplinas (nome) VALUES ('Modelagem de Banco de Dados');
INSERT INTO disciplinas (nome) VALUES ('Banco de Dados Relacional');
INSERT INTO disciplinas (nome) VALUES ('Desenvolvimento Web II');
INSERT INTO disciplinas (nome) VALUES ('Engenharia de Software II');
INSERT INTO disciplinas (nome) VALUES ('Estrutura de Dados');
INSERT INTO disciplinas (nome) VALUES ('Matemática para Computação');
INSERT INTO disciplinas (nome) VALUES ('Técnicas de Programação I');