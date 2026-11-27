USE biblioteca;

CREATE TABLE IF NOT EXISTS livros (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(200) NOT NULL,
    autor VARCHAR(150) NOT NULL,
    genero VARCHAR(80) NOT NULL,
    ano_publicacao SMALLINT UNSIGNED NOT NULL,
    quantidade INT UNSIGNED NOT NULL DEFAULT 0
) DEFAULT CHARACTER SET utf8mb4;

INSERT INTO livros (titulo, autor, genero, ano_publicacao, quantidade) VALUES
    ('O Farol de Sal', 'Clara Nogueira', 'Aventura', 2018, 4),
    ('As Cartas de Aurora', 'Helena Duarte', 'Romance', 2021, 3),
    ('O Mistério da Estação Vazia', 'Rafael Campos', 'Suspense', 2016, 2),
    ('A Cidade Entre Nuvens', 'Lívia Andrade', 'Fantasia', 2023, 5),
    ('Do Outro Lado de Marte', 'Bruno Vieira', 'Ficção científica', 2020, 3),
    ('Versos de Janela Aberta', 'Marta Ribeiro', 'Poesia', 2015, 0),
    ('O Quintal dos Inventos', 'Sofia Almeida', 'Infantil', 2022, 6),
    ('Caminhos do Sertão', 'Daniel Batista', 'Crônica', 2019, 2);

SELECT * FROM livros ORDER BY id;