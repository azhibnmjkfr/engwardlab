// ============================================================
// ENGWARD LAB — BOARD DATA (FULL VERSION)
// ============================================================

const boardsData = {
    // ============================================================
    // GRADE 4
    // ============================================================
    grade4: {
        label: 'Grade 4',
        chapters: [
            // ============================================================
            // GRADE 4 - CHAPTER 1: Self-Introduction and Greetings
            // ============================================================
            {
                id: 'g4c1',
                title: 'Self-Introduction and Greetings',
                subtitle: 'Learn to introduce yourself and greet others',
                slides: [
                    {
                        title: 'Greetings in English',
                        content: `
                            <p>There are many ways to greet someone in English. The greeting you use depends on the time of day.</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Good Morning</div><div class="lbl">Use from sunrise until 12 PM</div></div>
                                <div class="item"><div class="big">Good Afternoon</div><div class="lbl">Use from 12 PM until 6 PM</div></div>
                                <div class="item"><div class="big">Good Evening</div><div class="lbl">Use from 6 PM until bedtime</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong> <span class="hl">Good morning, teacher!</span> <span class="hl">Good afternoon, friends!</span>
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Always say "Good night" when you are going to sleep, not when you meet someone at night.
                            </div>
                        `
                    },
                    {
                        title: 'Asking How Someone Is',
                        content: `
                            <p>After greeting someone, we often ask how they are. Here are some common questions and responses:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">How are you?</div><div class="lbl">I am fine, thank you.</div></div>
                                <div class="item"><div class="big">How is she?</div><div class="lbl">She is very well.</div></div>
                                <div class="item"><div class="big">How are they?</div><div class="lbl">They are doing great.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>More responses:</strong> I am <span class="hl">good</span>. I am <span class="hl">great</span>. I am <span class="hl">okay</span>. I am <span class="hl">tired</span>.
                            </div>
                            <div class="rule-box">
                                <strong>Tip:</strong> It is polite to ask "How are you?" back when someone asks you first.
                            </div>
                        `
                    },
                    {
                        title: 'Self-Introduction',
                        content: `
                            <p>When you meet someone new, you introduce yourself. Here are the key things to say:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Name</div><div class="lbl">My name is...</div></div>
                                <div class="item"><div class="big">Age</div><div class="lbl">I am ... years old.</div></div>
                                <div class="item"><div class="big">Origin</div><div class="lbl">I am from ...</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Example:</strong> <span class="hl">Hello! My name is Rina. I am 10 years old. I am from Jakarta.</span>
                            </div>
                            <div class="rule-box">
                                <strong>Note:</strong> When introducing yourself, smile and speak clearly. This makes a good first impression.
                            </div>
                        `
                    },
                    {
                        title: 'Practice Dialog',
                        content: `
                            <p>Here is a simple conversation between two people meeting for the first time:</p>
                            <div class="example-box">
                                <strong>Andi:</strong> <span class="hl">Good morning! My name is Andi. What is your name?</span><br>
                                <strong>Siti:</strong> <span class="hl">Good morning, Andi. My name is Siti.</span><br>
                                <strong>Andi:</strong> <span class="hl">How are you, Siti?</span><br>
                                <strong>Siti:</strong> <span class="hl">I am fine, thank you. And you?</span><br>
                                <strong>Andi:</strong> <span class="hl">I am great. Nice to meet you!</span><br>
                                <strong>Siti:</strong> <span class="hl">Nice to meet you too, Andi.</span>
                            </div>
                            <div class="rule-box">
                                <strong>Key phrase:</strong> "Nice to meet you" is used when you meet someone for the first time. The response is "Nice to meet you too."
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words and phrases from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word/Phrase</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Hello</strong></span><span>Salam / Halo</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Good morning</strong></span><span>Selamat pagi</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>How are you?</strong></span><span>Apa kabar?</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>I am fine</strong></span><span>Saya baik-baik saja</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>My name is</strong></span><span>Nama saya</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Nice to meet you</strong></span><span>Senang bertemu denganmu</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 4 - CHAPTER 2: Objects Around Me (School Bag)
            // ============================================================
            {
                id: 'g4c2',
                title: 'Objects Around Me (School Bag)',
                subtitle: 'Learn the names of objects in your school bag',
                slides: [
                    {
                        title: 'What is in Your School Bag?',
                        content: `
                            <p>Your school bag contains many objects that you use every day. Let's learn their names in English.</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Book</div><div class="lbl">A set of pages with information</div></div>
                                <div class="item"><div class="big">Pencil</div><div class="lbl">A tool for writing or drawing</div></div>
                                <div class="item"><div class="big">Pen</div><div class="lbl">A tool for writing with ink</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong> I have a <span class="hl">book</span> in my bag. My <span class="hl">pencil</span> is new.
                            </div>
                        `
                    },
                    {
                        title: 'More School Objects',
                        content: `
                            <p>Here are more objects you might find in your school bag:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Ruler</div><div class="lbl">Used to measure or draw straight lines</div></div>
                                <div class="item"><div class="big">Eraser</div><div class="lbl">Used to remove pencil marks</div></div>
                                <div class="item"><div class="big">Sharpener</div><div class="lbl">Used to make pencils sharp</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Notebook</div><div class="lbl">A book with blank pages for writing</div></div>
                                <div class="item"><div class="big">Crayon</div><div class="lbl">A colored stick for drawing</div></div>
                                <div class="item"><div class="big">Scissors</div><div class="lbl">A tool for cutting paper</div></div>
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Always keep your school bag organized so you can find your objects easily.
                            </div>
                        `
                    },
                    {
                        title: 'Using "There is" and "There are"',
                        content: `
                            <p>We use "There is" for one object and "There are" for more than one object.</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">There is</div><div class="lbl">For one object</div></div>
                                <div class="item"><div class="big">There are</div><div class="lbl">For more than one object</div></div>
                                <div class="item"><div class="big">Examples</div><div class="lbl">There is a book. There are two pencils.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <span class="hl">There is</span> a pen in my bag.<br>
                                <span class="hl">There are</span> three books in my bag.<br>
                                <span class="hl">There is</span> an eraser in my pencil case.
                            </div>
                            <div class="rule-box">
                                <strong>Tip:</strong> Use "There is" with singular nouns and "There are" with plural nouns.
                            </div>
                        `
                    },
                    {
                        title: 'Practice Sentences',
                        content: `
                            <p>Let's practice describing what is in your school bag:</p>
                            <div class="example-box">
                                <strong>My School Bag</strong><br>
                                <span class="hl">There are</span> five books in my bag.<br>
                                <span class="hl">There is</span> a pencil case with many pens.<br>
                                <span class="hl">There are</span> three notebooks for my subjects.<br>
                                <span class="hl">There is</span> a ruler and an eraser too.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Try describing your own school bag using "There is" and "There are".
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Book</strong></span><span>Buku</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Pencil</strong></span><span>Pensil</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Pen</strong></span><span>Pulpen</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Ruler</strong></span><span>Penggaris</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Eraser</strong></span><span>Penghapus</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Notebook</strong></span><span>Buku catatan</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 4 - CHAPTER 3: Family Members
            // ============================================================
            {
                id: 'g4c3',
                title: 'Family Members',
                subtitle: 'Learn the names of your family members',
                slides: [
                    {
                        title: 'Immediate Family',
                        content: `
                            <p>Your immediate family consists of the people who live with you or are your closest relatives. Here are their names:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Mother</div><div class="lbl">Your female parent</div></div>
                                <div class="item"><div class="big">Father</div><div class="lbl">Your male parent</div></div>
                                <div class="item"><div class="big">Sister</div><div class="lbl">A female sibling</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Brother</div><div class="lbl">A male sibling</div></div>
                                <div class="item"><div class="big">Baby</div><div class="lbl">A very young child</div></div>
                                <div class="item"><div class="big">Grandma</div><div class="lbl">Your mother's or father's mother</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong> My <span class="hl">mother</span> is a teacher. My <span class="hl">father</span> is a doctor. I have one <span class="hl">sister</span>.
                            </div>
                        `
                    },
                    {
                        title: 'Extended Family',
                        content: `
                            <p>Your extended family includes relatives beyond your immediate family:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Grandfather</div><div class="lbl">Your mother's or father's father</div></div>
                                <div class="item"><div class="big">Grandmother</div><div class="lbl">Your mother's or father's mother</div></div>
                                <div class="item"><div class="big">Uncle</div><div class="lbl">Your mother's or father's brother</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Aunt</div><div class="lbl">Your mother's or father's sister</div></div>
                                <div class="item"><div class="big">Cousin</div><div class="lbl">Your uncle's or aunt's child</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Example:</strong> My <span class="hl">grandmother</span> lives in Bandung. I have two <span class="hl">cousins</span>.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Your mother's sister is your <strong>aunt</strong>. Your father's brother is your <strong>uncle</strong>.
                            </div>
                        `
                    },
                    {
                        title: 'Talking About Family',
                        content: `
                            <p>Here are some useful sentences to talk about your family:</p>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I have a <span class="hl">big</span> family.<br>
                                My <span class="hl">mother</span> is kind.<br>
                                My <span class="hl">father</span> is strong.<br>
                                I love my <span class="hl">family</span>.<br>
                                We are a <span class="hl">happy</span> family.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Describe your family using the words you have learned.
                            </div>
                        `
                    },
                    {
                        title: 'Practice Sentences',
                        content: `
                            <p>Let's practice making sentences about family members:</p>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <span class="hl">My mother</span> is a teacher.<br>
                                <span class="hl">My father</span> works in an office.<br>
                                <span class="hl">My sister</span> is a student.<br>
                                <span class="hl">My brother</span> plays football.<br>
                                <span class="hl">My grandmother</span> is old but active.
                            </div>
                            <div class="rule-box">
                                <strong>Tip:</strong> Use "is" with one person and "are" with more than one person. Example: My parents <strong>are</strong> kind.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Mother</strong></span><span>Ibu</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Father</strong></span><span>Ayah</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Sister</strong></span><span>Saudara perempuan</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Brother</strong></span><span>Saudara laki-laki</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Grandmother</strong></span><span>Nenek</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Grandfather</strong></span><span>Kakek</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 4 - CHAPTER 4: Feelings and Physical Conditions
            // ============================================================
            {
                id: 'g4c4',
                title: 'Feelings and Physical Conditions',
                subtitle: 'Learn to express how you feel and describe physical states',
                slides: [
                    {
                        title: 'Feelings - How Do You Feel?',
                        content: `
                            <p>Feelings describe your emotions. Here are some common feelings:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Happy</div><div class="lbl">Feeling good and joyful</div></div>
                                <div class="item"><div class="big">Sad</div><div class="lbl">Feeling unhappy</div></div>
                                <div class="item"><div class="big">Angry</div><div class="lbl">Feeling upset or mad</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Tired</div><div class="lbl">Feeling sleepy or exhausted</div></div>
                                <div class="item"><div class="big">Hungry</div><div class="lbl">Feeling the need to eat</div></div>
                                <div class="item"><div class="big">Thirsty</div><div class="lbl">Feeling the need to drink</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong> I am <span class="hl">happy</span> today. She is <span class="hl">sad</span>. They are <span class="hl">tired</span>.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Use "am" with "I", "is" with "he/she/it", and "are" with "you/we/they".
                            </div>
                        `
                    },
                    {
                        title: 'More Feelings and Conditions',
                        content: `
                            <p>Here are additional ways to describe how you feel:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Sick</div><div class="lbl">Feeling unwell or ill</div></div>
                                <div class="item"><div class="big">Bored</div><div class="lbl">Feeling uninterested</div></div>
                                <div class="item"><div class="big">Excited</div><div class="lbl">Feeling very happy and eager</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Scared</div><div class="lbl">Feeling afraid</div></div>
                                <div class="item"><div class="big">Hot</div><div class="lbl">Feeling warm</div></div>
                                <div class="item"><div class="big">Cold</div><div class="lbl">Feeling chilly</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong> I am <span class="hl">excited</span> about the party. She is <span class="hl">sick</span> today.
                            </div>
                        `
                    },
                    {
                        title: 'Asking About Feelings',
                        content: `
                            <p>It is polite to ask others how they are feeling. Here are some questions and responses:</p>
                            <div class="example-box">
                                <strong>Question:</strong> How do you feel?<br>
                                <strong>Response:</strong> I feel <span class="hl">happy</span>.<br><br>
                                <strong>Question:</strong> Are you okay?<br>
                                <strong>Response:</strong> No, I am <span class="hl">sick</span>.<br><br>
                                <strong>Question:</strong> What is wrong?<br>
                                <strong>Response:</strong> I am <span class="hl">tired</span>.
                            </div>
                            <div class="rule-box">
                                <strong>Tip:</strong> Always show care when someone says they are feeling sad or sick.
                            </div>
                        `
                    },
                    {
                        title: 'Physical Conditions',
                        content: `
                            <p>Physical conditions describe your body's state. Here are some common ones:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Healthy</div><div class="lbl">In good health</div></div>
                                <div class="item"><div class="big">Strong</div><div class="lbl">Having physical power</div></div>
                                <div class="item"><div class="big">Weak</div><div class="lbl">Lacking physical strength</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Fast</div><div class="lbl">Able to move quickly</div></div>
                                <div class="item"><div class="big">Slow</div><div class="lbl">Moving at a low speed</div></div>
                                <div class="item"><div class="big">Big</div><div class="lbl">Large in size</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong> I am <span class="hl">healthy</span> because I eat well. He is <span class="hl">strong</span>.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Describe your physical condition using the words you have learned.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Happy</strong></span><span>Senang</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Sad</strong></span><span>Sedih</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Tired</strong></span><span>Lelah</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Hungry</strong></span><span>Lapar</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Thirsty</strong></span><span>Haus</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Excited</strong></span><span>Bersemangat</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 4 - CHAPTER 5: Food and Drink Preferences
            // ============================================================
            {
                id: 'g4c5',
                title: 'Food and Drink Preferences',
                subtitle: 'Learn to talk about foods and drinks you like',
                slides: [
                    {
                        title: 'Common Foods',
                        content: `
                            <p>Here are some common foods you might like or dislike:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Rice</div><div class="lbl">A staple food eaten with many dishes</div></div>
                                <div class="item"><div class="big">Bread</div><div class="lbl">A baked food made from flour</div></div>
                                <div class="item"><div class="big">Noodle</div><div class="lbl">A long thin strip of pasta</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Chicken</div><div class="lbl">A type of meat from a bird</div></div>
                                <div class="item"><div class="big">Fish</div><div class="lbl">An animal that lives in water</div></div>
                                <div class="item"><div class="big">Egg</div><div class="lbl">A food from birds, often fried or boiled</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong> I like <span class="hl">rice</span>. She eats <span class="hl">bread</span> for breakfast.
                            </div>
                        `
                    },
                    {
                        title: 'Fruits and Vegetables',
                        content: `
                            <p>Fruits and vegetables are healthy foods. Here are some common ones:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Apple</div><div class="lbl">A red or green fruit</div></div>
                                <div class="item"><div class="big">Banana</div><div class="lbl">A yellow fruit</div></div>
                                <div class="item"><div class="big">Orange</div><div class="lbl">A round orange fruit</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Carrot</div><div class="lbl">An orange vegetable</div></div>
                                <div class="item"><div class="big">Cabbage</div><div class="lbl">A green leafy vegetable</div></div>
                                <div class="item"><div class="big">Potato</div><div class="lbl">A brown root vegetable</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong> I like to eat <span class="hl">apples</span>. My mother cooks <span class="hl">potatoes</span>.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> "Fruit" and "vegetable" are both nouns. Vegetables are usually savory, fruits are usually sweet.
                            </div>
                        `
                    },
                    {
                        title: 'Common Drinks',
                        content: `
                            <p>Here are some common drinks:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Water</div><div class="lbl">A clear liquid that we drink</div></div>
                                <div class="item"><div class="big">Milk</div><div class="lbl">A white drink from cows or plants</div></div>
                                <div class="item"><div class="big">Tea</div><div class="lbl">A hot drink made from leaves</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Coffee</div><div class="lbl">A hot drink made from beans</div></div>
                                <div class="item"><div class="big">Juice</div><div class="lbl">A liquid made from fruits</div></div>
                                <div class="item"><div class="big">Soda</div><div class="lbl">A sweet fizzy drink</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong> I drink <span class="hl">water</span> every day. She likes <span class="hl">juice</span>.
                            </div>
                        `
                    },
                    {
                        title: 'Expressing Likes and Dislikes',
                        content: `
                            <p>Use "like" or "don't like" to express your preferences:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Like</div><div class="lbl">To enjoy something</div></div>
                                <div class="item"><div class="big">Don't like</div><div class="lbl">To not enjoy something</div></div>
                                <div class="item"><div class="big">Love</div><div class="lbl">To really enjoy something</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I <span class="hl">like</span> rice.<br>
                                She <span class="hl">doesn't like</span> fish.<br>
                                He <span class="hl">loves</span> bread.<br>
                                They <span class="hl">like</span> juice.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> For he/she/it, use "likes" and "doesn't like". For I/you/we/they, use "like" and "don't like".
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Rice</strong></span><span>Nasi</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Bread</strong></span><span>Roti</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Apple</strong></span><span>Apel</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Water</strong></span><span>Air putih</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Juice</strong></span><span>Jus</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Like</strong></span><span>Suka</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 4 - CHAPTER 6: Daily Activities
            // ============================================================
            {
                id: 'g4c6',
                title: 'Daily Activities',
                subtitle: 'Learn to talk about what you do every day',
                slides: [
                    {
                        title: 'Morning Activities',
                        content: `
                            <p>Here are some activities you do in the morning:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Wake up</div><div class="lbl">To open your eyes and get up</div></div>
                                <div class="item"><div class="big">Get dressed</div><div class="lbl">To put on clothes</div></div>
                                <div class="item"><div class="big">Eat breakfast</div><div class="lbl">To have the morning meal</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Brush teeth</div><div class="lbl">To clean your teeth</div></div>
                                <div class="item"><div class="big">Go to school</div><div class="lbl">To travel to school</div></div>
                                <div class="item"><div class="big">Study</div><div class="lbl">To learn or review lessons</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong> I <span class="hl">wake up</span> at 6 AM. I <span class="hl">eat breakfast</span> at 7 AM.
                            </div>
                        `
                    },
                    {
                        title: 'Afternoon and Evening Activities',
                        content: `
                            <p>Here are some activities you do in the afternoon and evening:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Have lunch</div><div class="lbl">To eat the midday meal</div></div>
                                <div class="item"><div class="big">Play</div><div class="lbl">To do a fun activity</div></div>
                                <div class="item"><div class="big">Do homework</div><div class="lbl">To complete school assignments</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Have dinner</div><div class="lbl">To eat the evening meal</div></div>
                                <div class="item"><div class="big">Take a shower</div><div class="lbl">To wash your body</div></div>
                                <div class="item"><div class="big">Sleep</div><div class="lbl">To rest at night</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong> I <span class="hl">play</span> after school. I <span class="hl">do homework</span> in the evening.
                            </div>
                        `
                    },
                    {
                        title: 'Telling Time',
                        content: `
                            <p>Learning to tell time helps you describe when you do activities:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">6 AM</div><div class="lbl">Six o'clock in the morning</div></div>
                                <div class="item"><div class="big">12 PM</div><div class="lbl">Twelve o'clock at noon</div></div>
                                <div class="item"><div class="big">7 PM</div><div class="lbl">Seven o'clock in the evening</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I wake up at <span class="hl">6 AM</span>.<br>
                                I have lunch at <span class="hl">12 PM</span>.<br>
                                I sleep at <span class="hl">9 PM</span>.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> AM is for morning and PM is for afternoon and evening.
                            </div>
                        `
                    },
                    {
                        title: 'My Daily Routine',
                        content: `
                            <p>Let's see a complete daily routine:</p>
                            <div class="example-box">
                                <strong>My Daily Routine</strong><br>
                                <span class="hl">I wake up</span> at 5 AM.<br>
                                <span class="hl">I take a shower</span> at 5:30 AM.<br>
                                <span class="hl">I eat breakfast</span> at 6 AM.<br>
                                <span class="hl">I go to school</span> at 7 AM.<br>
                                <span class="hl">I have lunch</span> at 12 PM.<br>
                                <span class="hl">I go home</span> at 2 PM.<br>
                                <span class="hl">I do homework</span> at 3 PM.<br>
                                <span class="hl">I have dinner</span> at 6 PM.<br>
                                <span class="hl">I sleep</span> at 9 PM.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Write your own daily routine using the activities you have learned.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word/Phrase</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Wake up</strong></span><span>Bangun tidur</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Get dressed</strong></span><span>Berpakaian</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Eat breakfast</strong></span><span>Makan pagi</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Go to school</strong></span><span>Pergi ke sekolah</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Do homework</strong></span><span>Mengerjakan PR</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Sleep</strong></span><span>Tidur</span>
                                </div>
                            </div>
                        `
                    }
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
            // ============================================================
            // GRADE 5 - CHAPTER 1: Introducing Others
            // ============================================================
            {
                id: 'g5c1',
                title: 'Introducing Others',
                subtitle: 'Learn to introduce other people to someone else',
                slides: [
                    {
                        title: 'How to Introduce Others',
                        content: `
                            <p>When you introduce someone to another person, you use "This is" or "That is". Here are the ways:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">This is</div><div class="lbl">For someone who is near you</div></div>
                                <div class="item"><div class="big">That is</div><div class="lbl">For someone who is far from you</div></div>
                                <div class="item"><div class="big">Meet</div><div class="lbl">To introduce someone to another person</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <span class="hl">This is</span> my friend, Andi.<br>
                                <span class="hl">That is</span> my teacher, Mr. Budi.<br>
                                Please <span class="hl">meet</span> my sister, Siti.
                            </div>
                        `
                    },
                    {
                        title: 'Introducing Family Members',
                        content: `
                            <p>You can use these patterns to introduce family members:</p>
                            <div class="example-box">
                                <strong>Introducing Family Members</strong><br>
                                <span class="hl">This is</span> my mother.<br>
                                <span class="hl">This is</span> my father.<br>
                                <span class="hl">These are</span> my parents.<br>
                                <span class="hl">That is</span> my grandmother.<br>
                                <span class="hl">These are</span> my cousins.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Use "This is" for one person, "These are" for more than one person.
                            </div>
                        `
                    },
                    {
                        title: 'Introducing Friends and Classmates',
                        content: `
                            <p>Here are some ways to introduce friends and classmates:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">My friend</div><div class="lbl">Someone you like and spend time with</div></div>
                                <div class="item"><div class="big">My classmate</div><div class="lbl">Someone in the same class as you</div></div>
                                <div class="item"><div class="big">My neighbor</div><div class="lbl">Someone who lives near you</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <span class="hl">This is</span> my friend, Rina.<br>
                                <span class="hl">This is</span> my classmate, Doni.<br>
                                <span class="hl">This is</span> my neighbor, Mrs. Ani.
                            </div>
                            <div class="rule-box">
                                <strong>Tip:</strong> When introducing someone, always say their name clearly and mention their relationship to you.
                            </div>
                        `
                    },
                    {
                        title: 'Polite Introductions',
                        content: `
                            <p>It's important to be polite when introducing people. Here are some useful phrases:</p>
                            <div class="example-box">
                                <strong>Polite Phrases</strong><br>
                                <span class="hl">Please meet</span> my mother.<br>
                                <span class="hl">I would like you to meet</span> my teacher.<br>
                                <span class="hl">Allow me to introduce</span> my friend.<br>
                                <span class="hl">Nice to meet you</span> (response).
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Always say "Nice to meet you" when you are introduced to someone new.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word/Phrase</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Introduce</strong></span><span>Memperkenalkan</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Friend</strong></span><span>Teman</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Classmate</strong></span><span>Teman sekelas</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Neighbor</strong></span><span>Tetangga</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Nice to meet you</strong></span><span>Senang bertemu denganmu</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 5 - CHAPTER 2: Expressing Preferences
            // ============================================================
            {
                id: 'g5c2',
                title: 'Expressing Preferences',
                subtitle: 'Learn to say what you like and dislike',
                slides: [
                    {
                        title: 'Using "Like" and "Don\'t Like"',
                        content: `
                            <p>We use "like" to express what we enjoy and "don't like" to express what we don't enjoy:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Like</div><div class="lbl">To enjoy something</div></div>
                                <div class="item"><div class="big">Don't like</div><div class="lbl">To not enjoy something</div></div>
                                <div class="item"><div class="big">Love</div><div class="lbl">To enjoy something very much</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I <span class="hl">like</span> reading books.<br>
                                She <span class="hl">doesn't like</span> spicy food.<br>
                                He <span class="hl">loves</span> playing football.<br>
                                They <span class="hl">like</span> watching movies.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> For he/she/it, use "likes" and "doesn't like". For I/you/we/they, use "like" and "don't like".
                            </div>
                        `
                    },
                    {
                        title: 'Using "Prefer"',
                        content: `
                            <p>We use "prefer" when we like one thing more than another:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Prefer</div><div class="lbl">To like something more than something else</div></div>
                                <div class="item"><div class="big">Prefer to</div><div class="lbl">Used with verbs</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I <span class="hl">prefer</span> tea to coffee.<br>
                                She <span class="hl">prefers</span> reading to writing.<br>
                                He <span class="hl">prefers</span> to stay home.
                            </div>
                            <div class="rule-box">
                                <strong>Tip:</strong> Use "prefer A to B" when comparing two things. Use "prefer to" with verbs.
                            </div>
                        `
                    },
                    {
                        title: 'Asking About Preferences',
                        content: `
                            <p>You can ask others about their preferences using these questions:</p>
                            <div class="example-box">
                                <strong>Questions</strong><br>
                                <span class="hl">What do you like?</span><br>
                                <span class="hl">What do you prefer?</span><br>
                                <span class="hl">Do you like ...?</span><br>
                                <span class="hl">Would you rather ...?</span>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <strong>Question:</strong> What do you like to eat?<br>
                                <strong>Response:</strong> I like <span class="hl">rice</span>.<br>
                                <strong>Question:</strong> Do you like coffee?<br>
                                <strong>Response:</strong> No, I <span class="hl">prefer</span> tea.
                            </div>
                        `
                    },
                    {
                        title: 'Describing Preferences in Detail',
                        content: `
                            <p>You can explain your preferences with more detail using these patterns:</p>
                            <div class="example-box">
                                <strong>Detailed Preferences</strong><br>
                                I like <span class="hl">rice</span> because it is delicious.<br>
                                She prefers <span class="hl">milk</span> to juice.<br>
                                He likes <span class="hl">playing football</span>.<br>
                                They don't like <span class="hl">spicy food</span>.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Describe your preferences using the words and phrases you have learned.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Like</strong></span><span>Suka</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Love</strong></span><span>Sangat suka</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Prefer</strong></span><span>Lebih suka</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Dislike</strong></span><span>Tidak suka</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 5 - CHAPTER 3: Describing Current Activities
            // ============================================================
            {
                id: 'g5c3',
                title: 'Describing Current Activities',
                subtitle: 'Learn to describe what is happening right now',
                slides: [
                    {
                        title: 'Present Continuous Tense',
                        content: `
                            <p>The present continuous tense is used to describe actions happening right now.</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Subject + am/is/are + Verb-ing</div><div class="lbl">I am reading a book.</div></div>
                                <div class="item"><div class="big">Subject + am/is/are + not + Verb-ing</div><div class="lbl">She is not sleeping.</div></div>
                                <div class="item"><div class="big">Am/Is/Are + Subject + Verb-ing?</div><div class="lbl">Are you watching TV?</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I am <span class="hl">reading</span> a book.<br>
                                She is <span class="hl">writing</span> a letter.<br>
                                They are <span class="hl">playing</span> football.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> The present continuous is used for actions happening now. The verb always ends with -ing.
                            </div>
                        `
                    },
                    {
                        title: 'Common -ing Verbs',
                        content: `
                            <p>Here are some common verbs used in the present continuous tense:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Read</div><div class="lbl">Reading</div></div>
                                <div class="item"><div class="big">Write</div><div class="lbl">Writing</div></div>
                                <div class="item"><div class="big">Play</div><div class="lbl">Playing</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Eat</div><div class="lbl">Eating</div></div>
                                <div class="item"><div class="big">Drink</div><div class="lbl">Drinking</div></div>
                                <div class="item"><div class="big">Sleep</div><div class="lbl">Sleeping</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I am <span class="hl">eating</span> lunch now.<br>
                                She is <span class="hl">drinking</span> water.<br>
                                They are <span class="hl">playing</span> in the park.
                            </div>
                        `
                    },
                    {
                        title: 'Asking About Current Activities',
                        content: `
                            <p>You can ask others what they are doing right now:</p>
                            <div class="example-box">
                                <strong>Questions</strong><br>
                                <span class="hl">What are you doing?</span><br>
                                <span class="hl">What is she doing?</span><br>
                                <span class="hl">What are they doing?</span>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <strong>Question:</strong> What are you doing?<br>
                                <strong>Response:</strong> I am <span class="hl">reading</span> a book.<br>
                                <strong>Question:</strong> What is he doing?<br>
                                <strong>Response:</strong> He is <span class="hl">playing</span> football.
                            </div>
                            <div class="rule-box">
                                <strong>Tip:</strong> When someone asks what you are doing, answer with "I am + verb-ing".
                            </div>
                        `
                    },
                    {
                        title: 'Describing What is Happening',
                        content: `
                            <p>You can describe a scene using the present continuous tense:</p>
                            <div class="example-box">
                                <strong>What is happening in the classroom?</strong><br>
                                The teacher is <span class="hl">writing</span> on the board.<br>
                                The students are <span class="hl">listening</span> to the teacher.<br>
                                Some students are <span class="hl">taking</span> notes.<br>
                                One student is <span class="hl">sleeping</span> at the back.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Describe what is happening in your classroom right now.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Verb</span><span>-ing Form</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Read</strong></span><span>Reading</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Write</strong></span><span>Writing</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Play</strong></span><span>Playing</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Eat</strong></span><span>Eating</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Sleep</strong></span><span>Sleeping</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 5 - CHAPTER 4: Describing Places
            // ============================================================
            {
                id: 'g5c4',
                title: 'Describing Places',
                subtitle: 'Learn to describe places using adjectives',
                slides: [
                    {
                        title: 'Describing Places with Adjectives',
                        content: `
                            <p>We use adjectives to describe places. Here are some common ones:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Big</div><div class="lbl">Large in size</div></div>
                                <div class="item"><div class="big">Small</div><div class="lbl">Little in size</div></div>
                                <div class="item"><div class="big">Clean</div><div class="lbl">Not dirty</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Beautiful</div><div class="lbl">Very nice to look at</div></div>
                                <div class="item"><div class="big">Quiet</div><div class="lbl">Not noisy</div></div>
                                <div class="item"><div class="big">Busy</div><div class="lbl">Full of people</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                Jakarta is a <span class="hl">big</span> city.<br>
                                My house is <span class="hl">small</span>.<br>
                                The park is <span class="hl">beautiful</span>.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Place the adjective before the noun. Example: <strong>big</strong> city.
                            </div>
                        `
                    },
                    {
                        title: 'Describing Size',
                        content: `
                            <p>These adjectives describe the size of a place:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Huge</div><div class="lbl">Very big</div></div>
                                <div class="item"><div class="big">Large</div><div class="lbl">Big</div></div>
                                <div class="item"><div class="big">Tiny</div><div class="lbl">Very small</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                My school is <span class="hl">huge</span>.<br>
                                The library is <span class="hl">large</span>.<br>
                                My bedroom is <span class="hl">tiny</span>.
                            </div>
                        `
                    },
                    {
                        title: 'Describing Condition',
                        content: `
                            <p>These adjectives describe the condition of a place:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Clean</div><div class="lbl">Free from dirt</div></div>
                                <div class="item"><div class="big">Dirty</div><div class="lbl">Not clean</div></div>
                                <div class="item"><div class="big">Comfortable</div><div class="lbl">Feeling good to be in</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Messy</div><div class="lbl">Not organized</div></div>
                                <div class="item"><div class="big">Organized</div><div class="lbl">Neat and tidy</div></div>
                                <div class="item"><div class="big">Modern</div><div class="lbl">New and up-to-date</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                The classroom is <span class="hl">clean</span>.<br>
                                The kitchen is <span class="hl">messy</span>.<br>
                                The hotel is <span class="hl">comfortable</span>.
                            </div>
                        `
                    },
                    {
                        title: 'Describing Your School',
                        content: `
                            <p>Let's practice describing your school:</p>
                            <div class="example-box">
                                <strong>My School</strong><br>
                                My school is a <span class="hl">big</span> building.<br>
                                It has a <span class="hl">beautiful</span> garden.<br>
                                The classrooms are <span class="hl">clean</span>.<br>
                                The library is <span class="hl">quiet</span>.<br>
                                The canteen is <span class="hl">busy</span> during lunch.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Describe your school or your house using the adjectives you have learned.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Big</strong></span><span>Besar</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Small</strong></span><span>Kecil</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Clean</strong></span><span>Bersih</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Beautiful</strong></span><span>Cantik/Indah</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Quiet</strong></span><span>Tenang</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 5 - CHAPTER 5: Asking and Stating Quantity and Price
            // ============================================================
            {
                id: 'g5c5',
                title: 'Asking and Stating Quantity and Price',
                subtitle: 'Learn to talk about quantities and prices',
                slides: [
                    {
                        title: 'Asking About Quantity',
                        content: `
                            <p>We use "How many" and "How much" to ask about quantity:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">How many</div><div class="lbl">For countable objects</div></div>
                                <div class="item"><div class="big">How much</div><div class="lbl">For uncountable objects or price</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <span class="hl">How many</span> books do you have?<br>
                                <span class="hl">How much</span> water is in the glass?<br>
                                <span class="hl">How much</span> is this book?
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> "How many" is for things you can count (books, pens, students). "How much" is for things you cannot count (water, money, time).
                            </div>
                        `
                    },
                    {
                        title: 'Stating Quantity',
                        content: `
                            <p>We use numbers and quantity words to state how many or how much:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Numbers</div><div class="lbl">one, two, three, etc.</div></div>
                                <div class="item"><div class="big">Some</div><div class="lbl">A certain amount</div></div>
                                <div class="item"><div class="big">Many</div><div class="lbl">A large number</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Much</div><div class="lbl">A large amount (uncountable)</div></div>
                                <div class="item"><div class="big">A few</div><div class="lbl">A small number</div></div>
                                <div class="item"><div class="big">A little</div><div class="lbl">A small amount (uncountable)</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I have <span class="hl">three</span> books.<br>
                                There is <span class="hl">some</span> milk in the fridge.<br>
                                She has <span class="hl">many</span> friends.
                            </div>
                        `
                    },
                    {
                        title: 'Asking About Price',
                        content: `
                            <p>We use "How much" and "What is the price of" to ask about price:</p>
                            <div class="example-box">
                                <strong>Questions</strong><br>
                                <span class="hl">How much</span> is this book?<br>
                                <span class="hl">What is the price of</span> this pen?<br>
                                <span class="hl">How much</span> does it cost?
                            </div>
                            <div class="example-box">
                                <strong>Responses</strong><br>
                                It is <span class="hl">Rp 10,000</span>.<br>
                                The price is <span class="hl">Rp 15,000</span>.<br>
                                It costs <span class="hl">Rp 20,000</span>.
                            </div>
                            <div class="rule-box">
                                <strong>Tip:</strong> When stating the price in Indonesian, you say "Rp" followed by the amount.
                            </div>
                        `
                    },
                    {
                        title: 'Practice Dialog: Buying and Selling',
                        content: `
                            <p>Here is a conversation between a seller and a buyer:</p>
                            <div class="example-box">
                                <strong>Seller:</strong> Good morning! Can I help you?<br>
                                <strong>Buyer:</strong> Yes, please. <span class="hl">How much</span> is this notebook?<br>
                                <strong>Seller:</strong> It is <span class="hl">Rp 5,000</span>.<br>
                                <strong>Buyer:</strong> And <span class="hl">how much</span> is this pen?<br>
                                <strong>Seller:</strong> The pen is <span class="hl">Rp 3,000</span>.<br>
                                <strong>Buyer:</strong> Okay. <span class="hl">How many</span> pens do you have?<br>
                                <strong>Seller:</strong> I have <span class="hl">ten</span> pens.<br>
                                <strong>Buyer:</strong> I will take two pens and one notebook.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Practice asking and stating prices with your friends.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word/Phrase</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>How many</strong></span><span>Berapa (untuk benda yang bisa dihitung)</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>How much</strong></span><span>Berapa (untuk benda yang tidak bisa dihitung / harga)</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Price</strong></span><span>Harga</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Cost</strong></span><span>Biaya</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 5 - CHAPTER 6: Talking About Daily Activities
            // ============================================================
            {
                id: 'g5c6',
                title: 'Talking About Daily Activities',
                subtitle: 'Learn to talk about your daily routine',
                slides: [
                    {
                        title: 'Simple Present Tense for Routine',
                        content: `
                            <p>We use the Simple Present Tense to talk about daily routines and habits.</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">I/You/We/They + Verb</div><div class="lbl">I wake up at 6 AM.</div></div>
                                <div class="item"><div class="big">He/She/It + Verb+s</div><div class="lbl">She wakes up at 6 AM.</div></div>
                                <div class="item"><div class="big">Do/Does + Subject + Verb?</div><div class="lbl">Do you wake up early?</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I <span class="hl">wake up</span> at 6 AM.<br>
                                She <span class="hl">takes</span> a shower every morning.<br>
                                They <span class="hl">eat</span> breakfast together.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> For he/she/it, add -s to the verb. For I/you/we/they, use the base form.
                            </div>
                        `
                    },
                    {
                        title: 'Common Daily Activities',
                        content: `
                            <p>Here are some common daily activities that people do regularly:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Wake up</div><div class="lbl">Open your eyes and get out of bed</div></div>
                                <div class="item"><div class="big">Get dressed</div><div class="lbl">Put on clothes</div></div>
                                <div class="item"><div class="big">Eat breakfast</div><div class="lbl">Have the morning meal</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Go to school</div><div class="lbl">Travel to school</div></div>
                                <div class="item"><div class="big">Study</div><div class="lbl">Learn or review lessons</div></div>
                                <div class="item"><div class="big">Have lunch</div><div class="lbl">Eat the midday meal</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Play</div><div class="lbl">Do fun activities</div></div>
                                <div class="item"><div class="big">Do homework</div><div class="lbl">Complete school assignments</div></div>
                                <div class="item"><div class="big">Sleep</div><div class="lbl">Rest at night</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I <span class="hl">get dressed</span> at 6:30 AM.<br>
                                She <span class="hl">studies</span> at 8 AM.<br>
                                We <span class="hl">have lunch</span> at 12 PM.
                            </div>
                        `
                    },
                    {
                        title: 'My Daily Routine',
                        content: `
                            <p>Let's see a complete daily routine using the Simple Present Tense:</p>
                            <div class="example-box">
                                <strong>My Daily Routine</strong><br>
                                I <span class="hl">wake up</span> at 5 AM.<br>
                                I <span class="hl">take</span> a shower at 5:30 AM.<br>
                                I <span class="hl">eat</span> breakfast at 6 AM.<br>
                                I <span class="hl">go</span> to school at 7 AM.<br>
                                I <span class="hl">study</span> at school from 8 AM to 2 PM.<br>
                                I <span class="hl">have</span> lunch at 12 PM.<br>
                                I <span class="hl">go</span> home at 2 PM.<br>
                                I <span class="hl">do</span> homework at 3 PM.<br>
                                I <span class="hl">have</span> dinner at 6 PM.<br>
                                I <span class="hl">sleep</span> at 9 PM.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Write your own daily routine using the Simple Present Tense.
                            </div>
                        `
                    },
                    {
                        title: 'Asking About Daily Routine',
                        content: `
                            <p>We can ask others about their daily routine with these questions:</p>
                            <div class="example-box">
                                <strong>Questions</strong><br>
                                <span class="hl">What time do you wake up?</span><br>
                                <span class="hl">What do you do in the morning?</span><br>
                                <span class="hl">When do you have lunch?</span><br>
                                <span class="hl">What do you do after school?</span><br>
                                <span class="hl">When do you sleep?</span>
                            </div>
                            <div class="example-box">
                                <strong>Example Conversation</strong><br>
                                <strong>Question:</strong> What time do you wake up?<br>
                                <strong>Response:</strong> I <span class="hl">wake up</span> at 6 AM.<br>
                                <strong>Question:</strong> What do you do after school?<br>
                                <strong>Response:</strong> I <span class="hl">play</span> with my friends.
                            </div>
                            <div class="rule-box">
                                <strong>Tip:</strong> Use "do" with I/you/we/they and "does" with he/she/it when asking questions.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word/Phrase</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Wake up</strong></span><span>Bangun tidur</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Get dressed</strong></span><span>Berpakaian</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Have breakfast</strong></span><span>Makan pagi</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Go to school</strong></span><span>Pergi ke sekolah</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Do homework</strong></span><span>Mengerjakan PR</span>
                                </div>
                            </div>
                        `
                    }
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
            // ============================================================
            // GRADE 6 - CHAPTER 1: Describing People
            // ============================================================
            {
                id: 'g6c1',
                title: 'Describing People',
                subtitle: 'Learn to describe people\'s appearance and characteristics',
                slides: [
                    {
                        title: 'Describing Physical Appearance',
                        content: `
                            <p>We use adjectives to describe how someone looks. Here are some common ones:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Tall</div><div class="lbl">Having above average height</div></div>
                                <div class="item"><div class="big">Short</div><div class="lbl">Having below average height</div></div>
                                <div class="item"><div class="big">Beautiful</div><div class="lbl">Very good looking</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Handsome</div><div class="lbl">Good looking</div></div>
                                <div class="item"><div class="big">Fat</div><div class="lbl">Having more body weight</div></div>
                                <div class="item"><div class="big">Thin</div><div class="lbl">Having less body weight</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                My father is <span class="hl">tall</span>.<br>
                                My sister is <span class="hl">beautiful</span>.<br>
                                My brother is <span class="hl">thin</span>.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Place the adjective before the noun. Example: <strong>tall</strong> man.
                            </div>
                        `
                    },
                    {
                        title: 'Describing Hair and Eyes',
                        content: `
                            <p>We often describe people by their hair and eyes:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Hair</div><div class="lbl">Black, brown, blonde, red, curly, straight, long, short</div></div>
                                <div class="item"><div class="big">Eyes</div><div class="lbl">Brown, blue, black, green</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                She has <span class="hl">long black hair</span>.<br>
                                He has <span class="hl">short brown hair</span>.<br>
                                My friend has <span class="hl">blue eyes</span>.<br>
                                My mother has <span class="hl">curly hair</span>.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> When describing hair, put the adjective before the noun. Example: <strong>long</strong> hair.
                            </div>
                        `
                    },
                    {
                        title: 'Describing Personality',
                        content: `
                            <p>We use adjectives to describe someone's character:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Kind</div><div class="lbl">Friendly and helpful</div></div>
                                <div class="item"><div class="big">Friendly</div><div class="lbl">Nice and easy to talk to</div></div>
                                <div class="item"><div class="big">Shy</div><div class="lbl">Not confident with new people</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Smart</div><div class="lbl">Intelligent</div></div>
                                <div class="item"><div class="big">Funny</div><div class="lbl">Making people laugh</div></div>
                                <div class="item"><div class="big">Serious</div><div class="lbl">Not joking</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                My teacher is very <span class="hl">kind</span>.<br>
                                My friend is <span class="hl">friendly</span>.<br>
                                My brother is <span class="hl">funny</span>.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Personality adjectives describe how someone behaves, not how they look.
                            </div>
                        `
                    },
                    {
                        title: 'Putting It All Together',
                        content: `
                            <p>Let's practice describing a person completely:</p>
                            <div class="example-box">
                                <strong>My Best Friend</strong><br>
                                My best friend is Andi. He is a <span class="hl">tall</span> boy. He has <span class="hl">short black hair</span> and <span class="hl">brown eyes</span>. He is very <span class="hl">kind</span> and <span class="hl">friendly</span>. He is also <span class="hl">smart</span> and <span class="hl">funny</span>. Everyone likes him.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Describe someone in your family or your best friend using the words you have learned.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Tall</strong></span><span>Tinggi</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Short</strong></span><span>Pendek</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Kind</strong></span><span>Baik hati</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Friendly</strong></span><span>Ramah</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Smart</strong></span><span>Pintar</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 6 - CHAPTER 2: Describing Places (Home)
            // ============================================================
            {
                id: 'g6c2',
                title: 'Describing Places (Home)',
                subtitle: 'Learn to describe your home and its rooms',
                slides: [
                    {
                        title: 'Rooms in a House',
                        content: `
                            <p>Here are the common rooms you can find in a house:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Living Room</div><div class="lbl">A room for relaxing and entertaining guests</div></div>
                                <div class="item"><div class="big">Bedroom</div><div class="lbl">A room for sleeping</div></div>
                                <div class="item"><div class="big">Kitchen</div><div class="lbl">A room for cooking</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Bathroom</div><div class="lbl">A room for showering and using the toilet</div></div>
                                <div class="item"><div class="big">Dining Room</div><div class="lbl">A room for eating meals</div></div>
                                <div class="item"><div class="big">Garage</div><div class="lbl">A room for parking cars</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                We watch TV in the <span class="hl">living room</span>.<br>
                                I sleep in the <span class="hl">bedroom</span>.<br>
                                My mother cooks in the <span class="hl">kitchen</span>.
                            </div>
                        `
                    },
                    {
                        title: 'Describing Your House',
                        content: `
                            <p>We use adjectives to describe a house or its rooms:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Big</div><div class="lbl">Large</div></div>
                                <div class="item"><div class="big">Small</div><div class="lbl">Little</div></div>
                                <div class="item"><div class="big">Comfortable</div><div class="lbl">Feel good to be in</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Clean</div><div class="lbl">Not dirty</div></div>
                                <div class="item"><div class="big">Messy</div><div class="lbl">Not organized</div></div>
                                <div class="item"><div class="big">Beautiful</div><div class="lbl">Very nice to look at</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                My house is <span class="hl">big</span>.<br>
                                My bedroom is <span class="hl">small</span> but <span class="hl">comfortable</span>.<br>
                                Our living room is <span class="hl">clean</span>.
                            </div>
                        `
                    },
                    {
                        title: 'There is / There are for a House',
                        content: `
                            <p>We use "There is" and "There are" to describe what is in a house:</p>
                            <div class="example-box">
                                <strong>My House</strong><br>
                                <span class="hl">There is</span> a living room, a kitchen, and a bathroom.<br>
                                <span class="hl">There are</span> three bedrooms in my house.<br>
                                <span class="hl">There is</span> a beautiful garden in front of my house.<br>
                                <span class="hl">There are</span> many trees around my house.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Use "There is" for one thing, "There are" for more than one thing.
                            </div>
                        `
                    },
                    {
                        title: 'Practice Describing Your Home',
                        content: `
                            <p>Let's practice describing a house:</p>
                            <div class="example-box">
                                <strong>My House</strong><br>
                                I live in a <span class="hl">beautiful</span> house. It has a <span class="hl">big</span> living room and a <span class="hl">clean</span> kitchen. <span class="hl">There are</span> two bedrooms in my house. My bedroom is <span class="hl">small</span> but <span class="hl">comfortable</span>. <span class="hl">There is</span> a garden with many flowers. I love my house.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Describe your own house or the house of someone you know.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Living Room</strong></span><span>Ruang tamu</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Bedroom</strong></span><span>Kamar tidur</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Kitchen</strong></span><span>Dapur</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Bathroom</strong></span><span>Kamar mandi</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Garage</strong></span><span>Garasi</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 6 - CHAPTER 3: Making Comparisons
            // ============================================================
            {
                id: 'g6c3',
                title: 'Making Comparisons',
                subtitle: 'Learn to compare two or more things using comparative and superlative adjectives',
                slides: [
                    {
                        title: 'Comparative Adjectives (Comparing Two Things)',
                        content: `
                            <p>We use comparative adjectives to compare two things. We add -er to short adjectives:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Tall</div><div class="lbl">Taller</div></div>
                                <div class="item"><div class="big">Short</div><div class="lbl">Shorter</div></div>
                                <div class="item"><div class="big">Big</div><div class="lbl">Bigger</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Small</div><div class="lbl">Smaller</div></div>
                                <div class="item"><div class="big">Fast</div><div class="lbl">Faster</div></div>
                                <div class="item"><div class="big">Slow</div><div class="lbl">Slower</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                Andi is <span class="hl">taller</span> than Budi.<br>
                                My house is <span class="hl">bigger</span> than your house.<br>
                                A car is <span class="hl">faster</span> than a bicycle.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Always use "than" when making comparisons. Example: taller <strong>than</strong>.
                            </div>
                        `
                    },
                    {
                        title: 'Comparative Adjectives with "More"',
                        content: `
                            <p>For longer adjectives, we use "more" before the adjective:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Beautiful</div><div class="lbl">More beautiful</div></div>
                                <div class="item"><div class="big">Comfortable</div><div class="lbl">More comfortable</div></div>
                                <div class="item"><div class="big">Difficult</div><div class="lbl">More difficult</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                This book is <span class="hl">more interesting</span> than that book.<br>
                                My house is <span class="hl">more comfortable</span> than a hotel.<br>
                                English is <span class="hl">more difficult</span> than Indonesian.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Use "more" for adjectives with 3 or more syllables. For 1-2 syllable adjectives, add -er.
                            </div>
                        `
                    },
                    {
                        title: 'Superlative Adjectives (Comparing Three or More)',
                        content: `
                            <p>We use superlative adjectives to compare three or more things. We add -est to short adjectives:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Tall</div><div class="lbl">The tallest</div></div>
                                <div class="item"><div class="big">Short</div><div class="lbl">The shortest</div></div>
                                <div class="item"><div class="big">Big</div><div class="lbl">The biggest</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                Andi is <span class="hl">the tallest</span> in the class.<br>
                                This is <span class="hl">the biggest</span> house in the neighborhood.<br>
                                She is <span class="hl">the most beautiful</span> girl in the school.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Always use "the" before the superlative adjective. Example: <strong>the</strong> tallest.
                            </div>
                        `
                    },
                    {
                        title: 'Using "The Most" for Superlatives',
                        content: `
                            <p>For longer adjectives, we use "the most" before the adjective:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Beautiful</div><div class="lbl">The most beautiful</div></div>
                                <div class="item"><div class="big">Comfortable</div><div class="lbl">The most comfortable</div></div>
                                <div class="item"><div class="big">Interesting</div><div class="lbl">The most interesting</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                This is <span class="hl">the most beautiful</span> place I have ever seen.<br>
                                My bed is <span class="hl">the most comfortable</span> place to sleep.<br>
                                This is <span class="hl">the most interesting</span> book I have read.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Compare three different things using both comparative and superlative forms.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Adjective</span><span>Comparative</span><span>Superlative</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Tall</strong></span><span>Taller</span><span>The tallest</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Big</strong></span><span>Bigger</span><span>The biggest</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Beautiful</strong></span><span>More beautiful</span><span>The most beautiful</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Comfortable</strong></span><span>More comfortable</span><span>The most comfortable</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 6 - CHAPTER 4: Describing Ongoing Activities (Plural)
            // ============================================================
            {
                id: 'g6c4',
                title: 'Describing Ongoing Activities (Plural)',
                subtitle: 'Learn to describe what multiple people are doing right now',
                slides: [
                    {
                        title: 'Present Continuous with Plural Subjects',
                        content: `
                            <p>When talking about more than one person, we use "are" with the verb-ing form.</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">They are</div><div class="lbl">They are playing football.</div></div>
                                <div class="item"><div class="big">We are</div><div class="lbl">We are studying together.</div></div>
                                <div class="item"><div class="big">You are (plural)</div><div class="lbl">You are all listening to the teacher.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                The students <span class="hl">are reading</span> books.<br>
                                My friends <span class="hl">are playing</span> in the park.<br>
                                We <span class="hl">are eating</span> lunch together.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Use "are" with plural subjects (they, we, you, and plural nouns).
                            </div>
                        `
                    },
                    {
                        title: 'Describing a Busy Scene',
                        content: `
                            <p>You can describe a busy scene with many people doing different activities:</p>
                            <div class="example-box">
                                <strong>In the Classroom</strong><br>
                                The teacher is <span class="hl">writing</span> on the board.<br>
                                The students <span class="hl">are listening</span> to the teacher.<br>
                                Some students <span class="hl">are taking</span> notes.<br>
                                Others <span class="hl">are reading</span> their books.<br>
                                Two students <span class="hl">are talking</span> quietly.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Describe what is happening in your classroom right now.
                            </div>
                        `
                    },
                    {
                        title: 'Asking About Group Activities',
                        content: `
                            <p>You can ask questions about what a group of people is doing:</p>
                            <div class="example-box">
                                <strong>Questions</strong><br>
                                <span class="hl">What are they doing?</span><br>
                                <span class="hl">What are the students doing?</span><br>
                                <span class="hl">What are your friends doing?</span>
                            </div>
                            <div class="example-box">
                                <strong>Responses</strong><br>
                                They <span class="hl">are studying</span> for the exam.<br>
                                The students <span class="hl">are playing</span> in the field.<br>
                                My friends <span class="hl">are watching</span> a movie.
                            </div>
                            <div class="rule-box">
                                <strong>Tip:</strong> When answering, use the same structure: subject + are + verb-ing.
                            </div>
                        `
                    },
                    {
                        title: 'Practice Describing Group Activities',
                        content: `
                            <p>Let's practice describing what a group of people is doing:</p>
                            <div class="example-box">
                                <strong>At the Market</strong><br>
                                Many people <span class="hl">are shopping</span> at the market.<br>
                                Sellers <span class="hl">are selling</span> vegetables and fruits.<br>
                                Some people <span class="hl">are bargaining</span> for the prices.<br>
                                Children <span class="hl">are playing</span> near the entrance.<br>
                                A woman <span class="hl">is buying</span> fish.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Describe a place where you see many people doing different activities.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word/Phrase</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>They are</strong></span><span>Mereka sedang</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>We are</strong></span><span>Kami sedang</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>You are (plural)</strong></span><span>Kalian sedang</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 6 - CHAPTER 5: Making Suggestions and Giving Permission
            // ============================================================
            {
                id: 'g6c5',
                title: 'Making Suggestions and Giving Permission',
                subtitle: 'Learn to suggest ideas and give permission',
                slides: [
                    {
                        title: 'Making Suggestions',
                        content: `
                            <p>We use certain phrases to suggest ideas to others:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Let's</div><div class="lbl">Let's go to the park.</div></div>
                                <div class="item"><div class="big">Why don't we</div><div class="lbl">Why don't we watch a movie?</div></div>
                                <div class="item"><div class="big">How about</div><div class="lbl">How about having dinner together?</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">What about</div><div class="lbl">What about going to the library?</div></div>
                                <div class="item"><div class="big">Shall we</div><div class="lbl">Shall we start the presentation?</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <span class="hl">Let's</span> study together for the test.<br>
                                <span class="hl">Why don't we</span> eat at the new restaurant?<br>
                                <span class="hl">How about</span> going to the beach this weekend?
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> "Let's" is the most common way to make a suggestion. It means "Let us".
                            </div>
                        `
                    },
                    {
                        title: 'Accepting and Rejecting Suggestions',
                        content: `
                            <p>When someone makes a suggestion, you can accept or reject it politely:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Accepting</div><div class="lbl">Yes, let's do that. / Good idea. / Sure.</div></div>
                                <div class="item"><div class="big">Rejecting</div><div class="lbl">I'm sorry, I can't. / Maybe another time. / I don't think so.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <strong>A:</strong> Let's go to the cinema.<br>
                                <strong>B:</strong> <span class="hl">Sure, that's a good idea.</span><br><br>
                                <strong>A:</strong> How about eating at the new restaurant?<br>
                                <strong>B:</strong> <span class="hl">I'm sorry, I can't. I have to study.</span>
                            </div>
                            <div class="rule-box">
                                <strong>Tip:</strong> Always be polite when rejecting a suggestion. Say "I'm sorry" or "Maybe another time".
                            </div>
                        `
                    },
                    {
                        title: 'Giving Permission',
                        content: `
                            <p>We give permission using these phrases:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">May I</div><div class="lbl">May I use your pen?</div></div>
                                <div class="item"><div class="big">Can I</div><div class="lbl">Can I borrow your book?</div></div>
                                <div class="item"><div class="big">Could I</div><div class="lbl">Could I go to the bathroom?</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Responses to Permission Requests</strong><br>
                                <span class="hl">Yes, you may.</span><br>
                                <span class="hl">Yes, you can.</span><br>
                                <span class="hl">Of course.</span><br>
                                <span class="hl">Certainly.</span><br>
                                <span class="hl">I'm sorry, but you can't.</span>
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> "May I" is more formal than "Can I". Use "May I" with teachers and adults.
                            </div>
                        `
                    },
                    {
                        title: 'Practice Dialog: Suggestions and Permission',
                        content: `
                            <p>Here is a conversation using suggestions and permission:</p>
                            <div class="example-box">
                                <strong>Andi:</strong> Let's go to the library after school.<br>
                                <strong>Siti:</strong> Good idea. But can I borrow your dictionary?<br>
                                <strong>Andi:</strong> Yes, of course.<br>
                                <strong>Siti:</strong> How about studying together in the library?<br>
                                <strong>Andi:</strong> Sure! I need to study for the test.<br>
                                <strong>Siti:</strong> May I ask the teacher for some extra books?<br>
                                <strong>Andi:</strong> Yes, you may. That's a good plan.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Make a suggestion and ask for permission in different situations.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word/Phrase</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Let's</strong></span><span>Mari kita</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Why don't we</strong></span><span>Mengapa kita tidak</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>How about</strong></span><span>Bagaimana kalau</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>May I</strong></span><span>Bolehkah saya</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Can I</strong></span><span>Bisakah saya</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 6 - CHAPTER 6: Telling Past Activities
            // ============================================================
            {
                id: 'g6c6',
                title: 'Telling Past Activities',
                subtitle: 'Learn to talk about activities that happened in the past',
                slides: [
                    {
                        title: 'Simple Past Tense',
                        content: `
                            <p>The Simple Past Tense is used to talk about actions that happened in the past.</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Regular Verbs</div><div class="lbl">Add -ed: walk → walked</div></div>
                                <div class="item"><div class="big">Irregular Verbs</div><div class="lbl">Change form: go → went</div></div>
                                <div class="item"><div class="big">Simple Past (all subjects)</div><div class="lbl">I walked. She walked. They walked.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Regular Verbs Examples:</strong><br>
                                I <span class="hl">walked</span> to school yesterday.<br>
                                She <span class="hl">played</span> with her friends.<br>
                                We <span class="hl">watched</span> a movie last night.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Regular verbs add -ed, -d, or -ied. Irregular verbs change completely.
                            </div>
                        `
                    },
                    {
                        title: 'Common Irregular Verbs in Past',
                        content: `
                            <p>Here are some common irregular verbs and their past forms:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Base Form</span><span>Past Tense</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span>go</span><span><strong>went</strong></span><span>pergi</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span>eat</span><span><strong>ate</strong></span><span>makan</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span>drink</span><span><strong>drank</strong></span><span>minum</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span>sleep</span><span><strong>slept</strong></span><span>tidur</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span>buy</span><span><strong>bought</strong></span><span>membeli</span>
                                </div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I <span class="hl">went</span> to school yesterday.<br>
                                She <span class="hl">ate</span> rice for lunch.<br>
                                They <span class="hl">bought</span> new books.
                            </div>
                        `
                    },
                    {
                        title: 'Telling What You Did Yesterday',
                        content: `
                            <p>Let's practice telling what you did in the past:</p>
                            <div class="example-box">
                                <strong>What I Did Yesterday</strong><br>
                                I <span class="hl">woke up</span> at 6 AM.<br>
                                I <span class="hl">had</span> breakfast with my family.<br>
                                I <span class="hl">went</span> to school.<br>
                                I <span class="hl">studied</span> English and Math.<br>
                                I <span class="hl">played</span> with my friends at the park.<br>
                                I <span class="hl">ate</span> dinner at 7 PM.<br>
                                I <span class="hl">watched</span> TV and <span class="hl">slept</span> at 10 PM.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Tell about what you did yesterday using the Simple Past Tense.
                            </div>
                        `
                    },
                    {
                        title: 'Asking About Past Activities',
                        content: `
                            <p>You can ask others about what they did in the past:</p>
                            <div class="example-box">
                                <strong>Questions</strong><br>
                                <span class="hl">What did you do yesterday?</span><br>
                                <span class="hl">Did you go to school?</span><br>
                                <span class="hl">Where did you go last week?</span><br>
                                <span class="hl">What did you eat for breakfast?</span>
                            </div>
                            <div class="example-box">
                                <strong>Responses</strong><br>
                                I <span class="hl">went</span> to the library.<br>
                                Yes, I <span class="hl">went</span> to school.<br>
                                I <span class="hl">went</span> to the beach.<br>
                                I <span class="hl">ate</span> rice and egg.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Use "did" to ask questions about the past. Example: <strong>Did</strong> you go?
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Present</span><span>Past</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span>go</span><span><strong>went</strong></span><span>pergi</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span>eat</span><span><strong>ate</strong></span><span>makan</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span>play</span><span><strong>played</strong></span><span>bermain</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span>study</span><span><strong>studied</strong></span><span>belajar</span>
                                </div>
                            </div>
                        `
                    }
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
            // ============================================================
            // GRADE 7 - CHAPTER 1: Describing Past and Present
            // ============================================================
            {
                id: 'g7c1',
                title: 'Describing Past and Present',
                subtitle: 'Learn to compare how things were in the past and now',
                slides: [
                    {
                        title: 'Comparing Past and Present',
                        content: `
                            <p>We use Simple Past and Simple Present to compare how things were in the past and now.</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Past</div><div class="lbl">I was short. Now I am tall.</div></div>
                                <div class="item"><div class="big">Present</div><div class="lbl">I am a student. I was a child.</div></div>
                                <div class="item"><div class="big">Comparison</div><div class="lbl">In the past, I was shy. Now I am confident.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I <span class="hl">was</span> a child. Now I <span class="hl">am</span> a teenager.<br>
                                She <span class="hl">was</span> short. Now she <span class="hl">is</span> tall.<br>
                                They <span class="hl">were</span> in elementary school. Now they <span class="hl">are</span> in junior high.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Use "was/were" for the past and "am/is/are" for the present.
                            </div>
                        `
                    },
                    {
                        title: 'Describing Changes Over Time',
                        content: `
                            <p>We can describe how people or things have changed over time:</p>
                            <div class="example-box">
                                <strong>My Changes</strong><br>
                                In the past, I <span class="hl">was</span> a shy child.<br>
                                Now, I <span class="hl">am</span> more confident.<br>
                                I <span class="hl">was</span> short when I <span class="hl">was</span> in grade 4.<br>
                                Now I <span class="hl">am</span> tall.<br>
                                I <span class="hl">studied</span> at home last year.<br>
                                Now I <span class="hl">study</span> at school.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Describe how you have changed from when you were younger to now.
                            </div>
                        `
                    },
                    {
                        title: 'Using "Used to"',
                        content: `
                            <p>We use "used to" to talk about habits or states in the past that are no longer true:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Used to</div><div class="lbl">I used to live in Bandung.</div></div>
                                <div class="item"><div class="big">Used to + Verb</div><div class="lbl">She used to play with dolls.</div></div>
                                <div class="item"><div class="big">Didn't use to</div><div class="lbl">I didn't use to like vegetables.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I <span class="hl">used to</span> live in Jakarta.<br>
                                She <span class="hl">used to</span> be a teacher.<br>
                                They <span class="hl">didn't use to</span> have a car.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> "Used to" is only for past habits or states that are no longer true.
                            </div>
                        `
                    },
                    {
                        title: 'Practice: Past and Present Comparison',
                        content: `
                            <p>Let's practice comparing the past and present:</p>
                            <div class="example-box">
                                <strong>My Life Then and Now</strong><br>
                                <strong>Past (Grade 4):</strong><br>
                                I <span class="hl">was</span> in grade 4.<br>
                                I <span class="hl">lived</span> in a small house.<br>
                                I <span class="hl">went</span> to school by bicycle.<br>
                                I <span class="hl">played</span> with my friends every day.<br><br>
                                <strong>Present (Grade 7):</strong><br>
                                I <span class="hl">am</span> in grade 7.<br>
                                I <span class="hl">live</span> in a big house.<br>
                                I <span class="hl">go</span> to school by car.<br>
                                I <span class="hl">study</span> more now.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Write about your life in grade 4 compared to now.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word/Phrase</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Past</strong></span><span>Masa lalu</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Present</strong></span><span>Masa sekarang</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Used to</strong></span><span>Dulu (kebiasaan masa lalu)</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Change</strong></span><span>Perubahan</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 7 - CHAPTER 2: Telling Past Activities
            // ============================================================
            {
                id: 'g7c2',
                title: 'Telling Past Activities',
                subtitle: 'Learn to tell stories about activities in the past',
                slides: [
                    {
                        title: 'Review of Simple Past Tense',
                        content: `
                            <p>The Simple Past Tense is used to talk about completed actions in the past.</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Regular Verbs</div><div class="lbl">walk - walked, play - played, study - studied</div></div>
                                <div class="item"><div class="big">Irregular Verbs</div><div class="lbl">go - went, eat - ate, buy - bought</div></div>
                                <div class="item"><div class="big">Subject + Verb Past</div><div class="lbl">I walked to school.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I <span class="hl">walked</span> to school yesterday.<br>
                                She <span class="hl">went</span> to the market.<br>
                                They <span class="hl">ate</span> lunch together.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> The Simple Past is used for actions that are finished and happened in the past.
                            </div>
                        `
                    },
                    {
                        title: 'Telling a Story in the Past',
                        content: `
                            <p>When telling a story, we use the Simple Past Tense for all the events:</p>
                            <div class="example-box">
                                <strong>My Trip to Bandung</strong><br>
                                Last holiday, my family <span class="hl">went</span> to Bandung.<br>
                                We <span class="hl">traveled</span> by train.<br>
                                We <span class="hl">visited</span> the zoo and <span class="hl">saw</span> many animals.<br>
                                We <span class="hl">ate</span> delicious food at a restaurant.<br>
                                We <span class="hl">bought</span> many souvenirs.<br>
                                We <span class="hl">had</span> a wonderful time.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Tell a story about your last holiday or a memorable event.
                            </div>
                        `
                    },
                    {
                        title: 'Common Time Expressions for the Past',
                        content: `
                            <p>These time expressions are often used with the Simple Past:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Yesterday</div><div class="lbl">I went to school yesterday.</div></div>
                                <div class="item"><div class="big">Last week</div><div class="lbl">She visited her grandmother last week.</div></div>
                                <div class="item"><div class="big">Last month</div><div class="lbl">They moved to a new house last month.</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Last year</div><div class="lbl">We traveled to Bali last year.</div></div>
                                <div class="item"><div class="big">In 2020</div><div class="lbl">I started school in 2020.</div></div>
                                <div class="item"><div class="big">Two days ago</div><div class="lbl">She called me two days ago.</div></div>
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> These expressions show when the action happened. They are used with Simple Past.
                            </div>
                        `
                    },
                    {
                        title: 'Asking and Answering About Past Events',
                        content: `
                            <p>We use questions to ask about past events:</p>
                            <div class="example-box">
                                <strong>Questions</strong><br>
                                <span class="hl">What did you do yesterday?</span><br>
                                <span class="hl">Where did you go last week?</span><br>
                                <span class="hl">Did you enjoy the trip?</span><br>
                                <span class="hl">When did you arrive?</span>
                            </div>
                            <div class="example-box">
                                <strong>Answers</strong><br>
                                I <span class="hl">went</span> to the park.<br>
                                I <span class="hl">went</span> to Jakarta.<br>
                                Yes, I <span class="hl">enjoyed</span> it very much.<br>
                                I <span class="hl">arrived</span> at 8 PM.
                            </div>
                            <div class="rule-box">
                                <strong>Tip:</strong> Always use "did" for questions in the Simple Past.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word/Phrase</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Yesterday</strong></span><span>Kemarin</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Last week</strong></span><span>Minggu lalu</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Last year</strong></span><span>Tahun lalu</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Ago</strong></span><span>Yang lalu</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 7 - CHAPTER 3: Offering Help and Asking Permission
            // ============================================================
            {
                id: 'g7c3',
                title: 'Offering Help and Asking Permission',
                subtitle: 'Learn to offer help and ask for permission politely',
                slides: [
                    {
                        title: 'Offering Help',
                        content: `
                            <p>We offer help using these phrases:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Can I help you?</div><div class="lbl">A general offer of help</div></div>
                                <div class="item"><div class="big">May I help you?</div><div class="lbl">A polite offer of help</div></div>
                                <div class="item"><div class="big">Let me help you</div><div class="lbl">A direct offer to help</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Do you need help?</div><div class="lbl">Asking if someone wants help</div></div>
                                <div class="item"><div class="big">Would you like me to help?</div><div class="lbl">A polite offer</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <span class="hl">Can I help you</span> with your homework?<br>
                                <span class="hl">Let me help you</span> carry the books.<br>
                                <span class="hl">Do you need help</span> with the project?
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> "Can" and "May" are both used to offer help. "May" is more formal.
                            </div>
                        `
                    },
                    {
                        title: 'Accepting and Refusing Help',
                        content: `
                            <p>When someone offers help, you can accept or refuse it politely:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Accepting</div><div class="lbl">Yes, please. / That would be great. / Thank you.</div></div>
                                <div class="item"><div class="big">Refusing</div><div class="lbl">No, thank you. / I can do it myself. / That's okay.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <strong>A:</strong> Can I help you with your bag?<br>
                                <strong>B:</strong> <span class="hl">Yes, please. That would be great.</span><br><br>
                                <strong>A:</strong> Do you need help with the homework?<br>
                                <strong>B:</strong> <span class="hl">No, thank you. I can do it myself.</span>
                            </div>
                            <div class="rule-box">
                                <strong>Tip:</strong> Always be polite when refusing help. Say "Thank you" even if you say no.
                            </div>
                        `
                    },
                    {
                        title: 'Asking Permission',
                        content: `
                            <p>We ask permission using these phrases:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Can I</div><div class="lbl">Can I go to the bathroom?</div></div>
                                <div class="item"><div class="big">May I</div><div class="lbl">May I borrow your pen?</div></div>
                                <div class="item"><div class="big">Could I</div><div class="lbl">Could I use your phone?</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Do you mind if</div><div class="lbl">Do you mind if I sit here?</div></div>
                                <div class="item"><div class="big">Is it okay if</div><div class="lbl">Is it okay if I come later?</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <span class="hl">May I</span> use your pen, please?<br>
                                <span class="hl">Can I</span> go to the library?<br>
                                <span class="hl">Do you mind if</span> I open the window?
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> "May I" is more formal than "Can I". Use "May I" with teachers and adults.
                            </div>
                        `
                    },
                    {
                        title: 'Giving Permission (Responses)',
                        content: `
                            <p>When someone asks permission, you can give permission or refuse it:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Giving Permission</div><div class="lbl">Yes, you may. / Yes, you can. / Of course. / Sure.</div></div>
                                <div class="item"><div class="big">Refusing Permission</div><div class="lbl">I'm sorry, but you can't. / I'm afraid not. / Not right now.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <strong>A:</strong> May I go to the bathroom?<br>
                                <strong>B:</strong> <span class="hl">Yes, you may.</span><br><br>
                                <strong>A:</strong> Can I borrow your phone?<br>
                                <strong>B:</strong> <span class="hl">I'm sorry, but you can't. I need it.</span>
                            </div>
                            <div class="rule-box">
                                <strong>Tip:</strong> Always give a reason if you refuse permission. This makes your refusal polite.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word/Phrase</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Can I</strong></span><span>Bisakah saya</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>May I</strong></span><span>Bolehkah saya</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Do you mind if</strong></span><span>Keberatankah jika</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Let me help</strong></span><span>Biarkan saya membantu</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 7 - CHAPTER 4: Asking and Giving Opinions
            // ============================================================
            {
                id: 'g7c4',
                title: 'Asking and Giving Opinions',
                subtitle: 'Learn to ask for and express opinions',
                slides: [
                    {
                        title: 'Asking for Opinions',
                        content: `
                            <p>We use these phrases to ask for someone's opinion:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">What do you think?</div><div class="lbl">What do you think about this movie?</div></div>
                                <div class="item"><div class="big">What is your opinion?</div><div class="lbl">What is your opinion about the new teacher?</div></div>
                                <div class="item"><div class="big">Do you think</div><div class="lbl">Do you think we should go?</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">How do you feel about</div><div class="lbl">How do you feel about the new rules?</div></div>
                                <div class="item"><div class="big">What do you think of</div><div class="lbl">What do you think of my new bag?</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <span class="hl">What do you think</span> about the new park?<br>
                                <span class="hl">Do you think</span> we should have a party?<br>
                                <span class="hl">How do you feel about</span> moving to a new school?
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Asking for opinions shows that you value what others think.
                            </div>
                        `
                    },
                    {
                        title: 'Giving Opinions',
                        content: `
                            <p>We use these phrases to give our opinion:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">I think</div><div class="lbl">I think it's a good idea.</div></div>
                                <div class="item"><div class="big">In my opinion</div><div class="lbl">In my opinion, we should wait.</div></div>
                                <div class="item"><div class="big">I believe</div><div class="lbl">I believe she is right.</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">I feel that</div><div class="lbl">I feel that we need more time.</div></div>
                                <div class="item"><div class="big">From my point of view</div><div class="lbl">From my point of view, it's too expensive.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <span class="hl">I think</span> the movie is very good.<br>
                                <span class="hl">In my opinion</span>, we should go to the beach.<br>
                                <span class="hl">I believe</span> that learning English is important.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Use "I think" for general opinions. Use "In my opinion" for more formal opinions.
                            </div>
                        `
                    },
                    {
                        title: 'Agreeing and Disagreeing',
                        content: `
                            <p>When someone gives an opinion, you can agree or disagree:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Agreeing</div><div class="lbl">I agree. / You're right. / That's a good point.</div></div>
                                <div class="item"><div class="big">Disagreeing</div><div class="lbl">I disagree. / I don't think so. / I'm not sure about that.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <strong>A:</strong> I think the new teacher is very kind.<br>
                                <strong>B:</strong> <span class="hl">I agree. She is very friendly.</span><br><br>
                                <strong>A:</strong> In my opinion, we should cancel the trip.<br>
                                <strong>B:</strong> <span class="hl">I disagree. I think we should go.</span>
                            </div>
                            <div class="rule-box">
                                <strong>Tip:</strong> When disagreeing, be polite. Say "I'm sorry, but I disagree" or "I see your point, but..."
                            </div>
                        `
                    },
                    {
                        title: 'Practice Dialog: Expressing Opinions',
                        content: `
                            <p>Here is a conversation about opinions:</p>
                            <div class="example-box">
                                <strong>Rina:</strong> What do you think about the new school rules?<br>
                                <strong>Andi:</strong> <span class="hl">I think</span> they are very strict.<br>
                                <strong>Rina:</strong> <span class="hl">I disagree</span>. I think they are good for us.<br>
                                <strong>Andi:</strong> <span class="hl">From my point of view</span>, we should be able to use our phones during breaks.<br>
                                <strong>Rina:</strong> I see your point, but <span class="hl">I believe</span> phones can be distracting.<br>
                                <strong>Andi:</strong> <span class="hl">You're right</span>. Maybe we should limit phone use.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Have a conversation about a topic and express different opinions.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word/Phrase</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Opinion</strong></span><span>Pendapat</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>I think</strong></span><span>Saya pikir</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>In my opinion</strong></span><span>Menurut pendapat saya</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Agree / Disagree</strong></span><span>Setuju / Tidak setuju</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 7 - CHAPTER 5: Expressing Intention and Plan
            // ============================================================
            {
                id: 'g7c5',
                title: 'Expressing Intention and Plan',
                subtitle: 'Learn to talk about future plans and intentions',
                slides: [
                    {
                        title: 'Expressing Intention with "I am going to"',
                        content: `
                            <p>We use "I am going to" to express plans or intentions for the future:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">I am going to</div><div class="lbl">I am going to study hard.</div></div>
                                <div class="item"><div class="big">She is going to</div><div class="lbl">She is going to travel to Bali.</div></div>
                                <div class="item"><div class="big">They are going to</div><div class="lbl">They are going to buy a new car.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I <span class="hl">am going to</span> visit my grandmother this weekend.<br>
                                She <span class="hl">is going to</span> study medicine at university.<br>
                                We <span class="hl">are going to</span> have a party for my birthday.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> "Going to" is used for plans that you have already made.
                            </div>
                        `
                    },
                    {
                        title: 'Expressing Intention with "I will"',
                        content: `
                            <p>We use "I will" to express a decision or promise about the future:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">I will</div><div class="lbl">I will help you.</div></div>
                                <div class="item"><div class="big">She will</div><div class="lbl">She will call you later.</div></div>
                                <div class="item"><div class="big">They will</div><div class="lbl">They will be here soon.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I <span class="hl">will</span> always remember this day.<br>
                                She <span class="hl">will</span> definitely pass the exam.<br>
                                We <span class="hl">will</span> finish the project by Friday.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> "Will" is used for decisions made at the moment of speaking or for promises.
                            </div>
                        `
                    },
                    {
                        title: 'Asking About Plans',
                        content: `
                            <p>We can ask others about their plans using these questions:</p>
                            <div class="example-box">
                                <strong>Questions</strong><br>
                                <span class="hl">What are you going to do this weekend?</span><br>
                                <span class="hl">What will you do after school?</span><br>
                                <span class="hl">Are you going to join the competition?</span><br>
                                <span class="hl">Will you come to the party?</span>
                            </div>
                            <div class="example-box">
                                <strong>Answers</strong><br>
                                I <span class="hl">am going to</span> visit my grandmother.<br>
                                I <span class="hl">will</span> go home and rest.<br>
                                Yes, I <span class="hl">am going to</span> join.<br>
                                Yes, I <span class="hl">will</span> come.
                            </div>
                            <div class="rule-box">
                                <strong>Tip:</strong> Use "going to" for planned activities and "will" for decisions or promises.
                            </div>
                        `
                    },
                    {
                        title: 'Practice: Expressing Future Plans',
                        content: `
                            <p>Let's practice talking about future plans:</p>
                            <div class="example-box">
                                <strong>My Future Plans</strong><br>
                                This weekend, I <span class="hl">am going to</span> visit my grandparents.<br>
                                I <span class="hl">am going to</span> help them in the garden.<br>
                                Next month, I <span class="hl">am going to</span> start a new hobby.<br>
                                I <span class="hl">am going to</span> learn how to play the guitar.<br>
                                After school, I <span class="hl">will</span> study for the exam.<br>
                                I <span class="hl">will</span> do my best to get good grades.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Write about your plans for the weekend, next month, or next year.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word/Phrase</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>I am going to</strong></span><span>Saya akan (rencana)</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>I will</strong></span><span>Saya akan (janji/keputusan)</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Plan</strong></span><span>Rencana</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 7 - CHAPTER 6: Combining Tenses
            // ============================================================
            {
                id: 'g7c6',
                title: 'Combining Tenses',
                subtitle: 'Learn to combine Simple Past, Present, and Future in one story',
                slides: [
                    {
                        title: 'Using Multiple Tenses in One Story',
                        content: `
                            <p>When telling a story, we often combine tenses to show different times:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Past</div><div class="lbl">I was a child.</div></div>
                                <div class="item"><div class="big">Present</div><div class="lbl">Now I am a teenager.</div></div>
                                <div class="item"><div class="big">Future</div><div class="lbl">I will become a doctor.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                When I <span class="hl">was</span> a child, I <span class="hl">lived</span> in a small village.<br>
                                Now I <span class="hl">live</span> in a big city.<br>
                                In the future, I <span class="hl">will</span> travel around the world.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Use the correct tense for each time period: Past, Present, and Future.
                            </div>
                        `
                    },
                    {
                        title: 'Telling a Complete Story',
                        content: `
                            <p>Let's write a complete story using all three tenses:</p>
                            <div class="example-box">
                                <strong>My Life Story</strong><br>
                                <span class="hl">Past:</span> I <span class="hl">was</span> born in 2010. I <span class="hl">started</span> school at age 6.<br>
                                <span class="hl">Present:</span> I <span class="hl">am</span> a student. I <span class="hl">study</span> at a junior high school.<br>
                                <span class="hl">Future:</span> I <span class="hl">will</span> go to university. I <span class="hl">am going to</span> be a doctor.
                            </div>
                            <div class="example-box">
                                <strong>Another Example:</strong><br>
                                Last year, my family <span class="hl">went</span> to Bali. We <span class="hl">visited</span> many beautiful places.<br>
                                Now, we <span class="hl">live</span> in Jakarta. We <span class="hl">are</span> happy here.<br>
                                Next year, we <span class="hl">will</span> go to Bandung for a holiday.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Write a story about your life using Past, Present, and Future tenses.
                            </div>
                        `
                    },
                    {
                        title: 'Time Markers for Each Tense',
                        content: `
                            <p>Use these time markers to show when things happen:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Past</span><span>Present</span><span>Future</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span>Yesterday</span><span>Now</span><span>Tomorrow</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span>Last week</span><span>Today</span><span>Next week</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span>In 2020</span><span>Currently</span><span>In 2030</span>
                                </div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <strong>Past:</strong> <span class="hl">Yesterday</span>, I went to school.<br>
                                <strong>Present:</strong> <span class="hl">Now</span>, I am studying English.<br>
                                <strong>Future:</strong> <span class="hl">Tomorrow</span>, I will go to the park.
                            </div>
                        `
                    },
                    {
                        title: 'Practice: Combining Tenses',
                        content: `
                            <p>Let's practice using all three tenses in one paragraph:</p>
                            <div class="example-box">
                                <strong>My Holiday</strong><br>
                                Last year, my family <span class="hl">went</span> to the beach. We <span class="hl">stayed</span> at a hotel. We <span class="hl">swam</span> in the ocean every day.<br>
                                Now, we <span class="hl">are</span> at home. I <span class="hl">miss</span> the beach. I <span class="hl">am looking</span> at photos from the holiday.<br>
                                Next year, we <span class="hl">will</span> go to the mountains. I <span class="hl">am going to</span> see snow for the first time.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Write a paragraph about your holiday using Past, Present, and Future tenses.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word/Phrase</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Past</strong></span><span>Masa lalu</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Present</strong></span><span>Masa sekarang</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Future</strong></span><span>Masa depan</span>
                                </div>
                            </div>
                        `
                    }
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
            // ============================================================
            // GRADE 8 - CHAPTER 1: Reviewing Simple Present
            // ============================================================
            {
                id: 'g8c1',
                title: 'Reviewing Simple Present',
                subtitle: 'Review the Simple Present Tense in detail',
                slides: [
                    {
                        title: 'Simple Present - Form',
                        content: `
                            <p>The Simple Present Tense is used for facts, habits, and general truths.</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Subject + Verb</div><div class="lbl">I read books every day.</div></div>
                                <div class="item"><div class="big">Subject + Verb+s</div><div class="lbl">She reads books every day.</div></div>
                                <div class="item"><div class="big">Subject + Do/Does + not + Verb</div><div class="lbl">I don't read novels.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I <span class="hl">wake up</span> at 6 AM every day.<br>
                                She <span class="hl">goes</span> to school by bus.<br>
                                They <span class="hl">eat</span> rice for lunch.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Add -s to verbs for he/she/it. Use "do" for I/you/we/they, "does" for he/she/it.
                            </div>
                        `
                    },
                    {
                        title: 'Simple Present - Usage',
                        content: `
                            <p>We use the Simple Present in these situations:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Facts</div><div class="lbl">Water boils at 100 degrees.</div></div>
                                <div class="item"><div class="big">Habits</div><div class="lbl">I exercise every morning.</div></div>
                                <div class="item"><div class="big">General Truths</div><div class="lbl">The sun rises in the east.</div></div>
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Feelings</div><div class="lbl">I love my family.</div></div>
                                <div class="item"><div class="big">Schedules</div><div class="lbl">The bus leaves at 7 AM.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <span class="hl">Fact:</span> The earth is round.<br>
                                <span class="hl">Habit:</span> I drink coffee every morning.<br>
                                <span class="hl">Schedule:</span> The store opens at 9 AM.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Use the Simple Present for things that are always true or happen regularly.
                            </div>
                        `
                    },
                    {
                        title: 'Simple Present - Questions',
                        content: `
                            <p>We form questions in the Simple Present using "Do" and "Does":</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Do + Subject + Verb?</div><div class="lbl">Do you like coffee?</div></div>
                                <div class="item"><div class="big">Does + Subject + Verb?</div><div class="lbl">Does she speak English?</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <span class="hl">Do</span> you live in Jakarta?<br>
                                <span class="hl">Does</span> she work at a hospital?<br>
                                <span class="hl">Do</span> they eat meat?
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Use "Do" with I/you/we/they. Use "Does" with he/she/it.
                            </div>
                        `
                    },
                    {
                        title: 'Practice: Simple Present',
                        content: `
                            <p>Let's practice using the Simple Present Tense:</p>
                            <div class="example-box">
                                <strong>My Daily Life</strong><br>
                                I <span class="hl">wake up</span> at 6 AM.<br>
                                I <span class="hl">take</span> a shower.<br>
                                I <span class="hl">have</span> breakfast with my family.<br>
                                I <span class="hl">go</span> to school at 7 AM.<br>
                                I <span class="hl">study</span> many subjects.<br>
                                I <span class="hl">like</span> English and Math.<br>
                                I <span class="hl">go</span> home at 2 PM.<br>
                                I <span class="hl">do</span> my homework in the afternoon.<br>
                                I <span class="hl">watch</span> TV at night.<br>
                                I <span class="hl">sleep</span> at 10 PM.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Write about your daily life using the Simple Present Tense.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word/Phrase</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Always</strong></span><span>Selalu</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Usually</strong></span><span>Biasanya</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Never</strong></span><span>Tidak pernah</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Every day</strong></span><span>Setiap hari</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 8 - CHAPTER 2: Reviewing Simple Past
            // ============================================================
            {
                id: 'g8c2',
                title: 'Reviewing Simple Past',
                subtitle: 'Review the Simple Past Tense in detail',
                slides: [
                    {
                        title: 'Simple Past - Form',
                        content: `
                            <p>The Simple Past Tense is used for actions that happened and finished in the past.</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Regular Verbs</div><div class="lbl">play - played, walk - walked</div></div>
                                <div class="item"><div class="big">Irregular Verbs</div><div class="lbl">go - went, eat - ate, buy - bought</div></div>
                                <div class="item"><div class="big">Subject + Verb Past</div><div class="lbl">I played football yesterday.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Regular Verbs:</strong><br>
                                I <span class="hl">walked</span> to school.<br>
                                She <span class="hl">studied</span> for the test.<br>
                                We <span class="hl">played</span> together.
                            </div>
                            <div class="example-box">
                                <strong>Irregular Verbs:</strong><br>
                                I <span class="hl">went</span> to the market.<br>
                                She <span class="hl">ate</span> breakfast.<br>
                                They <span class="hl">bought</span> new shoes.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Regular verbs add -ed. Irregular verbs have their own past forms.
                            </div>
                        `
                    },
                    {
                        title: 'Simple Past - Usage',
                        content: `
                            <p>We use the Simple Past in these situations:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Completed Actions</div><div class="lbl">I graduated in 2022.</div></div>
                                <div class="item"><div class="big">Past Habits</div><div class="lbl">I played football every day.</div></div>
                                <div class="item"><div class="big">Past Facts</div><div class="lbl">He was a famous singer.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I <span class="hl">started</span> school when I was 6.<br>
                                She <span class="hl">lived</span> in Bandung for 5 years.<br>
                                They <span class="hl">visited</span> their grandmother last week.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Use the Simple Past for actions that are completely finished in the past.
                            </div>
                        `
                    },
                    {
                        title: 'Simple Past - Questions',
                        content: `
                            <p>We form questions in the Simple Past using "Did":</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Did + Subject + Verb Base?</div><div class="lbl">Did you go to the party?</div></div>
                                <div class="item"><div class="big">Did + Subject + Verb Base?</div><div class="lbl">Did she eat lunch?</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                <span class="hl">Did</span> you visit the museum?<br>
                                <span class="hl">Did</span> she study for the exam?<br>
                                <span class="hl">Did</span> they arrive on time?
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Always use the base form of the verb after "Did". Example: Did you <strong>go</strong>? (not "went")
                            </div>
                        `
                    },
                    {
                        title: 'Practice: Simple Past',
                        content: `
                            <p>Let's practice using the Simple Past Tense:</p>
                            <div class="example-box">
                                <strong>My Holiday</strong><br>
                                Last month, I <span class="hl">went</span> to Bali with my family.<br>
                                We <span class="hl">stayed</span> at a beautiful hotel.<br>
                                We <span class="hl">visited</span> many temples.<br>
                                We <span class="hl">ate</span> delicious food.<br>
                                I <span class="hl">bought</span> souvenirs for my friends.<br>
                                I <span class="hl">swam</span> in the ocean every day.<br>
                                We <span class="hl">had</span> a wonderful time.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Write about a holiday or an event that happened in the past.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word/Phrase</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Yesterday</strong></span><span>Kemarin</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Last night</strong></span><span>Tadi malam</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>In 2023</strong></span><span>Pada tahun 2023</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 8 - CHAPTER 3: Reviewing Simple Future
            // ============================================================
            {
                id: 'g8c3',
                title: 'Reviewing Simple Future',
                subtitle: 'Review the Simple Future Tense in detail',
                slides: [
                    {
                        title: 'Simple Future with "Will"',
                        content: `
                            <p>We use "will" to talk about the future. It is used for predictions, promises, and decisions made at the moment.</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Subject + will + Verb</div><div class="lbl">I will go to school tomorrow.</div></div>
                                <div class="item"><div class="big">Subject + will not + Verb</div><div class="lbl">She won't come to the party.</div></div>
                                <div class="item"><div class="big">Will + Subject + Verb?</div><div class="lbl">Will you be there?</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I <span class="hl">will</span> call you later.<br>
                                She <span class="hl">will</span> arrive at 8 PM.<br>
                                They <span class="hl">will</span> finish the project by Friday.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> "Will" is used for decisions made at the moment, predictions, and promises.
                            </div>
                        `
                    },
                    {
                        title: 'Simple Future with "Going to"',
                        content: `
                            <p>We use "going to" for plans and intentions that we have already made.</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Subject + am/is/are + going to + Verb</div><div class="lbl">I am going to study hard.</div></div>
                                <div class="item"><div class="big">Subject + am/is/are + not + going to + Verb</div><div class="lbl">She isn't going to come.</div></div>
                                <div class="item"><div class="big">Am/Is/Are + Subject + going to + Verb?</div><div class="lbl">Are you going to join us?</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I <span class="hl">am going to</span> visit my grandmother this weekend.<br>
                                She <span class="hl">is going to</span> start a new job next month.<br>
                                They <span class="hl">are going to</span> buy a new house.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> "Going to" is used for plans that you have already decided to do.
                            </div>
                        `
                    },
                    {
                        title: 'Comparing "Will" and "Going to"',
                        content: `
                            <p>Both "will" and "going to" talk about the future, but they are used differently:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Situation</span><span>Use "Will"</span><span>Use "Going to"</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span>Decision at the moment</span><span>I'll call you.</span><span> </span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span>Planned decision</span><span> </span><span>I'm going to travel.</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span>Prediction</span><span>It will rain.</span><span>It's going to rain.</span>
                                </div>
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Use "will" for spontaneous decisions and "going to" for planned actions.
                            </div>
                        `
                    },
                    {
                        title: 'Practice: Simple Future',
                        content: `
                            <p>Let's practice using the Simple Future Tense:</p>
                            <div class="example-box">
                                <strong>My Future Plans</strong><br>
                                I <span class="hl">am going to</span> study English every day.<br>
                                I <span class="hl">am going to</span> read more books.<br>
                                I <span class="hl">will</span> try to be a better student.<br>
                                I <span class="hl">am going to</span> exercise regularly.<br>
                                I <span class="hl">will</span> always be kind to others.<br>
                                I <span class="hl">am going to</span> travel to many countries.<br>
                                I <span class="hl">will</span> never give up on my dreams.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Write about your future plans using "will" and "going to".
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word/Phrase</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Tomorrow</strong></span><span>Besok</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Next week</strong></span><span>Minggu depan</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>In the future</strong></span><span>Di masa depan</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 8 - CHAPTER 4: Introducing Present Perfect
            // ============================================================
            {
                id: 'g8c4',
                title: 'Introducing Present Perfect',
                subtitle: 'Learn about the Present Perfect Tense',
                slides: [
                    {
                        title: 'What is the Present Perfect Tense?',
                        content: `
                            <p>The Present Perfect Tense connects the past with the present. It is used for:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Past actions with present results</div><div class="lbl">I have lost my key. (I don't have it now.)</div></div>
                                <div class="item"><div class="big">Life experiences</div><div class="lbl">She has visited Bali.</div></div>
                                <div class="item"><div class="big">Actions that started in the past and continue now</div><div class="lbl">I have lived here for 5 years.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I <span class="hl">have eaten</span> lunch. (I'm not hungry now.)<br>
                                She <span class="hl">has lived</span> in Jakarta since 2020.<br>
                                They <span class="hl">have visited</span> many countries.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> The Present Perfect uses "have" or "has" + past participle (V3).
                            </div>
                        `
                    },
                    {
                        title: 'Form of Present Perfect',
                        content: `
                            <p>The Present Perfect is formed with "have/has" + past participle (V3):</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Subject + have/has + V3</div><div class="lbl">I have finished my homework.</div></div>
                                <div class="item"><div class="big">Subject + haven't/hasn't + V3</div><div class="lbl">She hasn't arrived yet.</div></div>
                                <div class="item"><div class="big">Have/Has + Subject + V3?</div><div class="lbl">Have you eaten?</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I <span class="hl">have seen</span> that movie.<br>
                                She <span class="hl">has written</span> a letter.<br>
                                They <span class="hl">have bought</span> a new car.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Use "have" with I/you/we/they. Use "has" with he/she/it.
                            </div>
                        `
                    },
                    {
                        title: 'Common Past Participles (V3)',
                        content: `
                            <p>Here are some common irregular past participles:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Base (V1)</span><span>Past (V2)</span><span>Past Participle (V3)</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span>go</span><span>went</span><span><strong>gone</strong></span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span>eat</span><span>ate</span><span><strong>eaten</strong></span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span>write</span><span>wrote</span><span><strong>written</strong></span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span>see</span><span>saw</span><span><strong>seen</strong></span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span>buy</span><span>bought</span><span><strong>bought</strong></span>
                                </div>
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> For regular verbs, the past participle is the same as the past tense (V2 = V3).
                            </div>
                        `
                    },
                    {
                        title: 'Practice: Present Perfect',
                        content: `
                            <p>Let's practice using the Present Perfect Tense:</p>
                            <div class="example-box">
                                <strong>My Life Experiences</strong><br>
                                I <span class="hl">have visited</span> Bali twice.<br>
                                I <span class="hl">have eaten</span> many different foods.<br>
                                I <span class="hl">have read</span> many books.<br>
                                I <span class="hl">have learned</span> English since I was 10.<br>
                                I <span class="hl">have seen</span> a lot of movies.<br>
                                I <span class="hl">have never been</span> to Australia.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Write about your life experiences using the Present Perfect Tense.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word/Phrase</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Already</strong></span><span>Sudah</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Yet</strong></span><span>Belum</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Ever</strong></span><span>Pernah</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Never</strong></span><span>Tidak pernah</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 8 - CHAPTER 5: Combining Past and Perfect
            // ============================================================
            {
                id: 'g8c5',
                title: 'Combining Past and Perfect',
                subtitle: 'Learn to combine Simple Past and Present Perfect',
                slides: [
                    {
                        title: 'Simple Past vs Present Perfect',
                        content: `
                            <p>The Simple Past and Present Perfect are both used for past actions, but they are different:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Aspect</span><span>Simple Past</span><span>Present Perfect</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span>Time</span><span>Specific time</span><span>No specific time</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span>Example</span><span>I went to Bali in 2020.</span><span>I have been to Bali.</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span>Usage</span><span>Finished action</span><span>Action with present result</span>
                                </div>
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Use Simple Past for specific times in the past. Use Present Perfect for experiences and actions with present results.
                            </div>
                        `
                    },
                    {
                        title: 'Using Both Tenses in One Story',
                        content: `
                            <p>We often use both tenses in a story to show different types of past actions:</p>
                            <div class="example-box">
                                <strong>My Experience</strong><br>
                                I <span class="hl">have visited</span> many cities in Indonesia.<br>
                                I <span class="hl">went</span> to Bali in 2022.<br>
                                I <span class="hl">have never been</span> to Papua.<br>
                                I <span class="hl">started</span> learning English when I was in grade 4.<br>
                                I <span class="hl">have learned</span> English for 4 years now.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Use Simple Past for specific past events. Use Present Perfect for experiences and actions with present relevance.
                            </div>
                        `
                    },
                    {
                        title: 'Practice: Combining Tenses',
                        content: `
                            <p>Let's practice using both tenses together:</p>
                            <div class="example-box">
                                <strong>My Life Experience</strong><br>
                                I <span class="hl">have traveled</span> to many places.<br>
                                Last year, I <span class="hl">went</span> to Japan.<br>
                                I <span class="hl">have eaten</span> many different foods.<br>
                                I <span class="hl">tried</span> sushi for the first time in Japan.<br>
                                I <span class="hl">have never tried</span> raw fish before that.<br>
                                I <span class="hl">loved</span> it immediately.<br>
                                I <span class="hl">have visited</span> Japan twice now.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Write about your experiences using both Simple Past and Present Perfect.
                            </div>
                        `
                    },
                    {
                        title: 'Common Mistakes to Avoid',
                        content: `
                            <p>Here are some common mistakes when combining these tenses:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Mistake</span><span>Correction</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span>I <strong>have went</strong> to Bali.</span><span>I <strong>have gone</strong> to Bali.</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span>I <strong>have seen</strong> the movie <strong>yesterday</strong>.</span><span>I <strong>saw</strong> the movie yesterday.</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span>She <strong>has</strong> not <strong>went</strong> to school.</span><span>She <strong>has</strong> not <strong>gone</strong> to school.</span>
                                </div>
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Use V3 (past participle) with "have/has". Use V2 (past tense) without "have/has".
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word/Phrase</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>In 2020</strong></span><span>Pada tahun 2020</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Since</strong></span><span>Sejak</span>
                                </div>
                            </div>
                        `
                    }
                ]
            },

            // ============================================================
            // GRADE 8 - CHAPTER 6: Combining All Tenses
            // ============================================================
            {
                id: 'g8c6',
                title: 'Combining All Tenses',
                subtitle: 'Learn to combine Past, Present, and Future in one story',
                slides: [
                    {
                        title: 'Combining Past, Present, and Future',
                        content: `
                            <p>In a complete story, we use all three tenses to show different time periods:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Past</div><div class="lbl">I was a child.</div></div>
                                <div class="item"><div class="big">Present</div><div class="lbl">I am a student.</div></div>
                                <div class="item"><div class="big">Future</div><div class="lbl">I will be a doctor.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>My Life Story</strong><br>
                                When I <span class="hl">was</span> a child, I <span class="hl">wanted</span> to be a pilot.<br>
                                Now, I <span class="hl">am</span> a student.<br>
                                In the future, I <span class="hl">will</span> become a doctor.<br>
                                I <span class="hl">have studied</span> hard to achieve my dreams.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Use the correct tense for each time period: Past, Present, and Future.
                            </div>
                        `
                    },
                    {
                        title: 'Complete Story with All Tenses',
                        content: `
                            <p>Let's write a complete story using all tenses:</p>
                            <div class="example-box">
                                <strong>My Journey in English</strong><br>
                                I <span class="hl">started</span> learning English when I was 10.<br>
                                I <span class="hl">have studied</span> English for 3 years.<br>
                                Now, I <span class="hl">am</span> in grade 8.<br>
                                I <span class="hl">am studying</span> English every day.<br>
                                I <span class="hl">will</span> continue learning English.<br>
                                I <span class="hl">am going to</span> become fluent in English.<br>
                                I <span class="hl">will</span> travel to England one day.<br>
                                I <span class="hl">have always wanted</span> to visit London.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Write a complete story about your life using Past, Present, and Future tenses.
                            </div>
                        `
                    },
                    {
                        title: 'Using "Since" and "For" with Perfect Tenses',
                        content: `
                            <p>"Since" and "For" are used with Present Perfect to show duration:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Since + point in time</div><div class="lbl">I have studied English since 2020.</div></div>
                                <div class="item"><div class="big">For + period of time</div><div class="lbl">I have studied English for 3 years.</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong><br>
                                I have lived here <span class="hl">since</span> 2018.<br>
                                I have lived here <span class="hl">for</span> 5 years.<br>
                                She has worked at the hospital <span class="hl">since</span> 2021.<br>
                                She has worked there <span class="hl">for</span> 2 years.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> "Since" is used with a specific point in time (2020, Monday). "For" is used with a period of time (5 years, 2 hours).
                            </div>
                        `
                    },
                    {
                        title: 'Final Practice: All Tenses',
                        content: `
                            <p>Let's practice using all tenses in one paragraph:</p>
                            <div class="example-box">
                                <strong>My Life Now and Beyond</strong><br>
                                I <span class="hl">was</span> born in 2010.<br>
                                I <span class="hl">started</span> school when I was 6.<br>
                                I <span class="hl">have studied</span> many subjects at school.<br>
                                I <span class="hl">am</span> in grade 8 now.<br>
                                I <span class="hl">love</span> learning English.<br>
                                I <span class="hl">am going to</span> study English more.<br>
                                I <span class="hl">will</span> become an English teacher.<br>
                                I <span class="hl">will</span> help others learn English.<br>
                                I <span class="hl">have always wanted</span> to teach.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Write about your life and future using Past, Present, and Future tenses.
                            </div>
                        `
                    },
                    {
                        title: 'Key Vocabulary',
                        content: `
                            <p>Here are the important words from this lesson:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Word/Phrase</span><span>Meaning</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Since</strong></span><span>Sejak</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>For</strong></span><span>Selama</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>Already</strong></span><span>Sudah</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>Yet</strong></span><span>Belum</span>
                                </div>
                            </div>
                        `
                    }
                ]
            }
        ]
    }
};
