-- Insert sample moves for several Pokémon

INSERT INTO pokemon_moves (pokemon_id, name, type, category, power, accuracy, pp, description) VALUES
(1, 'Tackle', 'Normal', 'Physical', 40, 100, 35, 'A physical attack in which the user charges and slams into the target.'),
(1, 'Growl', 'Normal', 'Status', NULL, 100, 40, 'Lowers the target''s Attack stat.'),
(1, 'Vine Whip', 'Grass', 'Physical', 45, 100, 25, 'Strikes the target with slender, whiplike vines.'),

(4, 'Scratch', 'Normal', 'Physical', 40, 100, 35, 'Scratches the target with sharp claws.'),
(4, 'Ember', 'Fire', 'Special', 40, 100, 25, 'A weak fire attack that may inflict a burn.'),
(4, 'Flamethrower', 'Fire', 'Special', 90, 100, 15, 'A powerful fire attack that may burn the target.'),

(7, 'Bubble', 'Water', 'Special', 40, 100, 30, 'A spray of bubbles is launched at the target; may lower Speed.'),
(7, 'Water Gun', 'Water', 'Special', 40, 100, 25, 'Shoots water to attack the target.'),
(7, 'Withdraw', 'Water', 'Status', NULL, NULL, 40, 'Withdraws into its shell to raise its Defense.'),

(25, 'Thunder Shock', 'Electric', 'Special', 40, 100, 30, 'A jolt of electricity crashes down on the target; may paralyze.'),
(25, 'Quick Attack', 'Normal', 'Physical', 40, 100, 30, 'An almost invisible, fast attack that always goes first.'),
(25, 'Thunderbolt', 'Electric', 'Special', 90, 100, 15, 'A strong electric blast that may paralyze the target.'),

(133, 'Tackle', 'Normal', 'Physical', 40, 100, 35, 'A physical attack in which the user charges and slams into the target.'),
(133, 'Bite', 'Dark', 'Physical', 60, 100, 25, 'Bites the target. May make the target flinch.'),
(133, 'Swift', 'Normal', 'Special', 60, NULL, 20, 'Star-shaped rays that never miss the target.'),

(150, 'Psychic', 'Psychic', 'Special', 90, 100, 10, 'A strong telekinetic attack that may lower Sp. Def.'),
(150, 'Recover', 'Normal', 'Status', NULL, NULL, 10, 'Restores the user''s HP by up to half of its max HP.'),

(151, 'Transform', 'Normal', 'Status', NULL, NULL, 10, 'The user transforms into the target, copying its appearance and moves.');

-- End of sample move inserts
