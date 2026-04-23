-- Inserindo usuários
INSERT INTO User (id, name, email, password, role) VALUES
(1, 'Marcelo', 'marcelo@example.com', '$2b$10$R5IJ/Ty5Ourv0bZG4uDcAu/1dlB/rZmWDjRoYqo2jngWIAlf9JUCi', 'admin'),
(2, 'João', 'joao@example.com', '$2b$10$R5IJ/Ty5Ourv0bZG4uDcAu/1dlB/rZmWDjRoYqo2jngWIAlf9JUCi', 'user'),
(3, 'Maria', 'maria@example.com', '$2b$10$R5IJ/Ty5Ourv0bZG4uDcAu/1dlB/rZmWDjRoYqo2jngWIAlf9JUCi', 'user')
ON DUPLICATE KEY UPDATE email = email;

-- Inserindo posts
INSERT INTO Post (id, title, content, published, authorId) VALUES
(1, 'Primeiro Post', 'Conteúdo do primeiro post', true, 1),
(2, 'Segundo Post', 'Conteúdo do segundo post', false, 1),
(3, 'Post do João', 'Post criado pelo João', true, 2),
(4, 'Post da Maria', 'Post criado pela Maria', true, 3)
ON DUPLICATE KEY UPDATE title = title;