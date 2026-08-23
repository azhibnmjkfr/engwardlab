// ============================================================
// ENGWARD LAB — QUIZ DATA (FULL VERSION)
// ============================================================

const quizzesData = {
    // ============================================================
    // GRADE 4
    // ============================================================
    grade4: {
        label: 'Grade 4',
        chapters: [
            {
                id: 'g4c1',
                title: 'Self-Introduction and Greetings',
                subtitle: 'Practice greetings and introductions',
                questions: [
                    { q: 'What do you say in the morning?', options: ['Good afternoon', 'Good morning', 'Good evening', 'Good night'], correct: 1, explanation: '"Good morning" is used from sunrise until 12 PM.' },
                    { q: 'How do you introduce yourself?', options: ['My name is', 'How are you', 'Goodbye', 'Thank you'], correct: 0, explanation: '"My name is" is used to tell someone your name.' },
                    { q: 'What is the response to "How are you?"', options: ['Goodbye', 'I am fine', 'My name is', 'Nice to meet you'], correct: 1, explanation: '"I am fine" is a common response to "How are you?"' },
                    { q: 'What do you say when you meet someone for the first time?', options: ['Goodbye', 'See you later', 'Nice to meet you', 'Thank you'], correct: 2, explanation: '"Nice to meet you" is said when meeting someone for the first time.' },
                    { q: 'What do you say at night?', options: ['Good morning', 'Good afternoon', 'Good evening', 'Good night'], correct: 3, explanation: '"Good night" is used when going to sleep or at night.' },
                    { q: 'What is a greeting?', options: ['A way to say goodbye', 'A way to say hello', 'A way to ask for help', 'A way to say thank you'], correct: 1, explanation: 'A greeting is a way to say hello to someone.' },
                    { q: 'What is the response to "Nice to meet you"?', options: ['Goodbye', 'Nice to meet you too', 'How are you', 'Thank you'], correct: 1, explanation: 'The proper response is "Nice to meet you too."' },
                    { q: 'How do you ask someone how they are?', options: ['What is your name', 'How are you', 'Where are you from', 'How old are you'], correct: 1, explanation: '"How are you?" is used to ask about someone\'s condition.' },
                    { q: 'What do you say at 2 PM?', options: ['Good morning', 'Good afternoon', 'Good evening', 'Good night'], correct: 1, explanation: '"Good afternoon" is used from 12 PM until 6 PM.' },
                    { q: 'What do you say when you leave?', options: ['Hello', 'How are you', 'Goodbye', 'Nice to meet you'], correct: 2, explanation: '"Goodbye" is said when you are leaving someone.' },
                    { q: 'What is a proper introduction?', options: ['Hello, my name is Rina.', 'Goodbye, see you later.', 'How are you?', 'Thank you.'], correct: 0, explanation: '"Hello, my name is Rina" is a proper self-introduction.' },
                    { q: 'What do you say at 8 AM?', options: ['Good afternoon', 'Good morning', 'Good evening', 'Good night'], correct: 1, explanation: '8 AM is in the morning, so "Good morning" is appropriate.' },
                    { q: 'What is the response to "Good morning"?', options: ['Good morning', 'Good afternoon', 'Good evening', 'Good night'], correct: 0, explanation: 'The response to "Good morning" is also "Good morning."' },
                    { q: 'How do you ask someone\'s name?', options: ['How are you', 'What is your name', 'Where are you from', 'How old are you'], correct: 1, explanation: '"What is your name?" is used to ask someone\'s name.' },
                    { q: 'What is a polite greeting?', options: ['Hello', 'Hey', 'Hi', 'Yo'], correct: 0, explanation: '"Hello" is a polite and formal greeting.' }
                ]
            },
            {
                id: 'g4c2',
                title: 'Objects Around Me (School Bag)',
                subtitle: 'Identify objects in your school bag',
                questions: [
                    { q: 'What do you use to write?', options: ['Book', 'Pencil', 'Ruler', 'Eraser'], correct: 1, explanation: 'A pencil is used for writing.' },
                    { q: 'What do you use to erase mistakes?', options: ['Pencil', 'Ruler', 'Eraser', 'Sharpener'], correct: 2, explanation: 'An eraser is used to remove pencil marks.' },
                    { q: 'What do you use to measure things?', options: ['Book', 'Pencil', 'Ruler', 'Eraser'], correct: 2, explanation: 'A ruler is used to measure or draw straight lines.' },
                    { q: 'What is a book?', options: ['A tool for writing', 'A set of pages with information', 'A tool for cutting', 'A tool for measuring'], correct: 1, explanation: 'A book is a set of pages with information.' },
                    { q: 'What do you use to sharpen a pencil?', options: ['Eraser', 'Ruler', 'Sharpener', 'Book'], correct: 2, explanation: 'A sharpener is used to make pencils sharp.' },
                    { q: 'What is a pen?', options: ['A tool for writing with ink', 'A tool for drawing', 'A tool for measuring', 'A tool for cutting'], correct: 0, explanation: 'A pen is a tool for writing with ink.' },
                    { q: 'What do you put your pencils in?', options: ['Book', 'Pencil case', 'Ruler', 'Eraser'], correct: 1, explanation: 'A pencil case holds pencils and other writing tools.' },
                    { q: 'What is a notebook?', options: ['A book with blank pages', 'A book with pictures', 'A book with stories', 'A book with maps'], correct: 0, explanation: 'A notebook is a book with blank pages for writing.' },
                    { q: 'What is "there is" used for?', options: ['One object', 'More than one object', 'A person', 'A place'], correct: 0, explanation: '"There is" is used for one object.' },
                    { q: 'What is "there are" used for?', options: ['One object', 'More than one object', 'A person', 'A place'], correct: 1, explanation: '"There are" is used for more than one object.' },
                    { q: 'Which sentence is correct?', options: ['There is two books.', 'There are two books.', 'There is book.', 'There are book.'], correct: 1, explanation: '"There are" is used with plural nouns like "books."' },
                    { q: 'What is in a school bag?', options: ['Food', 'Books and pencils', 'Clothes', 'Toys'], correct: 1, explanation: 'A school bag usually contains books and pencils.' },
                    { q: 'What do you use to cut paper?', options: ['Book', 'Pencil', 'Scissors', 'Ruler'], correct: 2, explanation: 'Scissors are used to cut paper.' },
                    { q: 'What is a crayon?', options: ['A colored stick for drawing', 'A tool for writing', 'A tool for measuring', 'A tool for cutting'], correct: 0, explanation: 'A crayon is a colored stick for drawing.' },
                    { q: 'What do you use to carry books?', options: ['Pencil case', 'School bag', 'Ruler', 'Eraser'], correct: 1, explanation: 'A school bag is used to carry books.' }
                ]
            },
            {
                id: 'g4c3',
                title: 'Family Members',
                subtitle: 'Identify family members',
                questions: [
                    { q: 'Who is your female parent?', options: ['Father', 'Mother', 'Sister', 'Brother'], correct: 1, explanation: 'Your mother is your female parent.' },
                    { q: 'Who is your male parent?', options: ['Father', 'Mother', 'Sister', 'Brother'], correct: 0, explanation: 'Your father is your male parent.' },
                    { q: 'Who is your mother\'s mother?', options: ['Grandmother', 'Grandfather', 'Aunt', 'Uncle'], correct: 0, explanation: 'Your mother\'s mother is your grandmother.' },
                    { q: 'Who is your father\'s brother?', options: ['Aunt', 'Uncle', 'Cousin', 'Grandfather'], correct: 1, explanation: 'Your father\'s brother is your uncle.' },
                    { q: 'Who is a female sibling?', options: ['Brother', 'Sister', 'Mother', 'Father'], correct: 1, explanation: 'A female sibling is a sister.' },
                    { q: 'Who is a male sibling?', options: ['Brother', 'Sister', 'Mother', 'Father'], correct: 0, explanation: 'A male sibling is a brother.' },
                    { q: 'Who is your uncle\'s child?', options: ['Brother', 'Sister', 'Cousin', 'Aunt'], correct: 2, explanation: 'Your uncle\'s child is your cousin.' },
                    { q: 'Who is your mother\'s sister?', options: ['Aunt', 'Uncle', 'Cousin', 'Grandmother'], correct: 0, explanation: 'Your mother\'s sister is your aunt.' },
                    { q: 'What is a family?', options: ['A group of friends', 'A group of relatives', 'A group of teachers', 'A group of students'], correct: 1, explanation: 'A family is a group of relatives.' },
                    { q: 'Who is your father\'s father?', options: ['Grandfather', 'Grandmother', 'Aunt', 'Uncle'], correct: 0, explanation: 'Your father\'s father is your grandfather.' },
                    { q: 'Which is NOT a family member?', options: ['Mother', 'Teacher', 'Brother', 'Sister'], correct: 1, explanation: 'A teacher is not a family member.' },
                    { q: 'Who is your grandmother?', options: ['Your mother\'s mother', 'Your father\'s sister', 'Your mother\'s brother', 'Your sister'], correct: 0, explanation: 'Your grandmother is your mother\'s or father\'s mother.' },
                    { q: 'What is a nuclear family?', options: ['Mother, father, and children', 'Grandparents and grandchildren', 'Aunts and uncles', 'Cousins'], correct: 0, explanation: 'A nuclear family is mother, father, and children.' },
                    { q: 'Who is your brother?', options: ['A male sibling', 'A female sibling', 'Your father', 'Your mother'], correct: 0, explanation: 'A brother is a male sibling.' },
                    { q: 'Which is a family member?', options: ['Teacher', 'Doctor', 'Mother', 'Friend'], correct: 2, explanation: 'Mother is a family member.' }
                ]
            },
            {
                id: 'g4c4',
                title: 'Feelings and Physical Conditions',
                subtitle: 'Identify feelings and physical conditions',
                questions: [
                    { q: 'How do you feel when you are happy?', options: ['Sad', 'Angry', 'Joyful', 'Tired'], correct: 2, explanation: 'Happy means feeling joyful.' },
                    { q: 'What do you feel when you need food?', options: ['Thirsty', 'Hungry', 'Tired', 'Happy'], correct: 1, explanation: 'Hungry means you need food.' },
                    { q: 'What do you feel when you need water?', options: ['Hungry', 'Thirsty', 'Tired', 'Happy'], correct: 1, explanation: 'Thirsty means you need water.' },
                    { q: 'How do you feel when you are tired?', options: ['Energetic', 'Sleepy', 'Hungry', 'Thirsty'], correct: 1, explanation: 'Tired means you feel sleepy or exhausted.' },
                    { q: 'What is a feeling?', options: ['An emotion', 'A place', 'A person', 'A thing'], correct: 0, explanation: 'A feeling is an emotion.' },
                    { q: 'What do you feel when you are sick?', options: ['Well', 'Healthy', 'Unwell', 'Strong'], correct: 2, explanation: 'Sick means feeling unwell.' },
                    { q: 'How do you feel when you are excited?', options: ['Sad', 'Bored', 'Happy and eager', 'Tired'], correct: 2, explanation: 'Excited means feeling very happy and eager.' },
                    { q: 'What is a physical condition?', options: ['How you feel emotionally', 'How your body is', 'How you think', 'How you speak'], correct: 1, explanation: 'A physical condition describes your body\'s state.' },
                    { q: 'What do you feel when you are scared?', options: ['Happy', 'Afraid', 'Hungry', 'Thirsty'], correct: 1, explanation: 'Scared means feeling afraid.' },
                    { q: 'How do you feel when you are bored?', options: ['Interested', 'Uninterested', 'Happy', 'Excited'], correct: 1, explanation: 'Bored means feeling uninterested.' },
                    { q: 'Which is NOT a feeling?', options: ['Happy', 'Sad', 'Hungry', 'Book'], correct: 3, explanation: 'Book is not a feeling.' },
                    { q: 'What does "healthy" mean?', options: ['Sick', 'In good health', 'Tired', 'Hungry'], correct: 1, explanation: 'Healthy means in good health.' },
                    { q: 'What do you feel when you are angry?', options: ['Happy', 'Upset', 'Tired', 'Hungry'], correct: 1, explanation: 'Angry means feeling upset or mad.' },
                    { q: 'What is the opposite of "tired"?', options: ['Energetic', 'Sleepy', 'Hungry', 'Thirsty'], correct: 0, explanation: 'The opposite of tired is energetic.' },
                    { q: 'What do you feel when you are hot?', options: ['Cold', 'Warm', 'Hungry', 'Thirsty'], correct: 1, explanation: 'Hot means feeling warm.' }
                ]
            },
            {
                id: 'g4c5',
                title: 'Food and Drink Preferences',
                subtitle: 'Identify foods, drinks, and preferences',
                questions: [
                    { q: 'What is rice?', options: ['A fruit', 'A vegetable', 'A staple food', 'A drink'], correct: 2, explanation: 'Rice is a staple food.' },
                    { q: 'What is bread?', options: ['A baked food', 'A fruit', 'A vegetable', 'A drink'], correct: 0, explanation: 'Bread is a baked food made from flour.' },
                    { q: 'What is an apple?', options: ['A vegetable', 'A fruit', 'A drink', 'A meat'], correct: 1, explanation: 'An apple is a fruit.' },
                    { q: 'What is water?', options: ['A drink', 'A food', 'A fruit', 'A vegetable'], correct: 0, explanation: 'Water is a drink.' },
                    { q: 'What do you use to express liking something?', options: ['Like', 'Run', 'Walk', 'Sleep'], correct: 0, explanation: '"Like" is used to express enjoyment of something.' },
                    { q: 'What do you use to express disliking something?', options: ['Like', 'Don\'t like', 'Love', 'Prefer'], correct: 1, explanation: '"Don\'t like" is used to express that you do not enjoy something.' },
                    { q: 'What is milk?', options: ['A fruit', 'A drink', 'A vegetable', 'A meat'], correct: 1, explanation: 'Milk is a drink.' },
                    { q: 'What is juice?', options: ['A liquid made from fruits', 'A solid food', 'A vegetable', 'A meat'], correct: 0, explanation: 'Juice is a liquid made from fruits.' },
                    { q: 'What is chicken?', options: ['A fruit', 'A vegetable', 'A type of meat', 'A drink'], correct: 2, explanation: 'Chicken is a type of meat.' },
                    { q: 'What is a banana?', options: ['A vegetable', 'A fruit', 'A drink', 'A meat'], correct: 1, explanation: 'A banana is a fruit.' },
                    { q: 'What is a carrot?', options: ['A fruit', 'A vegetable', 'A drink', 'A meat'], correct: 1, explanation: 'A carrot is a vegetable.' },
                    { q: 'What does "like" mean?', options: ['To dislike', 'To enjoy', 'To hate', 'To ignore'], correct: 1, explanation: '"Like" means to enjoy something.' },
                    { q: 'What does "don\'t like" mean?', options: ['To enjoy', 'To not enjoy', 'To love', 'To prefer'], correct: 1, explanation: '"Don\'t like" means to not enjoy something.' },
                    { q: 'What is fish?', options: ['A fruit', 'A vegetable', 'An animal that lives in water', 'A drink'], correct: 2, explanation: 'Fish is an animal that lives in water.' },
                    { q: 'What is tea?', options: ['A fruit', 'A vegetable', 'A hot drink', 'A meat'], correct: 2, explanation: 'Tea is a hot drink made from leaves.' }
                ]
            },
            {
                id: 'g4c6',
                title: 'Daily Activities',
                subtitle: 'Identify daily activities',
                questions: [
                    { q: 'What do you do in the morning?', options: ['Wake up', 'Sleep', 'Go to bed', 'Have dinner'], correct: 0, explanation: 'In the morning, you wake up.' },
                    { q: 'What do you do when you are tired at night?', options: ['Wake up', 'Sleep', 'Eat breakfast', 'Go to school'], correct: 1, explanation: 'At night, you sleep when you are tired.' },
                    { q: 'What do you do to clean your teeth?', options: ['Brush teeth', 'Comb hair', 'Wash face', 'Take a shower'], correct: 0, explanation: 'You brush your teeth to clean them.' },
                    { q: 'What do you do before going to school?', options: ['Sleep', 'Eat breakfast', 'Have dinner', 'Watch TV'], correct: 1, explanation: 'You eat breakfast before going to school.' },
                    { q: 'What do you do at school?', options: ['Play', 'Study', 'Sleep', 'Cook'], correct: 1, explanation: 'You study at school.' },
                    { q: 'What do you do after school?', options: ['Sleep', 'Go home', 'Wake up', 'Eat breakfast'], correct: 1, explanation: 'You go home after school.' },
                    { q: 'What do you do in the evening?', options: ['Wake up', 'Have dinner', 'Go to school', 'Eat breakfast'], correct: 1, explanation: 'In the evening, you have dinner.' },
                    { q: 'What is a daily routine?', options: ['Things you do once a year', 'Things you do every day', 'Things you do on weekends', 'Things you do on holidays'], correct: 1, explanation: 'A daily routine is things you do every day.' },
                    { q: 'What do you do at 6 AM?', options: ['Sleep', 'Wake up', 'Have dinner', 'Watch TV'], correct: 1, explanation: '6 AM is a common time to wake up.' },
                    { q: 'What do you do at 12 PM?', options: ['Wake up', 'Have lunch', 'Go to bed', 'Eat breakfast'], correct: 1, explanation: '12 PM is a common time for lunch.' },
                    { q: 'What is "go to school"?', options: ['Stay home', 'Travel to school', 'Eat breakfast', 'Sleep'], correct: 1, explanation: '"Go to school" means traveling to school.' },
                    { q: 'What do you do with homework?', options: ['Eat it', 'Do it', 'Sleep on it', 'Throw it'], correct: 1, explanation: 'You do your homework.' },
                    { q: 'What do you do before sleeping?', options: ['Wake up', 'Take a shower', 'Eat breakfast', 'Go to school'], correct: 1, explanation: 'Many people take a shower before sleeping.' },
                    { q: 'What is a daily activity?', options: ['Something you do once', 'Something you do every day', 'Something you do on weekends', 'Something you do on holidays'], correct: 1, explanation: 'A daily activity is something you do every day.' },
                    { q: 'What do you do in the morning?', options: ['Eat breakfast', 'Have dinner', 'Go to bed', 'Watch TV late'], correct: 0, explanation: 'In the morning, you eat breakfast.' }
                ]
            }
        ]
    },
    // ============================================================
    // GRADE 5
    // ============================================================
    grade5: {
        label: 'Grade 5',
        chapters: [
            {
                id: 'g5c1',
                title: 'Introducing Others',
                subtitle: 'Practice introducing other people',
                questions: [
                    { q: 'How do you introduce someone near you?', options: ['That is', 'This is', 'These are', 'Those are'], correct: 1, explanation: '"This is" is used for someone near you.' },
                    { q: 'How do you introduce someone far from you?', options: ['This is', 'That is', 'These are', 'Those are'], correct: 1, explanation: '"That is" is used for someone far from you.' },
                    { q: 'What is a friend?', options: ['Someone you dislike', 'Someone you like and spend time with', 'A family member', 'A teacher'], correct: 1, explanation: 'A friend is someone you like and spend time with.' },
                    { q: 'How do you introduce your mother?', options: ['That is my mother', 'This is my mother', 'She is mother', 'Mother is'], correct: 1, explanation: '"This is my mother" is the correct way to introduce her.' },
                    { q: 'What is a classmate?', options: ['Someone in the same class', 'Someone in the same family', 'Someone in the same house', 'Someone in the same city'], correct: 0, explanation: 'A classmate is someone in the same class as you.' },
                    { q: 'What is a neighbor?', options: ['Someone who lives near you', 'Someone in your family', 'Someone in your class', 'Someone in your school'], correct: 0, explanation: 'A neighbor is someone who lives near you.' },
                    { q: 'What do you say when introduced to someone?', options: ['Goodbye', 'Nice to meet you', 'Thank you', 'How are you'], correct: 1, explanation: '"Nice to meet you" is said when meeting someone for the first time.' },
                    { q: 'How do you introduce your friend?', options: ['This is my friend', 'That is my friend', 'He is friend', 'Friend is'], correct: 0, explanation: '"This is my friend" is the correct way to introduce a friend.' },
                    { q: 'What is an introduction?', options: ['A way to say goodbye', 'A way to present someone to others', 'A way to ask for help', 'A way to say thank you'], correct: 1, explanation: 'An introduction is a way to present someone to others.' },
                    { q: 'How do you introduce two people?', options: ['This is', 'These are', 'That is', 'Those are'], correct: 1, explanation: '"These are" is used to introduce more than one person.' },
                    { q: 'What do you say when introducing a family member?', options: ['This is my father', 'That is my father', 'He father', 'Father'], correct: 0, explanation: '"This is my father" is the correct way to introduce your father.' },
                    { q: 'What is a polite way to introduce someone?', options: ['Please meet', 'Hey look', 'This is', 'That is'], correct: 0, explanation: '"Please meet" is a polite way to introduce someone.' },
                    { q: 'How do you introduce your teacher?', options: ['This is my teacher', 'That is my teacher', 'She teacher', 'Teacher is'], correct: 0, explanation: '"This is my teacher" is the correct way to introduce a teacher.' },
                    { q: 'What do you say when you introduce someone?', options: ['Goodbye', 'This is', 'Thank you', 'Sorry'], correct: 1, explanation: '"This is" is used to introduce someone.' },
                    { q: 'What is "Nice to meet you" used for?', options: ['To say goodbye', 'To greet someone for the first time', 'To say thank you', 'To ask for help'], correct: 1, explanation: '"Nice to meet you" is used when greeting someone for the first time.' }
                ]
            },
            {
                id: 'g5c2',
                title: 'Expressing Preferences',
                subtitle: 'Practice expressing likes and dislikes',
                questions: [
                    { q: 'How do you say you like something?', options: ['I dislike', 'I like', 'I hate', 'I don\'t like'], correct: 1, explanation: '"I like" is used to express that you enjoy something.' },
                    { q: 'How do you say you don\'t like something?', options: ['I like', 'I love', 'I don\'t like', 'I prefer'], correct: 2, explanation: '"I don\'t like" is used to express that you do not enjoy something.' },
                    { q: 'What does "prefer" mean?', options: ['To dislike', 'To like one thing more than another', 'To hate', 'To ignore'], correct: 1, explanation: '"Prefer" means to like one thing more than another.' },
                    { q: 'How do you ask about preferences?', options: ['What do you like?', 'What is your name?', 'Where are you from?', 'How old are you?'], correct: 0, explanation: '"What do you like?" is used to ask about preferences.' },
                    { q: 'What does "love" mean?', options: ['To dislike', 'To enjoy something very much', 'To hate', 'To ignore'], correct: 1, explanation: '"Love" means to enjoy something very much.' },
                    { q: 'How do you say "I like tea more than coffee"?', options: ['I like tea', 'I prefer tea to coffee', 'I don\'t like tea', 'I love coffee'], correct: 1, explanation: '"I prefer tea to coffee" expresses liking tea more than coffee.' },
                    { q: 'What do you say when you don\'t like something?', options: ['I like it', 'I don\'t like it', 'I love it', 'I prefer it'], correct: 1, explanation: '"I don\'t like it" is used to express disliking something.' },
                    { q: 'What does "dislike" mean?', options: ['To like', 'To not like', 'To love', 'To prefer'], correct: 1, explanation: '"Dislike" means to not like something.' },
                    { q: 'How do you ask about preferences?', options: ['Do you like?', 'What is your name?', 'Where are you from?', 'How are you?'], correct: 0, explanation: '"Do you like?" is used to ask about preferences.' },
                    { q: 'What do you say when you really like something?', options: ['I like it', 'I love it', 'I don\'t like it', 'I hate it'], correct: 1, explanation: '"I love it" is used when you really like something.' },
                    { q: 'What is a preference?', options: ['Something you dislike', 'Something you like more than something else', 'Something you hate', 'Something you ignore'], correct: 1, explanation: 'A preference is something you like more than something else.' },
                    { q: 'How do you say "I like eating rice"?', options: ['I like eating rice', 'I prefer eating rice', 'I don\'t like rice', 'I hate rice'], correct: 0, explanation: '"I like eating rice" expresses enjoyment of eating rice.' },
                    { q: 'What does "would rather" mean?', options: ['To dislike', 'To prefer', 'To hate', 'To ignore'], correct: 1, explanation: '"Would rather" is used to express preference.' },
                    { q: 'How do you express dislike politely?', options: ['I hate it', 'I don\'t really like it', 'I dislike it', 'I can\'t stand it'], correct: 1, explanation: '"I don\'t really like it" is a polite way to express dislike.' },
                    { q: 'What is the opposite of "like"?', options: ['Love', 'Dislike', 'Prefer', 'Enjoy'], correct: 1, explanation: 'The opposite of "like" is "dislike."' }
                ]
            },
            {
                id: 'g5c3',
                title: 'Describing Current Activities',
                subtitle: 'Practice describing what is happening now',
                questions: [
                    { q: 'What is the present continuous tense used for?', options: ['Actions in the past', 'Actions happening now', 'Actions in the future', 'Habits'], correct: 1, explanation: 'The present continuous is used for actions happening right now.' },
                    { q: 'What is the correct form of "read" in present continuous?', options: ['Read', 'Reads', 'Reading', 'Readed'], correct: 2, explanation: 'The present continuous form is "reading."' },
                    { q: 'What is the correct sentence for present continuous?', options: ['I read a book.', 'I am reading a book.', 'I readed a book.', 'I reads a book.'], correct: 1, explanation: '"I am reading a book" is the correct present continuous form.' },
                    { q: 'What is the present continuous form of "play"?', options: ['Play', 'Plays', 'Playing', 'Played'], correct: 2, explanation: 'The present continuous form is "playing."' },
                    { q: 'How do you ask "What are you doing?" in present continuous?', options: ['What do you do?', 'What are you doing?', 'What did you do?', 'What will you do?'], correct: 1, explanation: '"What are you doing?" is the present continuous question.' },
                    { q: 'What is the present continuous form of "eat"?', options: ['Eat', 'Eats', 'Eating', 'Ate'], correct: 2, explanation: 'The present continuous form is "eating."' },
                    { q: 'What is the present continuous form of "write"?', options: ['Write', 'Writes', 'Writing', 'Wrote'], correct: 2, explanation: 'The present continuous form is "writing."' },
                    { q: 'What is the present continuous form of "sleep"?', options: ['Sleep', 'Sleeps', 'Sleeping', 'Slept'], correct: 2, explanation: 'The present continuous form is "sleeping."' },
                    { q: 'What is the present continuous form of "drink"?', options: ['Drink', 'Drinks', 'Drinking', 'Drank'], correct: 2, explanation: 'The present continuous form is "drinking."' },
                    { q: 'How do you describe what is happening now?', options: ['I read.', 'I am reading.', 'I readed.', 'I will read.'], correct: 1, explanation: '"I am reading" describes an action happening now.' },
                    { q: 'What is the present continuous form of "study"?', options: ['Study', 'Studies', 'Studying', 'Studied'], correct: 2, explanation: 'The present continuous form is "studying."' },
                    { q: 'What is the present continuous form of "run"?', options: ['Run', 'Runs', 'Running', 'Ran'], correct: 2, explanation: 'The present continuous form is "running."' },
                    { q: 'How do you ask about what someone is doing?', options: ['What do you do?', 'What are you doing?', 'What did you do?', 'What will you do?'], correct: 1, explanation: '"What are you doing?" is the correct question.' },
                    { q: 'What is the present continuous form of "swim"?', options: ['Swim', 'Swims', 'Swimming', 'Swam'], correct: 2, explanation: 'The present continuous form is "swimming."' },
                    { q: 'What is the present continuous form of "listen"?', options: ['Listen', 'Listens', 'Listening', 'Listened'], correct: 2, explanation: 'The present continuous form is "listening."' }
                ]
            },
            {
                id: 'g5c4',
                title: 'Describing Places',
                subtitle: 'Practice describing places using adjectives',
                questions: [
                    { q: 'What does "big" describe?', options: ['Size', 'Color', 'Shape', 'Age'], correct: 0, explanation: '"Big" describes size.' },
                    { q: 'What is the opposite of "big"?', options: ['Large', 'Small', 'Huge', 'Tiny'], correct: 1, explanation: 'The opposite of "big" is "small."' },
                    { q: 'What does "clean" describe?', options: ['Size', 'Condition', 'Color', 'Age'], correct: 1, explanation: '"Clean" describes condition.' },
                    { q: 'What is the opposite of "clean"?', options: ['Dirty', 'Tidy', 'Neat', 'Organized'], correct: 0, explanation: 'The opposite of "clean" is "dirty."' },
                    { q: 'What does "beautiful" describe?', options: ['Size', 'Appearance', 'Age', 'Condition'], correct: 1, explanation: '"Beautiful" describes appearance.' },
                    { q: 'What is a quiet place?', options: ['A noisy place', 'A not noisy place', 'A crowded place', 'A busy place'], correct: 1, explanation: 'A quiet place is not noisy.' },
                    { q: 'What is a busy place?', options: ['A quiet place', 'A full of people place', 'A clean place', 'A beautiful place'], correct: 1, explanation: 'A busy place is full of people.' },
                    { q: 'What does "large" mean?', options: ['Small', 'Big', 'Beautiful', 'Clean'], correct: 1, explanation: '"Large" means big.' },
                    { q: 'What is a comfortable place?', options: ['Feeling good to be in', 'Feeling bad to be in', 'A noisy place', 'A dirty place'], correct: 0, explanation: 'A comfortable place feels good to be in.' },
                    { q: 'What is a modern place?', options: ['Old', 'New and up-to-date', 'Dirty', 'Noisy'], correct: 1, explanation: 'Modern means new and up-to-date.' },
                    { q: 'What is a messy place?', options: ['Neat and tidy', 'Not organized', 'Clean', 'Beautiful'], correct: 1, explanation: 'Messy means not organized.' },
                    { q: 'What is the opposite of "quiet"?', options: ['Clean', 'Noisy', 'Beautiful', 'Small'], correct: 1, explanation: 'The opposite of "quiet" is "noisy."' },
                    { q: 'What does "tiny" mean?', options: ['Very big', 'Very small', 'Beautiful', 'Clean'], correct: 1, explanation: '"Tiny" means very small.' },
                    { q: 'What is a clean place?', options: ['Dirty', 'Free from dirt', 'Messy', 'Noisy'], correct: 1, explanation: 'A clean place is free from dirt.' },
                    { q: 'What does "organized" mean?', options: ['Messy', 'Neat and tidy', 'Dirty', 'Noisy'], correct: 1, explanation: 'Organized means neat and tidy.' }
                ]
            },
            {
                id: 'g5c5',
                title: 'Asking and Stating Quantity and Price',
                subtitle: 'Practice asking and stating quantity and price',
                questions: [
                    { q: 'How do you ask about quantity for countable objects?', options: ['How much', 'How many', 'How far', 'How long'], correct: 1, explanation: '"How many" is used for countable objects.' },
                    { q: 'How do you ask about price?', options: ['How many', 'How much', 'How far', 'How long'], correct: 1, explanation: '"How much" is used to ask about price.' },
                    { q: 'What is a countable object?', options: ['Water', 'Books', 'Milk', 'Rice'], correct: 1, explanation: 'Books are countable objects.' },
                    { q: 'What is an uncountable object?', options: ['Books', 'Pens', 'Water', 'Apples'], correct: 2, explanation: 'Water is uncountable.' },
                    { q: 'How do you ask "How much is this book?"', options: ['How many is this book?', 'How much is this book?', 'How far is this book?', 'How long is this book?'], correct: 1, explanation: '"How much" is used to ask about price.' },
                    { q: 'What does "price" mean?', options: ['How many', 'The cost of something', 'How far', 'How long'], correct: 1, explanation: 'Price means the cost of something.' },
                    { q: 'How do you state the price of something?', options: ['It is Rp 10,000', 'There are Rp 10,000', 'It has Rp 10,000', 'They are Rp 10,000'], correct: 0, explanation: '"It is Rp 10,000" is used to state the price.' },
                    { q: 'What is "cost"?', options: ['The price of something', 'The size of something', 'The color of something', 'The shape of something'], correct: 0, explanation: 'Cost means the price of something.' },
                    { q: 'How do you ask about the price of a pen?', options: ['How many is this pen?', 'How much is this pen?', 'How far is this pen?', 'How long is this pen?'], correct: 1, explanation: '"How much is this pen?" is the correct question.' },
                    { q: 'What does "some" mean?', options: ['A certain amount', 'A lot', 'A few', 'Many'], correct: 0, explanation: '"Some" means a certain amount.' },
                    { q: 'What does "many" mean?', options: ['A small number', 'A large number', 'A certain amount', 'None'], correct: 1, explanation: '"Many" means a large number.' },
                    { q: 'What does "a few" mean?', options: ['A large number', 'A small number', 'A certain amount', 'None'], correct: 1, explanation: '"A few" means a small number.' },
                    { q: 'What does "a little" mean?', options: ['A large amount', 'A small amount', 'A certain amount', 'None'], correct: 1, explanation: '"A little" means a small amount.' },
                    { q: 'How do you ask "How many books do you have?"', options: ['How much books do you have?', 'How many books do you have?', 'How far books do you have?', 'How long books do you have?'], correct: 1, explanation: '"How many" is used with countable objects like books.' },
                    { q: 'What is the price of a Rp 5,000 item?', options: ['It is Rp 5,000', 'They are Rp 5,000', 'There is Rp 5,000', 'It has Rp 5,000'], correct: 0, explanation: '"It is Rp 5,000" is the correct way to state the price.' }
                ]
            },
            {
                id: 'g5c6',
                title: 'Talking About Daily Activities',
                subtitle: 'Practice talking about daily routines',
                questions: [
                    { q: 'What tense is used for daily routines?', options: ['Simple Past', 'Simple Present', 'Present Continuous', 'Simple Future'], correct: 1, explanation: 'The Simple Present is used for daily routines.' },
                    { q: 'What is the correct sentence for a daily routine?', options: ['I am waking up at 6 AM.', 'I wake up at 6 AM.', 'I woke up at 6 AM.', 'I will wake up at 6 AM.'], correct: 1, explanation: '"I wake up at 6 AM" is the Simple Present form.' },
                    { q: 'What do you do before going to school?', options: ['Wake up', 'Eat breakfast', 'Have dinner', 'Sleep'], correct: 1, explanation: 'You eat breakfast before going to school.' },
                    { q: 'What do you do after school?', options: ['Wake up', 'Go home', 'Eat breakfast', 'Sleep'], correct: 1, explanation: 'You go home after school.' },
                    { q: 'What do you do at night?', options: ['Wake up', 'Sleep', 'Eat breakfast', 'Go to school'], correct: 1, explanation: 'At night, you sleep.' },
                    { q: 'What is a routine?', options: ['Something you do once', 'Something you do regularly', 'Something you do on holidays', 'Something you do on weekends'], correct: 1, explanation: 'A routine is something you do regularly.' },
                    { q: 'What is the Simple Present form of "go" for he/she/it?', options: ['Go', 'Goes', 'Going', 'Went'], correct: 1, explanation: 'For he/she/it, add -s: "goes."' },
                    { q: 'What is the Simple Present form of "study" for he/she/it?', options: ['Study', 'Studies', 'Studying', 'Studied'], correct: 1, explanation: 'For he/she/it, change -y to -ies: "studies."' },
                    { q: 'What is the Simple Present form of "play" for he/she/it?', options: ['Play', 'Plays', 'Playing', 'Played'], correct: 1, explanation: 'For he/she/it, add -s: "plays."' },
                    { q: 'What do you do in the morning?', options: ['Wake up', 'Sleep', 'Have dinner', 'Go to bed'], correct: 0, explanation: 'In the morning, you wake up.' },
                    { q: 'What do you do in the afternoon?', options: ['Wake up', 'Sleep', 'Have lunch', 'Go to bed'], correct: 2, explanation: 'In the afternoon, you have lunch.' },
                    { q: 'What is the Simple Present form of "have" for he/she/it?', options: ['Have', 'Has', 'Having', 'Had'], correct: 1, explanation: 'For he/she/it, "have" becomes "has."' },
                    { q: 'What do you do at 7 AM?', options: ['Wake up', 'Sleep', 'Go to school', 'Have dinner'], correct: 2, explanation: '7 AM is a common time to go to school.' },
                    { q: 'What do you do on weekends?', options: ['Go to school', 'Study', 'Play', 'Have dinner'], correct: 2, explanation: 'On weekends, you may play.' },
                    { q: 'What is a daily routine?', options: ['Things you do every day', 'Things you do once a month', 'Things you do once a year', 'Things you do on holidays'], correct: 0, explanation: 'A daily routine is things you do every day.' }
                ]
            }
        ]
    },
    // ============================================================
    // GRADE 6
    // ============================================================
    grade6: {
        label: 'Grade 6',
        chapters: [
            {
                id: 'g6c1',
                title: 'Describing People',
                subtitle: 'Practice describing people\'s appearance and characteristics',
                questions: [
                    { q: 'What does "tall" describe?', options: ['Height', 'Weight', 'Color', 'Age'], correct: 0, explanation: '"Tall" describes height.' },
                    { q: 'What is the opposite of "tall"?', options: ['High', 'Short', 'Long', 'Big'], correct: 1, explanation: 'The opposite of "tall" is "short."' },
                    { q: 'What does "beautiful" describe?', options: ['Appearance', 'Size', 'Age', 'Height'], correct: 0, explanation: '"Beautiful" describes appearance.' },
                    { q: 'What does "kind" describe?', options: ['Appearance', 'Personality', 'Height', 'Age'], correct: 1, explanation: '"Kind" describes personality.' },
                    { q: 'What is the opposite of "kind"?', options: ['Mean', 'Friendly', 'Smart', 'Shy'], correct: 0, explanation: 'The opposite of "kind" is "mean."' },
                    { q: 'What does "friendly" describe?', options: ['Appearance', 'Personality', 'Height', 'Age'], correct: 1, explanation: '"Friendly" describes personality.' },
                    { q: 'What is the opposite of "friendly"?', options: ['Kind', 'Unfriendly', 'Smart', 'Shy'], correct: 1, explanation: 'The opposite of "friendly" is "unfriendly."' },
                    { q: 'What does "smart" describe?', options: ['Appearance', 'Intelligence', 'Height', 'Age'], correct: 1, explanation: '"Smart" describes intelligence.' },
                    { q: 'What does "shy" describe?', options: ['Appearance', 'Personality', 'Height', 'Age'], correct: 1, explanation: '"Shy" describes personality.' },
                    { q: 'What is the opposite of "smart"?', options: ['Clever', 'Stupid', 'Kind', 'Friendly'], correct: 1, explanation: 'The opposite of "smart" is "stupid."' },
                    { q: 'What does "handsome" describe?', options: ['A woman', 'A man', 'A child', 'A place'], correct: 1, explanation: '"Handsome" is usually used to describe a man.' },
                    { q: 'What does "funny" describe?', options: ['Appearance', 'Personality', 'Height', 'Age'], correct: 1, explanation: '"Funny" describes personality.' },
                    { q: 'What does "serious" describe?', options: ['Appearance', 'Personality', 'Height', 'Age'], correct: 1, explanation: '"Serious" describes personality.' },
                    { q: 'What is the opposite of "beautiful"?', options: ['Pretty', 'Ugly', 'Handsome', 'Cute'], correct: 1, explanation: 'The opposite of "beautiful" is "ugly."' },
                    { q: 'What does "curly" describe?', options: ['Hair', 'Eyes', 'Height', 'Age'], correct: 0, explanation: '"Curly" describes hair.' }
                ]
            },
            {
                id: 'g6c2',
                title: 'Describing Places (Home)',
                subtitle: 'Practice describing your home',
                questions: [
                    { q: 'What is a living room?', options: ['A room for sleeping', 'A room for relaxing', 'A room for cooking', 'A room for eating'], correct: 1, explanation: 'A living room is for relaxing.' },
                    { q: 'What is a bedroom?', options: ['A room for relaxing', 'A room for sleeping', 'A room for cooking', 'A room for eating'], correct: 1, explanation: 'A bedroom is for sleeping.' },
                    { q: 'What is a kitchen?', options: ['A room for relaxing', 'A room for sleeping', 'A room for cooking', 'A room for eating'], correct: 2, explanation: 'A kitchen is for cooking.' },
                    { q: 'What is a bathroom?', options: ['A room for showering', 'A room for sleeping', 'A room for cooking', 'A room for eating'], correct: 0, explanation: 'A bathroom is for showering.' },
                    { q: 'What is a garage?', options: ['A room for parking cars', 'A room for sleeping', 'A room for cooking', 'A room for eating'], correct: 0, explanation: 'A garage is for parking cars.' },
                    { q: 'What is a dining room?', options: ['A room for sleeping', 'A room for eating', 'A room for cooking', 'A room for showering'], correct: 1, explanation: 'A dining room is for eating.' },
                    { q: 'How do you say "There is a bedroom" in English?', options: ['There is a bedroom', 'There are a bedroom', 'It is a bedroom', 'They are a bedroom'], correct: 0, explanation: '"There is" is used for one room.' },
                    { q: 'How do you say "There are three bedrooms" in English?', options: ['There is three bedrooms', 'There are three bedrooms', 'It is three bedrooms', 'They are three bedrooms'], correct: 1, explanation: '"There are" is used for more than one room.' },
                    { q: 'What is a garden?', options: ['A room', 'A place with plants', 'A room for sleeping', 'A room for cooking'], correct: 1, explanation: 'A garden is a place with plants.' },
                    { q: 'What does "comfortable" describe?', options: ['Size', 'How a place feels', 'Color', 'Age'], correct: 1, explanation: '"Comfortable" describes how a place feels.' },
                    { q: 'What is the opposite of "clean"?', options: ['Tidy', 'Dirty', 'Organized', 'Neat'], correct: 1, explanation: 'The opposite of "clean" is "dirty."' },
                    { q: 'What is a house?', options: ['A building where people live', 'A school', 'A hospital', 'A shop'], correct: 0, explanation: 'A house is a building where people live.' },
                    { q: 'What is a room?', options: ['An area inside a building', 'A building', 'A garden', 'A house'], correct: 0, explanation: 'A room is an area inside a building.' },
                    { q: 'What does "big" describe about a house?', options: ['The size', 'The color', 'The age', 'The condition'], correct: 0, explanation: '"Big" describes the size of a house.' },
                    { q: 'What is a beautiful house?', options: ['A nice looking house', 'A big house', 'A small house', 'A new house'], correct: 0, explanation: 'A beautiful house is nice looking.' }
                ]
            },
            {
                id: 'g6c3',
                title: 'Making Comparisons',
                subtitle: 'Practice making comparisons',
                questions: [
                    { q: 'What is the comparative form of "tall"?', options: ['Tall', 'Taller', 'Tallest', 'More tall'], correct: 1, explanation: 'The comparative of "tall" is "taller."' },
                    { q: 'What is the superlative form of "tall"?', options: ['Tall', 'Taller', 'Tallest', 'More tall'], correct: 2, explanation: 'The superlative of "tall" is "tallest."' },
                    { q: 'What is the comparative form of "big"?', options: ['Big', 'Bigger', 'Biggest', 'More big'], correct: 1, explanation: 'The comparative of "big" is "bigger."' },
                    { q: 'What is the superlative form of "big"?', options: ['Big', 'Bigger', 'Biggest', 'More big'], correct: 2, explanation: 'The superlative of "big" is "biggest."' },
                    { q: 'What is the comparative form of "beautiful"?', options: ['Beautiful', 'Beautifuler', 'More beautiful', 'Most beautiful'], correct: 2, explanation: 'The comparative of "beautiful" is "more beautiful."' },
                    { q: 'What is the superlative form of "beautiful"?', options: ['Beautiful', 'Beautifulest', 'More beautiful', 'Most beautiful'], correct: 3, explanation: 'The superlative of "beautiful" is "most beautiful."' },
                    { q: 'How do you compare two things?', options: ['Using -er or more', 'Using -est or most', 'Using as...as', 'Using than'], correct: 0, explanation: 'Comparatives use -er or "more."' },
                    { q: 'How do you compare three or more things?', options: ['Using -er or more', 'Using -est or most', 'Using as...as', 'Using than'], correct: 1, explanation: 'Superlatives use -est or "most."' },
                    { q: 'What is the correct comparative sentence?', options: ['Andi is taller than Budi.', 'Andi is tallest than Budi.', 'Andi is more tall than Budi.', 'Andi is the tallest than Budi.'], correct: 0, explanation: '"Taller than" is the correct comparative form.' },
                    { q: 'What is the correct superlative sentence?', options: ['Andi is taller in the class.', 'Andi is tallest in the class.', 'Andi is the tallest in the class.', 'Andi is more tall in the class.'], correct: 2, explanation: '"The tallest" is the correct superlative form.' },
                    { q: 'What is the comparative of "short"?', options: ['Short', 'Shorter', 'Shortest', 'More short'], correct: 1, explanation: 'The comparative of "short" is "shorter."' },
                    { q: 'What is the superlative of "short"?', options: ['Short', 'Shorter', 'Shortest', 'More short'], correct: 2, explanation: 'The superlative of "short" is "shortest."' },
                    { q: 'What is the comparative of "fast"?', options: ['Fast', 'Faster', 'Fastest', 'More fast'], correct: 1, explanation: 'The comparative of "fast" is "faster."' },
                    { q: 'What is the superlative of "fast"?', options: ['Fast', 'Faster', 'Fastest', 'More fast'], correct: 2, explanation: 'The superlative of "fast" is "fastest."' },
                    { q: 'What is the comparative of "slow"?', options: ['Slow', 'Slower', 'Slowest', 'More slow'], correct: 1, explanation: 'The comparative of "slow" is "slower."' }
                ]
            },
            {
                id: 'g6c4',
                title: 'Describing Ongoing Activities (Plural)',
                subtitle: 'Practice describing what multiple people are doing',
                questions: [
                    { q: 'What verb form is used with "they" in present continuous?', options: ['Am', 'Is', 'Are', 'Was'], correct: 2, explanation: '"Are" is used with "they."' },
                    { q: 'What is the correct sentence for "they" in present continuous?', options: ['They is playing.', 'They are playing.', 'They am playing.', 'They was playing.'], correct: 1, explanation: '"They are playing" is the correct form.' },
                    { q: 'What is the correct sentence for "we" in present continuous?', options: ['We is studying.', 'We are studying.', 'We am studying.', 'We was studying.'], correct: 1, explanation: '"We are studying" is the correct form.' },
                    { q: 'How do you ask about what a group is doing?', options: ['What is they doing?', 'What are they doing?', 'What am they doing?', 'What was they doing?'], correct: 1, explanation: '"What are they doing?" is the correct question.' },
                    { q: 'What is the present continuous form of "play" for "they"?', options: ['They play', 'They plays', 'They are playing', 'They played'], correct: 2, explanation: '"They are playing" is the present continuous form.' },
                    { q: 'What is the present continuous form of "read" for "we"?', options: ['We read', 'We reads', 'We are reading', 'We readed'], correct: 2, explanation: '"We are reading" is the present continuous form.' },
                    { q: 'What is the present continuous form of "write" for "they"?', options: ['They write', 'They writes', 'They are writing', 'They wrote'], correct: 2, explanation: '"They are writing" is the present continuous form.' },
                    { q: 'What is the present continuous form of "eat" for "we"?', options: ['We eat', 'We eats', 'We are eating', 'We ate'], correct: 2, explanation: '"We are eating" is the present continuous form.' },
                    { q: 'What is the present continuous form of "sleep" for "they"?', options: ['They sleep', 'They sleeps', 'They are sleeping', 'They slept'], correct: 2, explanation: '"They are sleeping" is the present continuous form.' },
                    { q: 'How do you describe a group activity?', options: ['They are playing.', 'He is playing.', 'She is playing.', 'I am playing.'], correct: 0, explanation: '"They are playing" describes a group activity.' },
                    { q: 'What is the present continuous form of "study" for "they"?', options: ['They study', 'They studies', 'They are studying', 'They studied'], correct: 2, explanation: '"They are studying" is the present continuous form.' },
                    { q: 'What is the present continuous form of "run" for "we"?', options: ['We run', 'We runs', 'We are running', 'We ran'], correct: 2, explanation: '"We are running" is the present continuous form.' },
                    { q: 'What is the present continuous form of "swim" for "they"?', options: ['They swim', 'They swims', 'They are swimming', 'They swam'], correct: 2, explanation: '"They are swimming" is the present continuous form.' },
                    { q: 'What is the present continuous form of "listen" for "we"?', options: ['We listen', 'We listens', 'We are listening', 'We listened'], correct: 2, explanation: '"We are listening" is the present continuous form.' },
                    { q: 'What is the present continuous form of "talk" for "they"?', options: ['They talk', 'They talks', 'They are talking', 'They talked'], correct: 2, explanation: '"They are talking" is the present continuous form.' }
                ]
            },
            {
                id: 'g6c5',
                title: 'Making Suggestions and Giving Permission',
                subtitle: 'Practice making suggestions and giving permission',
                questions: [
                    { q: 'How do you suggest doing something with someone?', options: ['Let\'s go.', 'I go.', 'You go.', 'They go.'], correct: 0, explanation: '"Let\'s" is used to make suggestions.' },
                    { q: 'How do you make a suggestion?', options: ['Let\'s', 'I\'m going', 'I want', 'I need'], correct: 0, explanation: '"Let\'s" is used to make suggestions.' },
                    { q: 'How do you ask for permission formally?', options: ['Can I', 'May I', 'Will I', 'Should I'], correct: 1, explanation: '"May I" is more formal for asking permission.' },
                    { q: 'How do you ask for permission informally?', options: ['Can I', 'May I', 'Will I', 'Should I'], correct: 0, explanation: '"Can I" is informal for asking permission.' },
                    { q: 'What is the response to "May I use your pen?"?', options: ['Yes, you may.', 'Yes, you can.', 'No, you may not.', 'All of the above'], correct: 3, explanation: 'All responses are correct ways to give or refuse permission.' },
                    { q: 'How do you suggest going to the park?', options: ['Let\'s go to the park.', 'I go to the park.', 'You go to the park.', 'They go to the park.'], correct: 0, explanation: '"Let\'s go to the park" is a suggestion.' },
                    { q: 'What is a polite way to refuse permission?', options: ['I\'m sorry, you can\'t.', 'No.', 'Not.', 'You can\'t.'], correct: 0, explanation: '"I\'m sorry, you can\'t" is a polite refusal.' },
                    { q: 'How do you ask "Can I borrow your book?"?', options: ['Can I borrow your book?', 'May I borrow your book?', 'Will I borrow your book?', 'Should I borrow your book?'], correct: 0, explanation: '"Can I" is used to ask for permission informally.' },
                    { q: 'What is a suggestion?', options: ['An idea or plan', 'A question', 'A command', 'A statement'], correct: 0, explanation: 'A suggestion is an idea or plan.' },
                    { q: 'How do you accept a suggestion?', options: ['Good idea.', 'No.', 'I don\'t think so.', 'Maybe not.'], correct: 0, explanation: '"Good idea" is used to accept a suggestion.' },
                    { q: 'How do you reject a suggestion politely?', options: ['Good idea.', 'I\'m sorry, I can\'t.', 'Sure.', 'Let\'s do that.'], correct: 1, explanation: '"I\'m sorry, I can\'t" is a polite rejection.' },
                    { q: 'What is permission?', options: ['Allowing someone to do something', 'Forbidding someone to do something', 'Asking a question', 'Making a statement'], correct: 0, explanation: 'Permission is allowing someone to do something.' },
                    { q: 'How do you ask for permission to go to the bathroom?', options: ['May I go to the bathroom?', 'Can I go to the bathroom?', 'Will I go to the bathroom?', 'Should I go to the bathroom?'], correct: 0, explanation: '"May I" is the formal way to ask for permission.' },
                    { q: 'What is the response to "Let\'s study together"?', options: ['Good idea.', 'No.', 'I can\'t.', 'Maybe not.'], correct: 0, explanation: '"Good idea" is a positive response to a suggestion.' },
                    { q: 'How do you suggest watching a movie?', options: ['Let\'s watch a movie.', 'I watch a movie.', 'You watch a movie.', 'They watch a movie.'], correct: 0, explanation: '"Let\'s watch a movie" is a suggestion.' }
                ]
            },
            {
                id: 'g6c6',
                title: 'Telling Past Activities',
                subtitle: 'Practice telling about activities in the past',
                questions: [
                    { q: 'What is the past tense of "go"?', options: ['Go', 'Goes', 'Going', 'Went'], correct: 3, explanation: 'The past tense of "go" is "went."' },
                    { q: 'What is the past tense of "eat"?', options: ['Eat', 'Eats', 'Eating', 'Ate'], correct: 3, explanation: 'The past tense of "eat" is "ate."' },
                    { q: 'What is the past tense of "play"?', options: ['Play', 'Plays', 'Playing', 'Played'], correct: 3, explanation: 'The past tense of "play" is "played."' },
                    { q: 'What is the past tense of "study"?', options: ['Study', 'Studies', 'Studying', 'Studied'], correct: 3, explanation: 'The past tense of "study" is "studied."' },
                    { q: 'What is the past tense of "drink"?', options: ['Drink', 'Drinks', 'Drinking', 'Drank'], correct: 3, explanation: 'The past tense of "drink" is "drank."' },
                    { q: 'What is the past tense of "sleep"?', options: ['Sleep', 'Sleeps', 'Sleeping', 'Slept'], correct: 3, explanation: 'The past tense of "sleep" is "slept."' },
                    { q: 'What is the past tense of "buy"?', options: ['Buy', 'Buys', 'Buying', 'Bought'], correct: 3, explanation: 'The past tense of "buy" is "bought."' },
                    { q: 'How do you ask about past activities?', options: ['What do you do?', 'What are you doing?', 'What did you do?', 'What will you do?'], correct: 2, explanation: '"What did you do?" is used to ask about past activities.' },
                    { q: 'What is the past tense of "walk"?', options: ['Walk', 'Walks', 'Walking', 'Walked'], correct: 3, explanation: 'The past tense of "walk" is "walked."' },
                    { q: 'What is the past tense of "have"?', options: ['Have', 'Has', 'Having', 'Had'], correct: 3, explanation: 'The past tense of "have" is "had."' },
                    { q: 'What is the past tense of "see"?', options: ['See', 'Sees', 'Seeing', 'Saw'], correct: 3, explanation: 'The past tense of "see" is "saw."' },
                    { q: 'What is the past tense of "write"?', options: ['Write', 'Writes', 'Writing', 'Wrote'], correct: 3, explanation: 'The past tense of "write" is "wrote."' },
                    { q: 'What is the past tense of "read"?', options: ['Read', 'Reads', 'Reading', 'Read'], correct: 3, explanation: 'The past tense of "read" (pronounced "red") is "read."' },
                    { q: 'What is the past tense of "swim"?', options: ['Swim', 'Swims', 'Swimming', 'Swam'], correct: 3, explanation: 'The past tense of "swim" is "swam."' },
                    { q: 'What is the past tense of "run"?', options: ['Run', 'Runs', 'Running', 'Ran'], correct: 3, explanation: 'The past tense of "run" is "ran."' }
                ]
            }
        ]
    },
    // ============================================================
    // GRADE 7
    // ============================================================
    grade7: {
        label: 'Grade 7',
        chapters: [
            {
                id: 'g7c1',
                title: 'Describing Past and Present',
                subtitle: 'Practice comparing past and present',
                questions: [
                    { q: 'What is the past tense of "am"?', options: ['Is', 'Are', 'Was', 'Were'], correct: 2, explanation: 'The past tense of "am" is "was."' },
                    { q: 'What is the past tense of "are"?', options: ['Is', 'Are', 'Was', 'Were'], correct: 3, explanation: 'The past tense of "are" is "were."' },
                    { q: 'What does "used to" express?', options: ['A present habit', 'A past habit that is no longer true', 'A future plan', 'A current state'], correct: 1, explanation: '"Used to" expresses past habits that are no longer true.' },
                    { q: 'What is the correct sentence for a past habit?', options: ['I used to live in Jakarta.', 'I use to live in Jakarta.', 'I am used to live in Jakarta.', 'I will live in Jakarta.'], correct: 0, explanation: '"I used to live in Jakarta" expresses a past habit.' },
                    { q: 'What is the correct sentence for the present?', options: ['I was a student.', 'I am a student.', 'I will be a student.', 'I used to be a student.'], correct: 1, explanation: '"I am a student" is the present form.' },
                    { q: 'What is the correct sentence for the past?', options: ['I was a child.', 'I am a child.', 'I will be a child.', 'I used to be a child.'], correct: 0, explanation: '"I was a child" is the past form.' },
                    { q: 'What is the past tense of "is"?', options: ['Is', 'Are', 'Was', 'Were'], correct: 2, explanation: 'The past tense of "is" is "was."' },
                    { q: 'What is the past tense of "are"?', options: ['Is', 'Are', 'Was', 'Were'], correct: 3, explanation: 'The past tense of "are" is "were."' },
                    { q: 'What does "used to" mean?', options: ['A habit in the past', 'A habit now', 'A plan for the future', 'A current state'], correct: 0, explanation: '"Used to" means a habit in the past.' },
                    { q: 'What is the past tense of "have"?', options: ['Have', 'Has', 'Had', 'Having'], correct: 2, explanation: 'The past tense of "have" is "had."' },
                    { q: 'What is the past tense of "live"?', options: ['Live', 'Lives', 'Living', 'Lived'], correct: 3, explanation: 'The past tense of "live" is "lived."' },
                    { q: 'What is the present tense of "was"?', options: ['Was', 'Were', 'Is', 'Are'], correct: 2, explanation: 'The present tense of "was" is "is."' },
                    { q: 'What is the present tense of "were"?', options: ['Was', 'Were', 'Is', 'Are'], correct: 3, explanation: 'The present tense of "were" is "are."' },
                    { q: 'What does "used to" show?', options: ['A change from the past', 'A current state', 'A future plan', 'A present habit'], correct: 0, explanation: '"Used to" shows a change from the past.' },
                    { q: 'What is the correct sentence for a past state?', options: ['I used to be shy.', 'I am shy.', 'I will be shy.', 'I was shy.'], correct: 0, explanation: '"I used to be shy" expresses a past state that is no longer true.' }
                ]
            },
            {
                id: 'g7c2',
                title: 'Telling Past Activities',
                subtitle: 'Practice telling stories about the past',
                questions: [
                    { q: 'What is the past tense of "go"?', options: ['Go', 'Goes', 'Going', 'Went'], correct: 3, explanation: 'The past tense of "go" is "went."' },
                    { q: 'What is the past tense of "eat"?', options: ['Eat', 'Eats', 'Eating', 'Ate'], correct: 3, explanation: 'The past tense of "eat" is "ate."' },
                    { q: 'What is the past tense of "visit"?', options: ['Visit', 'Visits', 'Visiting', 'Visited'], correct: 3, explanation: 'The past tense of "visit" is "visited."' },
                    { q: 'What is the past tense of "travel"?', options: ['Travel', 'Travels', 'Traveling', 'Traveled'], correct: 3, explanation: 'The past tense of "travel" is "traveled."' },
                    { q: 'What is the past tense of "see"?', options: ['See', 'Sees', 'Seeing', 'Saw'], correct: 3, explanation: 'The past tense of "see" is "saw."' },
                    { q: 'What is the past tense of "have"?', options: ['Have', 'Has', 'Having', 'Had'], correct: 3, explanation: 'The past tense of "have" is "had."' },
                    { q: 'What is the past tense of "buy"?', options: ['Buy', 'Buys', 'Buying', 'Bought'], correct: 3, explanation: 'The past tense of "buy" is "bought."' },
                    { q: 'What is the past tense of "meet"?', options: ['Meet', 'Meets', 'Meeting', 'Met'], correct: 3, explanation: 'The past tense of "meet" is "met."' },
                    { q: 'What is the past tense of "come"?', options: ['Come', 'Comes', 'Coming', 'Came'], correct: 3, explanation: 'The past tense of "come" is "came."' },
                    { q: 'What is the past tense of "take"?', options: ['Take', 'Takes', 'Taking', 'Took'], correct: 3, explanation: 'The past tense of "take" is "took."' },
                    { q: 'What is the past tense of "arrive"?', options: ['Arrive', 'Arrives', 'Arriving', 'Arrived'], correct: 3, explanation: 'The past tense of "arrive" is "arrived."' },
                    { q: 'What is the past tense of "stay"?', options: ['Stay', 'Stays', 'Staying', 'Stayed'], correct: 3, explanation: 'The past tense of "stay" is "stayed."' },
                    { q: 'What is the past tense of "feel"?', options: ['Feel', 'Feels', 'Feeling', 'Felt'], correct: 3, explanation: 'The past tense of "feel" is "felt."' },
                    { q: 'What is the past tense of "leave"?', options: ['Leave', 'Leaves', 'Leaving', 'Left'], correct: 3, explanation: 'The past tense of "leave" is "left."' },
                    { q: 'What is the past tense of "know"?', options: ['Know', 'Knows', 'Knowing', 'Knew'], correct: 3, explanation: 'The past tense of "know" is "knew."' }
                ]
            },
            {
                id: 'g7c3',
                title: 'Offering Help and Asking Permission',
                subtitle: 'Practice offering help and asking permission',
                questions: [
                    { q: 'How do you offer help?', options: ['Can I help you?', 'May I help you?', 'Let me help you.', 'All of the above'], correct: 3, explanation: 'All are ways to offer help.' },
                    { q: 'How do you ask for permission?', options: ['Can I', 'May I', 'Could I', 'All of the above'], correct: 3, explanation: 'All are ways to ask for permission.' },
                    { q: 'What is the response to "Can I help you?" if you need help?', options: ['No, thank you.', 'Yes, please.', 'I can do it myself.', 'That\'s okay.'], correct: 1, explanation: '"Yes, please" accepts the offer.' },
                    { q: 'What is the response to "Can I help you?" if you don\'t need help?', options: ['Yes, please.', 'No, thank you.', 'That would be great.', 'Please help me.'], correct: 1, explanation: '"No, thank you" politely refuses the offer.' },
                    { q: 'What is the most formal way to ask for permission?', options: ['Can I', 'May I', 'Could I', 'Will I'], correct: 1, explanation: '"May I" is the most formal.' },
                    { q: 'What is the response to "May I borrow your pen?"?', options: ['Yes, you may.', 'Yes, you can.', 'Of course.', 'All of the above'], correct: 3, explanation: 'All are appropriate responses.' },
                    { q: 'What is the response to "May I borrow your pen?" if you can\'t lend it?', options: ['Yes, you may.', 'Of course.', 'I\'m sorry, but you can\'t.', 'Sure.'], correct: 2, explanation: '"I\'m sorry, but you can\'t" is a polite refusal.' },
                    { q: 'How do you offer to carry someone\'s bag?', options: ['Can I help you carry the bag?', 'Do you need help with the bag?', 'Let me carry the bag for you.', 'All of the above'], correct: 3, explanation: 'All are ways to offer help.' },
                    { q: 'What is the response to "Let me help you"?', options: ['Thank you.', 'No, thank you.', 'That\'s kind of you.', 'All of the above'], correct: 3, explanation: 'All are appropriate responses.' },
                    { q: 'What is "could I" used for?', options: ['Offering help', 'Asking permission', 'Making a suggestion', 'Giving an opinion'], correct: 1, explanation: '"Could I" is used for asking permission.' },
                    { q: 'What is the response to "Do you need help?" if you need help?', options: ['Yes, please.', 'No, thank you.', 'I can do it myself.', 'That\'s okay.'], correct: 0, explanation: '"Yes, please" accepts the offer.' },
                    { q: 'What is the response to "Do you need help?" if you don\'t need help?', options: ['Yes, please.', 'No, thank you.', 'That would be great.', 'Please help me.'], correct: 1, explanation: '"No, thank you" politely refuses the offer.' },
                    { q: 'What is the informal way to ask for permission?', options: ['Can I', 'May I', 'Could I', 'Shall I'], correct: 0, explanation: '"Can I" is the informal way to ask for permission.' },
                    { q: 'What is the polite way to offer help?', options: ['Hey, help me!', 'Can I help you?', 'You need help.', 'Help!'], correct: 1, explanation: '"Can I help you?" is a polite offer of help.' },
                    { q: 'What is the response to "May I use your phone?"?', options: ['Yes, you may.', 'Of course.', 'Sure.', 'All of the above'], correct: 3, explanation: 'All are appropriate responses.' }
                ]
            },
            {
                id: 'g7c4',
                title: 'Asking and Giving Opinions',
                subtitle: 'Practice asking for and giving opinions',
                questions: [
                    { q: 'How do you ask for an opinion?', options: ['What do you think?', 'What is your name?', 'Where are you from?', 'How old are you?'], correct: 0, explanation: '"What do you think?" is used to ask for an opinion.' },
                    { q: 'How do you give an opinion?', options: ['I think...', 'I am...', 'I have...', 'I go...'], correct: 0, explanation: '"I think" is used to give an opinion.' },
                    { q: 'What is a more formal way to give an opinion?', options: ['I think', 'In my opinion', 'I believe', 'I feel'], correct: 1, explanation: '"In my opinion" is more formal.' },
                    { q: 'How do you ask "What is your opinion?" in English?', options: ['What is your opinion?', 'What is your name?', 'Where are you from?', 'How old are you?'], correct: 0, explanation: '"What is your opinion?" is the correct question.' },
                    { q: 'How do you agree with an opinion?', options: ['I agree.', 'I disagree.', 'I don\'t think so.', 'I\'m not sure.'], correct: 0, explanation: '"I agree" is used to agree with an opinion.' },
                    { q: 'How do you disagree with an opinion?', options: ['I agree.', 'I disagree.', 'That\'s a good point.', 'You\'re right.'], correct: 1, explanation: '"I disagree" is used to disagree with an opinion.' },
                    { q: 'What is a polite way to disagree?', options: ['I disagree.', 'You are wrong.', 'That\'s not true.', 'I don\'t agree with you.'], correct: 0, explanation: '"I disagree" is a polite way to disagree.' },
                    { q: 'What is the response to "I think it\'s a good idea"?', options: ['I agree.', 'I disagree.', 'I don\'t think so.', 'I\'m not sure.'], correct: 0, explanation: '"I agree" is a response that agrees with the opinion.' },
                    { q: 'What is the response to "I think it\'s a bad idea"?', options: ['I agree.', 'I disagree.', 'I don\'t think so.', 'I\'m not sure.'], correct: 1, explanation: '"I disagree" is a response that disagrees with the opinion.' },
                    { q: 'What does "I feel" mean?', options: ['To give an opinion', 'To ask a question', 'To give a command', 'To make a suggestion'], correct: 0, explanation: '"I feel" is used to give an opinion.' },
                    { q: 'What is the response to "Do you think we should go?"?', options: ['I think we should go.', 'I think we shouldn\'t go.', 'I\'m not sure.', 'All of the above'], correct: 3, explanation: 'All are appropriate responses.' },
                    { q: 'What does "in my opinion" mean?', options: ['According to me', 'According to you', 'According to them', 'According to everyone'], correct: 0, explanation: '"In my opinion" means according to me.' },
                    { q: 'How do you give an opinion politely?', options: ['I think...', 'In my opinion...', 'I believe...', 'All of the above'], correct: 3, explanation: 'All are polite ways to give an opinion.' },
                    { q: 'What is the response to "What do you think about the movie?"?', options: ['I think it\'s good.', 'I think it\'s bad.', 'I haven\'t seen it.', 'All of the above'], correct: 3, explanation: 'All are appropriate responses.' },
                    { q: 'What is the response to "Do you agree?"?', options: ['I agree.', 'I disagree.', 'I\'m not sure.', 'All of the above'], correct: 3, explanation: 'All are appropriate responses.' }
                ]
            },
            {
                id: 'g7c5',
                title: 'Expressing Intention and Plan',
                subtitle: 'Practice talking about future plans',
                questions: [
                    { q: 'How do you express a future plan?', options: ['I am going to...', 'I will...', 'I want to...', 'I would like to...'], correct: 0, explanation: '"I am going to" is used for future plans.' },
                    { q: 'What is the difference between "going to" and "will"?', options: ['Going to for plans, will for decisions', 'Going to for decisions, will for plans', 'They are the same', 'Both are incorrect'], correct: 0, explanation: '"Going to" is for plans, "will" is for decisions.' },
                    { q: 'How do you express a decision made at the moment?', options: ['I am going to...', 'I will...', 'I want to...', 'I would like to...'], correct: 1, explanation: '"Will" is used for decisions made at the moment.' },
                    { q: 'What is the correct sentence for a plan?', options: ['I am going to visit my grandmother.', 'I will visit my grandmother.', 'I want to visit my grandmother.', 'I would like to visit my grandmother.'], correct: 0, explanation: '"I am going to" expresses a planned action.' },
                    { q: 'What is the correct sentence for a promise?', options: ['I am going to help you.', 'I will help you.', 'I want to help you.', 'I would like to help you.'], correct: 1, explanation: '"Will" is used for promises.' },
                    { q: 'How do you ask about someone\'s plans?', options: ['What are you going to do?', 'What will you do?', 'What do you want to do?', 'What would you like to do?'], correct: 0, explanation: '"What are you going to do?" asks about plans.' },
                    { q: 'What is the response to "What are you going to do this weekend?"?', options: ['I am going to visit my grandmother.', 'I will visit my grandmother.', 'I want to visit my grandmother.', 'I would like to visit my grandmother.'], correct: 0, explanation: '"I am going to" is used to express a plan.' },
                    { q: 'What is the response to "Will you come to the party?"?', options: ['Yes, I will.', 'Yes, I am going to.', 'Yes, I want to.', 'Yes, I would like to.'], correct: 0, explanation: '"Will" is used for decisions.' },
                    { q: 'What does "I am going to" express?', options: ['A plan', 'A decision', 'A promise', 'A suggestion'], correct: 0, explanation: '"I am going to" expresses a plan.' },
                    { q: 'What does "I will" express?', options: ['A plan', 'A decision', 'A suggestion', 'An opinion'], correct: 1, explanation: '"I will" expresses a decision.' },
                    { q: 'How do you express a future intention?', options: ['I am going to...', 'I will...', 'I want to...', 'I would like to...'], correct: 0, explanation: '"I am going to" expresses future intention.' },
                    { q: 'What is the correct sentence for a spontaneous decision?', options: ['I am going to help you.', 'I will help you.', 'I want to help you.', 'I would like to help you.'], correct: 1, explanation: '"Will" is used for spontaneous decisions.' },
                    { q: 'What is the response to "What will you do after school?"?', options: ['I will go home.', 'I am going to go home.', 'I want to go home.', 'I would like to go home.'], correct: 0, explanation: '"Will" is used to answer about a decision.' },
                    { q: 'What is the response to "Are you going to join the competition?"?', options: ['Yes, I am going to join.', 'Yes, I will join.', 'Yes, I want to join.', 'Yes, I would like to join.'], correct: 0, explanation: '"Going to" is used for planned actions.' },
                    { q: 'What does "I will" express about the future?', options: ['A planned action', 'A decision or promise', 'A suggestion', 'An opinion'], correct: 1, explanation: '"I will" expresses a decision or promise.' }
                ]
            },
            {
                id: 'g7c6',
                title: 'Combining Tenses',
                subtitle: 'Practice combining past, present, and future',
                questions: [
                    { q: 'Which tense is used for past actions?', options: ['Simple Past', 'Simple Present', 'Simple Future', 'Present Continuous'], correct: 0, explanation: 'Simple Past is used for past actions.' },
                    { q: 'Which tense is used for present actions?', options: ['Simple Past', 'Simple Present', 'Simple Future', 'Past Continuous'], correct: 1, explanation: 'Simple Present is used for present actions.' },
                    { q: 'Which tense is used for future actions?', options: ['Simple Past', 'Simple Present', 'Simple Future', 'Past Continuous'], correct: 2, explanation: 'Simple Future is used for future actions.' },
                    { q: 'What is the correct sentence for the past?', options: ['I went to school.', 'I go to school.', 'I will go to school.', 'I am going to school.'], correct: 0, explanation: '"I went to school" is in the past.' },
                    { q: 'What is the correct sentence for the present?', options: ['I went to school.', 'I go to school.', 'I will go to school.', 'I am going to school.'], correct: 1, explanation: '"I go to school" is in the present.' },
                    { q: 'What is the correct sentence for the future?', options: ['I went to school.', 'I go to school.', 'I will go to school.', 'I am going to school.'], correct: 2, explanation: '"I will go to school" is in the future.' },
                    { q: 'What is the past tense of "study"?', options: ['Study', 'Studies', 'Studied', 'Studying'], correct: 2, explanation: 'The past tense of "study" is "studied."' },
                    { q: 'What is the present tense of "studied"?', options: ['Study', 'Studies', 'Studied', 'Studying'], correct: 0, explanation: 'The present tense of "studied" is "study."' },
                    { q: 'What is the future tense of "study"?', options: ['Study', 'Studies', 'Studied', 'Will study'], correct: 3, explanation: 'The future tense of "study" is "will study."' },
                    { q: 'What is a time marker for the past?', options: ['Yesterday', 'Now', 'Tomorrow', 'Today'], correct: 0, explanation: '"Yesterday" is a time marker for the past.' },
                    { q: 'What is a time marker for the present?', options: ['Yesterday', 'Now', 'Tomorrow', 'Last week'], correct: 1, explanation: '"Now" is a time marker for the present.' },
                    { q: 'What is a time marker for the future?', options: ['Yesterday', 'Now', 'Tomorrow', 'Last week'], correct: 2, explanation: '"Tomorrow" is a time marker for the future.' },
                    { q: 'What is the correct sentence with all tenses?', options: ['I was, I am, I will be.', 'I am, I was, I will be.', 'I will be, I am, I was.', 'I was, I will be, I am.'], correct: 0, explanation: 'Past, present, future is the correct order.' },
                    { q: 'What is the past tense of "is"?', options: ['Is', 'Are', 'Was', 'Were'], correct: 2, explanation: 'The past tense of "is" is "was."' },
                    { q: 'What is the future tense of "am"?', options: ['Was', 'Were', 'Will be', 'Is'], correct: 2, explanation: 'The future tense of "am" is "will be."' }
                ]
            }
        ]
    },
    // ============================================================
    // GRADE 8
    // ============================================================
    grade8: {
        label: 'Grade 8',
        chapters: [
            {
                id: 'g8c1',
                title: 'Reviewing Simple Present',
                subtitle: 'Review the Simple Present Tense',
                questions: [
                    { q: 'What is the correct form of "read" for he/she/it?', options: ['Read', 'Reads', 'Reading', 'Readed'], correct: 1, explanation: 'For he/she/it, add -s: "reads."' },
                    { q: 'What is the correct form of "go" for he/she/it?', options: ['Go', 'Goes', 'Going', 'Went'], correct: 1, explanation: 'For he/she/it, add -es: "goes."' },
                    { q: 'What is the correct form of "study" for he/she/it?', options: ['Study', 'Studies', 'Studying', 'Studied'], correct: 1, explanation: 'For he/she/it, change -y to -ies: "studies."' },
                    { q: 'What is the correct sentence for a habit?', options: ['I wake up at 6 AM.', 'I am waking up at 6 AM.', 'I woke up at 6 AM.', 'I will wake up at 6 AM.'], correct: 0, explanation: 'Simple Present is used for habits.' },
                    { q: 'What is the correct sentence for a fact?', options: ['Water boils at 100 degrees.', 'Water is boiling at 100 degrees.', 'Water boiled at 100 degrees.', 'Water will boil at 100 degrees.'], correct: 0, explanation: 'Simple Present is used for facts.' },
                    { q: 'How do you form a question in Simple Present?', options: ['Do + Subject + Verb?', 'Did + Subject + Verb?', 'Will + Subject + Verb?', 'Is + Subject + Verb-ing?'], correct: 0, explanation: 'Use "Do" or "Does" to form questions in Simple Present.' },
                    { q: 'How do you form a question for he/she/it?', options: ['Do + Subject + Verb?', 'Does + Subject + Verb?', 'Did + Subject + Verb?', 'Will + Subject + Verb?'], correct: 1, explanation: 'Use "Does" for he/she/it in Simple Present questions.' },
                    { q: 'What is the correct sentence for a general truth?', options: ['The sun rises in the east.', 'The sun is rising in the east.', 'The sun rose in the east.', 'The sun will rise in the east.'], correct: 0, explanation: 'Simple Present is used for general truths.' },
                    { q: 'What is the correct sentence for a scheduled event?', options: ['The bus leaves at 7 AM.', 'The bus is leaving at 7 AM.', 'The bus left at 7 AM.', 'The bus will leave at 7 AM.'], correct: 0, explanation: 'Simple Present is used for schedules.' },
                    { q: 'What is the correct form of "play" for he/she/it?', options: ['Play', 'Plays', 'Playing', 'Played'], correct: 1, explanation: 'For he/she/it, add -s: "plays."' },
                    { q: 'What is the correct form of "watch" for he/she/it?', options: ['Watch', 'Watches', 'Watching', 'Watched'], correct: 1, explanation: 'For he/she/it, add -es: "watches."' },
                    { q: 'What is the correct form of "fix" for he/she/it?', options: ['Fix', 'Fixs', 'Fixes', 'Fixing'], correct: 2, explanation: 'For he/she/it, add -es: "fixes."' },
                    { q: 'What is the correct sentence for a daily routine?', options: ['I go to school every day.', 'I am going to school every day.', 'I went to school every day.', 'I will go to school every day.'], correct: 0, explanation: 'Simple Present is used for daily routines.' },
                    { q: 'What is the correct question for "Do you like coffee?"?', options: ['Do you like coffee?', 'Does you like coffee?', 'Did you like coffee?', 'Will you like coffee?'], correct: 0, explanation: '"Do" is used with "you" in Simple Present questions.' },
                    { q: 'What is the correct question for "Does she speak English?"?', options: ['Do she speak English?', 'Does she speak English?', 'Did she speak English?', 'Will she speak English?'], correct: 1, explanation: '"Does" is used with "she" in Simple Present questions.' }
                ]
            },
            {
                id: 'g8c2',
                title: 'Reviewing Simple Past',
                subtitle: 'Review the Simple Past Tense',
                questions: [
                    { q: 'What is the past tense of "play"?', options: ['Play', 'Plays', 'Playing', 'Played'], correct: 3, explanation: 'The past tense of "play" is "played."' },
                    { q: 'What is the past tense of "go"?', options: ['Go', 'Goes', 'Going', 'Went'], correct: 3, explanation: 'The past tense of "go" is "went."' },
                    { q: 'What is the past tense of "eat"?', options: ['Eat', 'Eats', 'Eating', 'Ate'], correct: 3, explanation: 'The past tense of "eat" is "ate."' },
                    { q: 'What is the past tense of "study"?', options: ['Study', 'Studies', 'Studying', 'Studied'], correct: 3, explanation: 'The past tense of "study" is "studied."' },
                    { q: 'What is the past tense of "write"?', options: ['Write', 'Writes', 'Writing', 'Wrote'], correct: 3, explanation: 'The past tense of "write" is "wrote."' },
                    { q: 'What is the past tense of "see"?', options: ['See', 'Sees', 'Seeing', 'Saw'], correct: 3, explanation: 'The past tense of "see" is "saw."' },
                    { q: 'What is the past tense of "buy"?', options: ['Buy', 'Buys', 'Buying', 'Bought'], correct: 3, explanation: 'The past tense of "buy" is "bought."' },
                    { q: 'What is the past tense of "have"?', options: ['Have', 'Has', 'Having', 'Had'], correct: 3, explanation: 'The past tense of "have" is "had."' },
                    { q: 'What is the past tense of "drink"?', options: ['Drink', 'Drinks', 'Drinking', 'Drank'], correct: 3, explanation: 'The past tense of "drink" is "drank."' },
                    { q: 'What is the past tense of "sleep"?', options: ['Sleep', 'Sleeps', 'Sleeping', 'Slept'], correct: 3, explanation: 'The past tense of "sleep" is "slept."' },
                    { q: 'What is the past tense of "walk"?', options: ['Walk', 'Walks', 'Walking', 'Walked'], correct: 3, explanation: 'The past tense of "walk" is "walked."' },
                    { q: 'What is the past tense of "visit"?', options: ['Visit', 'Visits', 'Visiting', 'Visited'], correct: 3, explanation: 'The past tense of "visit" is "visited."' },
                    { q: 'What is the past tense of "travel"?', options: ['Travel', 'Travels', 'Traveling', 'Traveled'], correct: 3, explanation: 'The past tense of "travel" is "traveled."' },
                    { q: 'What is the past tense of "stay"?', options: ['Stay', 'Stays', 'Staying', 'Stayed'], correct: 3, explanation: 'The past tense of "stay" is "stayed."' },
                    { q: 'What is the past tense of "arrive"?', options: ['Arrive', 'Arrives', 'Arriving', 'Arrived'], correct: 3, explanation: 'The past tense of "arrive" is "arrived."' }
                ]
            },
            {
                id: 'g8c3',
                title: 'Reviewing Simple Future',
                subtitle: 'Review the Simple Future Tense',
                questions: [
                    { q: 'What is the correct sentence for a future plan?', options: ['I will go to school.', 'I am going to go to school.', 'I go to school.', 'I went to school.'], correct: 1, explanation: '"Going to" is used for future plans.' },
                    { q: 'What is the correct sentence for a future promise?', options: ['I will help you.', 'I am going to help you.', 'I help you.', 'I helped you.'], correct: 0, explanation: '"Will" is used for promises.' },
                    { q: 'What is the correct sentence for a prediction?', options: ['It will rain.', 'It is going to rain.', 'It rains.', 'It rained.'], correct: 0, explanation: '"Will" is used for predictions.' },
                    { q: 'What is the correct sentence for a spontaneous decision?', options: ['I will call you.', 'I am going to call you.', 'I call you.', 'I called you.'], correct: 0, explanation: '"Will" is used for spontaneous decisions.' },
                    { q: 'What is the correct question for a future plan?', options: ['What will you do?', 'What are you going to do?', 'What do you do?', 'What did you do?'], correct: 1, explanation: '"What are you going to do?" asks about future plans.' },
                    { q: 'What is the correct question for a future decision?', options: ['What will you do?', 'What are you going to do?', 'What do you do?', 'What did you do?'], correct: 0, explanation: '"What will you do?" asks about future decisions.' },
                    { q: 'What is the correct negative sentence for a future plan?', options: ['I will not go.', 'I am not going to go.', 'I don\'t go.', 'I didn\'t go.'], correct: 1, explanation: '"Am not going to" is used for negative future plans.' },
                    { q: 'What is the correct negative sentence for a future promise?', options: ['I will not help you.', 'I am not going to help you.', 'I don\'t help you.', 'I didn\'t help you.'], correct: 0, explanation: '"Will not" is used for negative promises.' },
                    { q: 'What is the correct sentence for a future intention?', options: ['I am going to study.', 'I will study.', 'I study.', 'I studied.'], correct: 0, explanation: '"Going to" is used for intentions.' },
                    { q: 'What is the correct sentence for a future plan made earlier?', options: ['I am going to travel.', 'I will travel.', 'I travel.', 'I traveled.'], correct: 0, explanation: '"Going to" is used for earlier plans.' },
                    { q: 'What is the correct sentence for a future plan made now?', options: ['I am going to travel.', 'I will travel.', 'I travel.', 'I traveled.'], correct: 1, explanation: '"Will" is used for decisions made now.' },
                    { q: 'What is the correct question for "Will you come?"?', options: ['Will you come?', 'Are you going to come?', 'Do you come?', 'Did you come?'], correct: 0, explanation: '"Will you come?" asks about a future decision.' },
                    { q: 'What is the correct question for "Are you going to come?"?', options: ['Will you come?', 'Are you going to come?', 'Do you come?', 'Did you come?'], correct: 1, explanation: '"Are you going to come?" asks about a future plan.' },
                    { q: 'What is the correct sentence for a future fact?', options: ['The sun will rise tomorrow.', 'The sun is going to rise tomorrow.', 'The sun rises tomorrow.', 'The sun rose tomorrow.'], correct: 0, explanation: '"Will" is used for future facts.' },
                    { q: 'What is the correct sentence for a future event?', options: ['The school will open on Monday.', 'The school is going to open on Monday.', 'The school opens on Monday.', 'The school opened on Monday.'], correct: 0, explanation: '"Will" is used for future events.' }
                ]
            },
            {
                id: 'g8c4',
                title: 'Introducing Present Perfect',
                subtitle: 'Introduce the Present Perfect Tense',
                questions: [
                    { q: 'What is the correct form of "see" in Present Perfect?', options: ['Saw', 'Seen', 'Seeing', 'See'], correct: 1, explanation: 'The past participle of "see" is "seen."' },
                    { q: 'What is the correct form of "go" in Present Perfect?', options: ['Went', 'Gone', 'Going', 'Go'], correct: 1, explanation: 'The past participle of "go" is "gone."' },
                    { q: 'What is the correct form of "eat" in Present Perfect?', options: ['Ate', 'Eaten', 'Eating', 'Eat'], correct: 1, explanation: 'The past participle of "eat" is "eaten."' },
                    { q: 'What is the correct form of "write" in Present Perfect?', options: ['Wrote', 'Written', 'Writing', 'Write'], correct: 1, explanation: 'The past participle of "write" is "written."' },
                    { q: 'What is the correct form of "buy" in Present Perfect?', options: ['Bought', 'Bought', 'Buying', 'Buy'], correct: 0, explanation: 'The past participle of "buy" is "bought."' },
                    { q: 'What is the correct sentence in Present Perfect?', options: ['I have eaten lunch.', 'I ate lunch.', 'I eat lunch.', 'I will eat lunch.'], correct: 0, explanation: '"Have eaten" is the Present Perfect form.' },
                    { q: 'What is the correct sentence for a life experience?', options: ['I have visited Bali.', 'I visited Bali.', 'I visit Bali.', 'I will visit Bali.'], correct: 0, explanation: 'Present Perfect is used for life experiences.' },
                    { q: 'What is the correct sentence for a past action with present result?', options: ['I have lost my key.', 'I lost my key.', 'I lose my key.', 'I will lose my key.'], correct: 0, explanation: 'Present Perfect is used for past actions with present results.' },
                    { q: 'What is the correct sentence for an action that started in the past and continues now?', options: ['I have lived here for 5 years.', 'I lived here for 5 years.', 'I live here for 5 years.', 'I will live here for 5 years.'], correct: 0, explanation: 'Present Perfect is used for actions that started in the past and continue now.' },
                    { q: 'What is the correct question in Present Perfect?', options: ['Have you eaten?', 'Did you eat?', 'Do you eat?', 'Will you eat?'], correct: 0, explanation: '"Have you eaten?" is the Present Perfect question.' },
                    { q: 'What is the correct negative sentence in Present Perfect?', options: ['I have not eaten.', 'I did not eat.', 'I do not eat.', 'I will not eat.'], correct: 0, explanation: '"Have not eaten" is the Present Perfect negative form.' },
                    { q: 'What is the correct form of "see" with "has"?', options: ['Has saw', 'Has seen', 'Has seeing', 'Has see'], correct: 1, explanation: '"Has seen" is the correct Present Perfect form for he/she/it.' },
                    { q: 'What is the correct form of "go" with "have"?', options: ['Have went', 'Have gone', 'Have going', 'Have go'], correct: 1, explanation: '"Have gone" is the correct Present Perfect form for I/you/we/they.' },
                    { q: 'What is the correct question for "Has she eaten?"?', options: ['Has she eaten?', 'Has she ate?', 'Has she eat?', 'Has she eating?'], correct: 0, explanation: '"Has she eaten?" is the correct Present Perfect question.' },
                    { q: 'What is the correct sentence for an experience?', options: ['I have never tried sushi.', 'I never tried sushi.', 'I don\'t try sushi.', 'I will never try sushi.'], correct: 0, explanation: 'Present Perfect is used with "never" for experiences.' }
                ]
            },
            {
                id: 'g8c5',
                title: 'Combining Past and Perfect',
                subtitle: 'Practice combining Simple Past and Present Perfect',
                questions: [
                    { q: 'What is the difference between Simple Past and Present Perfect?', options: ['Past is for finished actions, Perfect is for actions with present results', 'Past is for present actions, Perfect is for past actions', 'They are the same', 'Both are for future actions'], correct: 0, explanation: 'Simple Past is for finished actions, Present Perfect is for actions with present results.' },
                    { q: 'What is the correct sentence for a specific time in the past?', options: ['I went to Bali in 2020.', 'I have gone to Bali.', 'I go to Bali.', 'I will go to Bali.'], correct: 0, explanation: 'Simple Past is used with specific times like "in 2020."' },
                    { q: 'What is the correct sentence for an experience with no specific time?', options: ['I have been to Bali.', 'I went to Bali.', 'I go to Bali.', 'I will go to Bali.'], correct: 0, explanation: 'Present Perfect is used for experiences with no specific time.' },
                    { q: 'What is the correct sentence for a past action?', options: ['I saw the movie yesterday.', 'I have seen the movie.', 'I see the movie.', 'I will see the movie.'], correct: 0, explanation: 'Simple Past is used for past actions with a specific time.' },
                    { q: 'What is the correct sentence for an experience?', options: ['I have seen the movie.', 'I saw the movie yesterday.', 'I see the movie.', 'I will see the movie.'], correct: 0, explanation: 'Present Perfect is used for experiences with no specific time.' },
                    { q: 'What is the correct sentence with "since"?', options: ['I have lived here since 2020.', 'I lived here since 2020.', 'I live here since 2020.', 'I will live here since 2020.'], correct: 0, explanation: 'Present Perfect is used with "since."' },
                    { q: 'What is the correct sentence with "for"?', options: ['I have lived here for 5 years.', 'I lived here for 5 years.', 'I live here for 5 years.', 'I will live here for 5 years.'], correct: 0, explanation: 'Present Perfect is used with "for."' },
                    { q: 'What is the correct question for a past action?', options: ['Did you go to the party?', 'Have you gone to the party?', 'Do you go to the party?', 'Will you go to the party?'], correct: 0, explanation: 'Simple Past is used for past actions with a specific time.' },
                    { q: 'What is the correct question for an experience?', options: ['Have you ever been to Bali?', 'Did you go to Bali?', 'Do you go to Bali?', 'Will you go to Bali?'], correct: 0, explanation: 'Present Perfect is used for experiences with "ever."' },
                    { q: 'What is the correct sentence for a past event?', options: ['I started learning English in 2020.', 'I have started learning English.', 'I start learning English.', 'I will start learning English.'], correct: 0, explanation: 'Simple Past is used for past events with a specific time.' },
                    { q: 'What is the correct sentence for a present result?', options: ['I have lost my key.', 'I lost my key.', 'I lose my key.', 'I will lose my key.'], correct: 0, explanation: 'Present Perfect is used for past actions with present results.' },
                    { q: 'What is the correct sentence with "already"?', options: ['I have already finished my homework.', 'I already finished my homework.', 'I finish my homework.', 'I will finish my homework.'], correct: 0, explanation: 'Present Perfect is used with "already."' },
                    { q: 'What is the correct sentence with "yet"?', options: ['I haven\'t finished my homework yet.', 'I didn\'t finish my homework yet.', 'I don\'t finish my homework yet.', 'I won\'t finish my homework yet.'], correct: 0, explanation: 'Present Perfect is used with "yet."' },
                    { q: 'What is the correct sentence for a past event with a specific time?', options: ['I went to Japan in 2022.', 'I have gone to Japan.', 'I go to Japan.', 'I will go to Japan.'], correct: 0, explanation: 'Simple Past is used with specific times.' },
                    { q: 'What is the correct sentence for a past event with no specific time?', options: ['I have visited Japan.', 'I visited Japan in 2022.', 'I visit Japan.', 'I will visit Japan.'], correct: 0, explanation: 'Present Perfect is used for experiences with no specific time.' }
                ]
            },
            {
                id: 'g8c6',
                title: 'Combining All Tenses',
                subtitle: 'Practice combining Past, Present, and Future',
                questions: [
                    { q: 'What is the correct sentence for a past action?', options: ['I went to school.', 'I go to school.', 'I will go to school.', 'I am going to school.'], correct: 0, explanation: '"Went" is the past tense.' },
                    { q: 'What is the correct sentence for a present action?', options: ['I went to school.', 'I go to school.', 'I will go to school.', 'I am going to school.'], correct: 1, explanation: '"Go" is the present tense.' },
                    { q: 'What is the correct sentence for a future action?', options: ['I went to school.', 'I go to school.', 'I will go to school.', 'I am going to school.'], correct: 2, explanation: '"Will go" is the future tense.' },
                    { q: 'What is the correct sentence for a past experience?', options: ['I have been to Bali.', 'I went to Bali.', 'I go to Bali.', 'I will go to Bali.'], correct: 0, explanation: '"Have been" is Present Perfect for experiences.' },
                    { q: 'What is the correct sentence for a past event with a specific time?', options: ['I visited Bali in 2022.', 'I have visited Bali.', 'I visit Bali.', 'I will visit Bali.'], correct: 0, explanation: 'Simple Past is used with specific times.' },
                    { q: 'What is the correct sentence for a current state?', options: ['I am a student.', 'I was a student.', 'I have been a student.', 'I will be a student.'], correct: 0, explanation: '"Am" is the present tense.' },
                    { q: 'What is the correct sentence for a past state?', options: ['I am a student.', 'I was a student.', 'I have been a student.', 'I will be a student.'], correct: 1, explanation: '"Was" is the past tense.' },
                    { q: 'What is the correct sentence for a future state?', options: ['I am a student.', 'I was a student.', 'I have been a student.', 'I will be a student.'], correct: 3, explanation: '"Will be" is the future tense.' },
                    { q: 'What is the correct sentence with "since"?', options: ['I have studied here since 2020.', 'I studied here since 2020.', 'I study here since 2020.', 'I will study here since 2020.'], correct: 0, explanation: 'Present Perfect is used with "since."' },
                    { q: 'What is the correct sentence with "for"?', options: ['I have studied here for 5 years.', 'I studied here for 5 years.', 'I study here for 5 years.', 'I will study here for 5 years.'], correct: 0, explanation: 'Present Perfect is used with "for."' },
                    { q: 'What is the correct sentence for a past action that has present relevance?', options: ['I have lost my key.', 'I lost my key.', 'I lose my key.', 'I will lose my key.'], correct: 0, explanation: 'Present Perfect is used for past actions with present results.' },
                    { q: 'What is the correct sentence for a past action with no present relevance?', options: ['I have lost my key.', 'I lost my key yesterday.', 'I lose my key.', 'I will lose my key.'], correct: 1, explanation: 'Simple Past is used for past actions with no present relevance.' },
                    { q: 'What is the correct sentence for a future plan?', options: ['I am going to study.', 'I will study.', 'I study.', 'I studied.'], correct: 0, explanation: '"Going to" is used for future plans.' },
                    { q: 'What is the correct sentence for a future decision?', options: ['I am going to study.', 'I will study.', 'I study.', 'I studied.'], correct: 1, explanation: '"Will" is used for future decisions.' },
                    { q: 'What is the correct sentence with "already"?', options: ['I have already finished.', 'I already finished.', 'I finish.', 'I will finish.'], correct: 0, explanation: 'Present Perfect is used with "already."' }
                ]
            }
        ]
    }
};
