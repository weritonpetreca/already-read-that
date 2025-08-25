-- Documentação: O Spring executa este script na inicialização.
-- Usamos para pré-cadastrar os dados do nosso sistema, facilitando testes e demonstrações.
INSERT INTO book (title, pages, book_genre)
VALUES
('O Guia de Alquimia de Vesemir', 72, 'ALCHEMY'),
('Bestiário Completo', 350, 'BESTIARY'),
('A Arte da Espada', 124, 'SWORD_PLAY'),
('Poções para Iniciados', 90, 'ALCHEMY'),
('Óleos e Elixires', 150, 'ALCHEMY'),
('Mutagênicos Avançados', 210, 'ALCHEMY'),
('A Teoria da Transmutação', 180, 'ALCHEMY');

INSERT INTO witcher (name, password, xppoints)
VALUES
('Geralt', 'senha123', 15),
('Ciri', 'senha123', 22),
('Yennefer', 'senha123', 8);