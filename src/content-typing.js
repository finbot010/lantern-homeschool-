/* Lantern Homeschool — Typing course (touch typing, home row first).
   Each lesson adds a few keys. Lines only use keys taught so far. */
window.LH_TYPING = {
  // Grade-band goals for the 1-minute speed check: [words per minute, accuracy %]
  goals: [[8, 85], [15, 90], [25, 92], [35, 94]],
  posture: ['Sit up tall with both feet flat on the floor.', 'Rest your fingers lightly on the home row: A S D F for the left hand, J K L ; for the right.', 'Feel the little bumps on F and J. They help you find home without looking.', 'Eyes on the screen, not on your hands.', 'Thumbs rest on the space bar.', 'Accuracy first. Speed comes with practice.'],
  lessons: [
    { id: 't1', t: 'Home row: F and J', keys: 'fj ', tip: 'Index fingers sit on F and J. Feel the bumps!', lines: ['f j f j ff jj ff jj', 'fj fj jf jf fff jjj', 'f jj ff j fj jf fj'] },
    { id: 't2', t: 'Home row: D and K', keys: 'dkfj ', tip: 'Middle fingers rest on D and K.', lines: ['d k d k dd kk dk kd', 'fd jk df kj dfd kjk', 'dk fj kd jf ddd kkk'] },
    { id: 't3', t: 'Home row: S and L', keys: 'sldkfj ', tip: 'Ring fingers rest on S and L.', lines: ['s l s l ss ll sl ls', 'sd lk fs jl sds lkl', 'sdf jkl fds lkj sll'] },
    { id: 't4', t: 'Home row: A and ;', keys: 'asdfjkl; ', tip: 'Pinky fingers rest on A and the semicolon (;).', lines: ['a ; a ; aa ;; a; ;a', 'asdf jkl; asdf jkl;', 'fdsa ;lkj fdsa ;lkj'] },
    { id: 't5', t: 'Home row words', keys: 'asdfjkl; ', tip: 'Now you can type real words with only the home row!', lines: ['dad sad lad add all', 'ask fall flask alas', 'a lad asks dad; all fall'] },
    { id: 't6', t: 'New keys: E and I', keys: 'asdfjkl;ei ', tip: 'Reach up with your middle finger for E and I. Go back home after each reach.', lines: ['e i e i ded kik eid', 'see did lid side file', 'a kid likes a fake sled'] },
    { id: 't7', t: 'New keys: R and U', keys: 'asdfjkl;eiru ', tip: 'Index fingers reach up for R and U.', lines: ['r u r u frf juj ruf', 'red fur rule sure rude', 'a kid fears a real fire'] },
    { id: 't8', t: 'New keys: T and Y', keys: 'asdfjkl;eiruty ', tip: 'Index fingers reach a little farther for T and Y.', lines: ['t y t y ftf jyj ty yt', 'try tray yet stay tusk', 'kitty tries tasty treats'] },
    { id: 't9', t: 'New keys: G and H', keys: 'asdfjkl;eirutygh ', tip: 'G and H are in the middle. Slide your index finger over, then go home.', lines: ['g h g h fgf jhj gh hg', 'high hug gift sigh shy', 'the girl sighed at the high hill'] },
    { id: 't10', t: 'New keys: O and W', keys: 'asdfjkl;eirutyghow ', tip: 'O is the right ring finger. W is the left ring finger.', lines: ['o w o w lol sws ow wo', 'row slow world wood owl', 'two owls flew to the woods'] },
    { id: 't11', t: 'Capitals and periods', keys: 'asdfjkl;eirutyghow. ', shift: true, tip: 'Hold Shift with the pinky of the OTHER hand. The period is the right ring finger, one row down.', lines: ['Sara likes the stars.', 'Dad is here. He is tall.', 'Tia drew a red kite.'] },
    { id: 't12', t: 'New keys: C and N', keys: 'asdfjkl;eirutyghow.cn ', shift: true, tip: 'C is the left middle finger, one row down. N is the right index finger, one row down.', lines: ['c n c n dcd jnj can', 'nice can run cent coin', 'Cats can rest in the sun.'] },
    { id: 't13', t: 'New keys: V and M', keys: 'asdfjkl;eirutyghow.cnvm ', shift: true, tip: 'V is the left index finger. M is the right index finger. Both are one row down.', lines: ['v m v m fvf jmj vm mv', 'move very mom vine mint', 'Mom has a van and a cat.'] },
    { id: 't14', t: 'New keys: B and X', keys: 'asdfjkl;eirutyghow.cnvmbx ', shift: true, tip: 'B is a long reach for the left index finger. X is the left ring finger.', lines: ['b x b x fbf sxs bx xb', 'box bus fox bike next', 'Ben got six books in a box.'] },
    { id: 't15', t: 'New keys: P, Q and Z', keys: 'asdfjkl;eirutyghow.cnvmbxpqz ', shift: true, tip: 'P is the right pinky. Q and Z are the left pinky.', lines: ['p q z ;p; aqa aza', 'pizza quiz zip quick prize', 'The quiz was quick and fun.'] },
    { id: 't16', t: 'Commas and question marks', keys: 'asdfjkl;eirutyghow.cnvmbxpqz,? ', shift: true, tip: 'The comma is the right middle finger, one row down. Hold Shift and press / for a question mark.', lines: ['yes, no, maybe, okay', 'Can you see it? Yes, I can.', 'Where is the beach? It is near.'] },
    { id: 't17', t: 'Number row', keys: 'asdfjkl;eirutyghow.cnvmbxpqz,?1234567890 ', shift: true, tip: 'Reach up two rows. Each finger takes the numbers above its home key.', lines: ['1 2 3 4 5 6 7 8 9 0', 'I have 3 cats and 2 dogs.', 'There are 12 months and 365 days.'] },
    { id: 't18', t: 'Sentence practice', keys: '*', shift: true, tip: 'Keep a steady rhythm. Smooth is fast!', lines: ['The quick brown fox jumps over the lazy dog.', 'Puerto Plata has a cable car up a green mountain.', 'Practice a little every day and you will improve.'] },
    { id: 't19', t: 'Paragraph practice', keys: '*', shift: true, tip: 'Look at the words, not your fingers. If you make a mistake, keep going.', lines: ['Hummingbirds can fly forward, backward and even upside down.', 'Their wings beat so fast that they make a humming sound.', 'The smallest one in the world weighs less than a coin.'] },
    { id: 't20', t: 'Typing like a pro', keys: '*', shift: true, tip: 'Try for your goal speed while keeping your accuracy high.', lines: ['Good typists keep their eyes on the screen and trust their fingers.', 'Every key has a home finger, and every finger returns home.', 'With steady practice, typing becomes as easy as talking.'] }
  ],
  // 1-minute speed checks by grade band
  tests: [
    ['The sun is hot. The sea is blue. I see a big red boat. A crab is on the sand. We dig a hole and find a shell. Mom and I swim in the sea. It is a fun day at the beach.'],
    ['Frogs start life as tiny eggs in the water. The eggs hatch into tadpoles that swim with long tails. Little by little, the tadpoles grow legs and lose their tails. Soon they hop onto land as young frogs, ready to catch insects with their sticky tongues.'],
    ['The island of Hispaniola is shared by two countries, the Dominican Republic and Haiti. Its highest mountain, Pico Duarte, rises more than three thousand meters above the sea. Rivers that begin in the mountains water farms of rice, cacao and plantains, and the coast is lined with beaches, reefs and busy port towns.'],
    ['Touch typing is a skill that pays off for the rest of your life. Students who type quickly can spend more energy on ideas and less on finding keys. In college and at work, much of your writing, research and communication will happen at a keyboard, so building accuracy and rhythm now is a smart investment in your future.']
  ]
};
