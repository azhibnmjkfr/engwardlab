// ============================================================
// ENGWARD LAB — QUIZ DATA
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
                title: 'Nouns Around Me',
                subtitle: 'Identify nouns in sentences',
                questions: [
                    { q: 'Which word is a noun?', options: ['run', 'book', 'beautiful', 'quickly'], correct: 1, explanation: '"Book" is a thing — a noun.' },
                    { q: 'Which is a person?', options: ['tree', 'school', 'teacher', 'book'], correct: 2, explanation: '"Teacher" is a person.' },
                    { q: 'Find the noun: "The cat is cute."', options: ['cat', 'cute', 'the', 'is'], correct: 0, explanation: '"Cat" is an animal — a noun.' },
                    { q: 'Which is a place?', options: ['table', 'teacher', 'school', 'book'], correct: 2, explanation: '"School" is a place.' },
                    { q: 'Find the noun: "I love my dog."', options: ['I', 'love', 'dog', 'my'], correct: 2, explanation: '"Dog" is an animal — a noun.' },
                    { q: 'Which is NOT a noun?', options: ['pencil', 'happiness', 'run', 'book'], correct: 2, explanation: '"Run" is a verb, not a noun.' },
                    { q: 'Find the noun: "My mother is kind."', options: ['mother', 'kind', 'my', 'is'], correct: 0, explanation: '"Mother" is a person — a noun.' },
                    { q: 'Which is a thing?', options: ['doctor', 'hospital', 'stethoscope', 'patient'], correct: 2, explanation: '"Stethoscope" is a thing.' },
                    { q: 'Find the noun: "The book is on the table."', options: ['book', 'on', 'the', 'is'], correct: 0, explanation: '"Book" is a thing — a noun.' },
                    { q: 'Which is a noun?', options: ['quickly', 'beautiful', 'student', 'run'], correct: 2, explanation: '"Student" is a person — a noun.' },
                    { q: 'Find the noun: "My sister is a doctor."', options: ['sister', 'is', 'a', 'doctor', 'sister and doctor'], correct: 4, explanation: 'Both "sister" and "doctor" are nouns.' },
                    { q: 'Which is a noun?', options: ['eat', 'sleep', 'book', 'run'], correct: 2, explanation: '"Book" is a thing — a noun.' },
                    { q: 'Find the noun: "The dog is sleeping."', options: ['dog', 'sleeping', 'is', 'the'], correct: 0, explanation: '"Dog" is an animal — a noun.' },
                    { q: 'Which is NOT a noun?', options: ['school', 'teacher', 'run', 'student'], correct: 2, explanation: '"Run" is a verb, not a noun.' },
                    { q: 'Find the noun: "I see a bird."', options: ['I', 'see', 'bird', 'a'], correct: 2, explanation: '"Bird" is an animal — a noun.' }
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
                title: 'Nouns Around Me',
                subtitle: 'Identifying nouns in sentences',
                questions: [
                    { q: 'Which word is a <strong>noun</strong>?', options: ['run', 'book', 'beautiful', 'quickly'], correct: 1, explanation: '"Book" is a noun — a thing.' },
                    { q: 'Which is a <strong>proper noun</strong>?', options: ['city', 'Jakarta', 'teacher', 'school'], correct: 1, explanation: '"Jakarta" is a specific name.' },
                    { q: 'Find the noun: "The cat is cute."', options: ['cat', 'cute', 'the', 'is'], correct: 0, explanation: '"Cat" is a noun.' },
                    { q: 'Which is a <strong>common noun</strong>?', options: ['Rina', 'SMP 1', 'teacher', 'Jakarta'], correct: 2, explanation: '"Teacher" is a general name.' },
                    { q: 'Find the noun: "My mother is kind."', options: ['mother', 'kind', 'my', 'is'], correct: 0, explanation: '"Mother" is a noun.' },
                    { q: 'Which is NOT a noun?', options: ['happiness', 'school', 'quickly', 'book'], correct: 2, explanation: '"Quickly" is an adverb.' },
                    { q: 'Find the noun: "The dog is sleeping."', options: ['dog', 'sleeping', 'is', 'the'], correct: 0, explanation: '"Dog" is a noun.' },
                    { q: 'Which is a <strong>proper noun</strong>?', options: ['girl', 'river', 'Andi', 'mountain'], correct: 2, explanation: '"Andi" is a specific name.' },
                    { q: 'Find the noun: "I see a bird."', options: ['I', 'see', 'bird', 'a'], correct: 2, explanation: '"Bird" is a noun.' },
                    { q: 'Which is a <strong>common noun</strong>?', options: ['Ahmad', 'Jakarta', 'school', 'SMP 1'], correct: 2, explanation: '"School" is a general name.' },
                    { q: 'Find the noun: "The book is on the table."', options: ['book', 'on', 'table', 'book and table'], correct: 3, explanation: 'Both "book" and "table" are nouns.' },
                    { q: 'Which is NOT a noun?', options: ['teacher', 'school', 'run', 'student'], correct: 2, explanation: '"Run" is a verb.' },
                    { q: 'Find the noun: "My sister is a doctor."', options: ['sister', 'doctor', 'sister and doctor', 'is'], correct: 2, explanation: 'Both "sister" and "doctor" are nouns.' },
                    { q: 'Which is a noun?', options: ['eat', 'sleep', 'book', 'run'], correct: 2, explanation: '"Book" is a noun.' },
                    { q: 'Find the noun: "The car is fast."', options: ['car', 'fast', 'the', 'is'], correct: 0, explanation: '"Car" is a noun.' }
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
                title: 'Nouns, Pronouns, and Verbs',
                subtitle: 'Comprehensive review',
                questions: [
                    { q: 'Which word is a <strong>noun</strong>?', options: ['quickly', 'apple', 'beautiful', 'run'], correct: 1, explanation: '"Apple" is a noun — a thing.' },
                    { q: 'Which word is a <strong>verb</strong>?', options: ['book', 'jump', 'happiness', 'table'], correct: 1, explanation: '"Jump" is an action verb.' },
                    { q: 'Which word is a <strong>pronoun</strong>?', options: ['John', 'she', 'beautiful', 'book'], correct: 1, explanation: '"She" is a pronoun.' },
                    { q: 'Find the verb: "They <u>eat</u> lunch."', options: ['They', 'eat', 'lunch', 'the'], correct: 1, explanation: '"Eat" is the action verb.' },
                    { q: 'Find the pronoun: "We are going."', options: ['We', 'are', 'going', 'to'], correct: 0, explanation: '"We" is a pronoun.' },
                    { q: 'Which is NOT a verb?', options: ['run', 'walk', 'book', 'sing'], correct: 2, explanation: '"Book" is a noun, not a verb.' },
                    { q: 'Find the noun: "She is a teacher."', options: ['She', 'is', 'teacher', 'a'], correct: 2, explanation: '"Teacher" is a noun.' },
                    { q: 'Which is a pronoun?', options: ['Andi', 'he', 'book', 'run'], correct: 1, explanation: '"He" is a pronoun.' },
                    { q: 'Find the verb: "I <u>wrote</u> a letter."', options: ['I', 'wrote', 'letter', 'a'], correct: 1, explanation: '"Wrote" is the verb.' },
                    { q: 'Which is a noun?', options: ['beautiful', 'happiness', 'quickly', 'very'], correct: 1, explanation: '"Happiness" is a noun (abstract).' },
                    { q: 'Find the pronoun: "She gave me a gift."', options: ['She', 'gave', 'gift', 'a', 'She and me'], correct: 4, explanation: 'Both "She" and "me" are pronouns.' },
                    { q: 'Which is NOT a noun?', options: ['school', 'teacher', 'run', 'book'], correct: 2, explanation: '"Run" is a verb.' },
                    { q: 'Find the verb: "The cat sleeps."', options: ['cat', 'sleeps', 'the', 'cat and sleeps'], correct: 1, explanation: '"Sleeps" is the verb.' },
                    { q: 'Which is a pronoun?', options: ['book', 'she', 'run', 'teacher'], correct: 1, explanation: '"She" is a pronoun.' },
                    { q: 'Find the noun: "My mother is kind."', options: ['mother', 'kind', 'my', 'is'], correct: 0, explanation: '"Mother" is a noun.' }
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
                title: 'I Am and I Was',
                subtitle: 'To Be — Present and Past',
                questions: [
                    { q: 'I ___ a student now.', options: ['am', 'is', 'are', 'was'], correct: 0, explanation: 'Use "am" with "I" for present.' },
                    { q: 'I ___ tired yesterday.', options: ['am', 'is', 'are', 'was'], correct: 3, explanation: 'Use "was" with "I" for past.' },
                    { q: 'She ___ a teacher.', options: ['am', 'is', 'are', 'was'], correct: 1, explanation: 'Use "is" with "she" for present.' },
                    { q: 'We ___ happy last week.', options: ['are', 'is', 'was', 'were'], correct: 3, explanation: 'Use "were" with "we" for past.' },
                    { q: 'They ___ at home now.', options: ['am', 'is', 'are', 'was'], correct: 2, explanation: 'Use "are" with "they" for present.' },
                    { q: 'He ___ a child before.', options: ['am', 'is', 'are', 'was'], correct: 3, explanation: 'Use "was" with "he" for past.' },
                    { q: 'You ___ very kind today.', options: ['am', 'is', 'are', 'was'], correct: 2, explanation: 'Use "are" with "you" for present.' },
                    { q: 'I ___ a student last year.', options: ['am', 'is', 'are', 'was'], correct: 3, explanation: 'Use "was" with "I" for past.' },
                    { q: 'She ___ happy yesterday.', options: ['am', 'is', 'are', 'was'], correct: 3, explanation: 'Use "was" with "she" for past.' },
                    { q: 'We ___ in Jakarta now.', options: ['am', 'is', 'are', 'was'], correct: 2, explanation: 'Use "are" with "we" for present.' },
                    { q: 'They ___ tired after the game.', options: ['am', 'is', 'are', 'was', 'were'], correct: 4, explanation: 'Use "were" with "they" for past.' },
                    { q: 'He ___ a doctor now.', options: ['am', 'is', 'are', 'was'], correct: 1, explanation: 'Use "is" with "he" for present.' },
                    { q: 'I ___ hungry this morning.', options: ['am', 'is', 'are', 'was'], correct: 3, explanation: 'Use "was" with "I" for past.' },
                    { q: 'You ___ my best friend.', options: ['am', 'is', 'are', 'was'], correct: 2, explanation: 'Use "are" with "you" for present.' },
                    { q: 'She ___ a student last year.', options: ['am', 'is', 'are', 'was'], correct: 3, explanation: 'Use "was" with "she" for past.' }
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
                title: 'I Am a Student (Articles)',
                subtitle: 'a / an / the — Definite and Indefinite Articles',
                questions: [
                    { q: '___ book is on the table.', options: ['a', 'an', 'the'], correct: 0, explanation: '"Book" starts with consonant sound → use "a".' },
                    { q: 'She is ___ engineer.', options: ['a', 'an', 'the'], correct: 1, explanation: '"Engineer" starts with vowel sound → use "an".' },
                    { q: '___ sun is bright.', options: ['a', 'an', 'the'], correct: 2, explanation: '"Sun" is unique and known → use "the".' },
                    { q: 'I need ___ new book.', options: ['a', 'an', 'the'], correct: 0, explanation: '"New book" is general → use "a".' },
                    { q: 'She is ___ honest person.', options: ['a', 'an', 'the'], correct: 1, explanation: '"Honest" sounds like vowel sound → use "an".' },
                    { q: '___ Earth is our home.', options: ['a', 'an', 'the'], correct: 2, explanation: '"Earth" is unique → use "the".' },
                    { q: 'I want to be ___ doctor.', options: ['a', 'an', 'the'], correct: 0, explanation: 'Profession, general → use "a".' },
                    { q: '___ apple a day keeps the doctor away.', options: ['a', 'an', 'the'], correct: 1, explanation: '"Apple" starts with vowel → use "an".' },
                    { q: 'Look at ___ moon!', options: ['a', 'an', 'the'], correct: 2, explanation: '"Moon" is unique → use "the".' },
                    { q: 'I saw ___ elephant at the zoo.', options: ['a', 'an', 'the'], correct: 1, explanation: '"Elephant" starts with vowel → use "an".' },
                    { q: 'This is ___ book I told you about.', options: ['a', 'an', 'the'], correct: 2, explanation: 'Already mentioned → use "the".' },
                    { q: 'She bought ___ new car.', options: ['a', 'an', 'the'], correct: 0, explanation: 'General, first mention → use "a".' },
                    { q: '___ orange is rich in vitamin C.', options: ['a', 'an', 'the'], correct: 1, explanation: '"Orange" starts with vowel → use "an".' },
                    { q: 'He is ___ best student in class.', options: ['a', 'an', 'the'], correct: 2, explanation: '"Best" is specific/superlative → use "the".' },
                    { q: 'I ate ___ banana for breakfast.', options: ['a', 'an', 'the'], correct: 0, explanation: '"Banana" starts with consonant → use "a".' }
                ]
            }
        ]
    }
};