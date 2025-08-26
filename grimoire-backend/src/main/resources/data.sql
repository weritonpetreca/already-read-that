-- Documentation: Spring executes this script on startup.
-- We use it to pre-register data in our system, facilitating tests and demonstrations.
INSERT INTO book (title, pages, book_genre)
VALUES
('Vesemir''s Guide to Alchemy', 72, 'ALCHEMY'),
('Complete Bestiary', 350, 'BESTIARY'),
('The Art of the Sword', 124, 'SWORD_PLAY'),
('Potions for Beginners', 90, 'ALCHEMY'),
('Oils and Elixirs', 150, 'ALCHEMY'),
('Advanced Mutagens', 210, 'ALCHEMY'),
('The Theory of Transmutation', 180, 'ALCHEMY'),
-- More Bestiary books
('Swamp Creatures', 110, 'BESTIARY'),
('A Field Guide to Draconids', 250, 'BESTIARY'),
('Specters and Wraiths', 95, 'BESTIARY'),
('Relicts and Their Weaknesses', 140, 'BESTIARY'),
-- More Swordplay books
('Wolf School: Fundamentals', 88, 'SWORD_PLAY'),
('Parries and Ripostes', 130, 'SWORD_PLAY'),
('The Legacy of the Cat School', 115, 'SWORD_PLAY'),
('Defense Against Multiple Opponents', 160, 'SWORD_PLAY');

INSERT INTO witcher (name, password, xppoints)
VALUES
('Geralt', 'triss_merigold_is_cool', 15),
('Ciri', 'zireael_sword_master', 22),
('Yennefer', 'lilac_and_gooseberries', 8),
('Vesemir', 'school_of_the_wolf', 150),
('Eskel', 'scarred_and_strong', 85),
('Lambert', 'lambert_lambert_what_a_prick', 70),
('Triss', 'fourteenth_of_the_hill', 95),
('Jaskier', 'toss_a_coin', 5),
('Zoltan', 'mahakam_steel', 40),
('Regis', 'higher_vampire_wisdom', 200),
('Philippa', 'lodge_of_sorceresses', 180),
('Keira', 'potions_and_curses', 65);