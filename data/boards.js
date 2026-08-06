// ============================================================
// ENGWARD LAB — BOARD DATA
// ============================================================

const boardsData = {
    // ============================================================
    // GRADE 4
    // ============================================================
    grade4: {
        label: 'Grade 4',
        chapters: [
            {
                id: 'g4c1',
                title: 'Nouns Around Me',
                subtitle: 'People, Things, and Places',
                slides: [
                    {
                        title: 'What is a Noun?',
                        content: `
                            <p>A <strong>noun</strong> is a word that names a <strong>person, thing, or place</strong>.</p>
                            <div class="rule-box">
                                <strong>Remember:</strong> Everything around you has a name. That name is a noun!
                            </div>
                            <div class="grid-3">
                                <div class="item"><div class="big">Person</div><div class="lbl">teacher, student, mother</div></div>
                                <div class="item"><div class="big">Thing</div><div class="lbl">book, table, pencil</div></div>
                                <div class="item"><div class="big">Place</div><div class="lbl">school, park, house</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong> <span class="hl">teacher</span>, <span class="hl">book</span>, <span class="hl">school</span>
                            </div>
                        `
                    },
                    {
                        title: 'Nouns in Sentences',
                        content: `
                            <p>Nouns can be the <strong>subject</strong> (the doer) or the <strong>object</strong> (the receiver) in a sentence.</p>
                            <div class="example-box">
                                <strong>Subject:</strong> The <span class="hl">teacher</span> is reading.<br>
                                <strong>Object:</strong> I see the <span class="hl">book</span>.
                            </div>
                            <div class="rule-box">
                                <strong>Tip:</strong> Look for words that name people, things, or places. Those are nouns!
                            </div>
                            <div class="example-box">
                                <strong>More examples:</strong><br>
                                My <span class="hl">family</span> lives in a <span class="hl">house</span>.<br>
                                The <span class="hl">cat</span> sleeps on the <span class="hl">bed</span>.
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
            {
                id: 'g5c1',
                title: 'Nouns Around Me',
                subtitle: 'Identifying Nouns in Sentences',
                slides: [
                    {
                        title: 'What is a Noun? (Review)',
                        content: `
                            <p>A <strong>noun</strong> is a word that names a <strong>person, thing, or place</strong>.</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Person</div><div class="lbl">doctor, student, Rina</div></div>
                                <div class="item"><div class="big">Thing</div><div class="lbl">book, pencil, car</div></div>
                                <div class="item"><div class="big">Place</div><div class="lbl">school, Jakarta, home</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong> <span class="hl">dog</span>, <span class="hl">happiness</span>, <span class="hl">Jakarta</span>
                            </div>
                            <div class="rule-box">
                                <strong>Note:</strong> Nouns can be concrete (you can touch them) or abstract (ideas/feelings).
                            </div>
                        `
                    },
                    {
                        title: 'Common vs Proper Nouns',
                        content: `
                            <p><strong>Common nouns</strong> are general names.</p>
                            <p><strong>Proper nouns</strong> are specific names (always capitalized).</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Common</div><div class="lbl">city, girl, teacher</div></div>
                                <div class="item"><div class="big">Proper</div><div class="lbl">Jakarta, Rina, Mr. Ahmad</div></div>
                                <div class="item"><div class="big">Example</div><div class="lbl">"I live in <span class="hl">Jakarta</span>."</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Common:</strong> <span class="hl">teacher</span>, <span class="hl">school</span><br>
                                <strong>Proper:</strong> <span class="hl">Mr. Ahmad</span>, <span class="hl">SMP 1</span>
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
            {
                id: 'g6c1',
                title: 'Nouns, Pronouns, and Verbs',
                subtitle: 'Comprehensive Review',
                slides: [
                    {
                        title: 'Parts of Speech Review',
                        content: `
                            <p>Let's review three important parts of speech:</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Noun</div><div class="lbl">Names a person, thing, or place</div></div>
                                <div class="item"><div class="big">Pronoun</div><div class="lbl">Replaces a noun (he, she, it)</div></div>
                                <div class="item"><div class="big">Verb</div><div class="lbl">Shows action or state</div></div>
                            </div>
                            <div class="example-box">
                                <strong>Example:</strong> <span class="hl">She</span> (pronoun) <span class="hl">runs</span> (verb) to the <span class="hl">park</span> (noun).
                            </div>
                        `
                    },
                    {
                        title: 'Nouns, Pronouns, and Verbs in Sentences',
                        content: `
                            <p>In every sentence, you'll find these parts working together.</p>
                            <div class="example-box">
                                <strong>Subject:</strong> The <span class="hl">cat</span> (noun) <span class="hl">jumped</span> (verb).<br>
                                <strong>Subject Pronoun:</strong> <span class="hl">She</span> (pronoun) <span class="hl">jumped</span> (verb).
                            </div>
                            <div class="rule-box">
                                <strong>Tip:</strong> Pronouns help us avoid repeating the same noun over and over.
                            </div>
                            <div class="example-box">
                                <strong>Without pronoun:</strong> Rina likes Rina's new book.<br>
                                <strong>With pronoun:</strong> Rina likes <span class="hl">her</span> new book.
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
            {
                id: 'g7c1',
                title: 'I Am and I Was',
                subtitle: 'Talking About Myself — Now and Then',
                slides: [
                    {
                        title: 'To Be — Present vs Past',
                        content: `
                            <p><strong>To Be</strong> is a linking verb that connects the subject to a description.</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">Present</div><div class="lbl">am, is, are</div></div>
                                <div class="item"><div class="big">Past</div><div class="lbl">was, were</div></div>
                                <div class="item"><div class="big">Example</div><div class="lbl">I <span class="hl">am</span> happy → I <span class="hl">was</span> happy</div></div>
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Use <strong>am/is/are</strong> for now, <strong>was/were</strong> for yesterday or before.
                            </div>
                        `
                    },
                    {
                        title: 'Using I Am and I Was',
                        content: `
                            <p><strong>I am</strong> = about yourself now.</p>
                            <p><strong>I was</strong> = about yourself in the past.</p>
                            <div class="example-box">
                                <strong>Now:</strong> I <span class="hl">am</span> a student.<br>
                                <strong>Past:</strong> I <span class="hl">was</span> a child.
                            </div>
                            <div class="example-box">
                                <strong>Now:</strong> I <span class="hl">am</span> tired today.<br>
                                <strong>Past:</strong> I <span class="hl">was</span> tired yesterday.
                            </div>
                            <div class="rule-box">
                                <strong>Practice:</strong> Think about how you were last year vs now!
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
            {
                id: 'g8c1',
                title: 'I Am a Student (Articles)',
                subtitle: 'a / an / the — Definite and Indefinite Articles',
                slides: [
                    {
                        title: 'What are Articles?',
                        content: `
                            <p><strong>Articles</strong> are words that come before nouns. They tell us if the noun is specific or general.</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">a</div><div class="lbl">Indefinite (consonants)</div></div>
                                <div class="item"><div class="big">an</div><div class="lbl">Indefinite (vowels)</div></div>
                                <div class="item"><div class="big">the</div><div class="lbl">Definite (specific)</div></div>
                            </div>
                            <div class="rule-box">
                                <strong>Key Idea:</strong> <strong>a/an</strong> = "one of many" (general). <strong>the</strong> = "that specific one" (specific).
                            </div>
                        `
                    },
                    {
                        title: 'Article "a"',
                        content: `
                            <p>Use <strong>a</strong> before words that start with a <strong>consonant sound</strong>.</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">a <strong>book</strong></div></div>
                                <div class="item"><div class="big">a <strong>teacher</strong></div></div>
                                <div class="item"><div class="big">a <strong>student</strong></div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong> I see <span class="hl">a</span> bird. She is <span class="hl">a</span> doctor.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Consonants = b, c, d, f, g, h, j, k, l, m, n, p, q, r, s, t, v, w, x, y, z.
                            </div>
                        `
                    },
                    {
                        title: 'Article "an"',
                        content: `
                            <p>Use <strong>an</strong> before words that start with a <strong>vowel sound</strong>.</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">an <strong>apple</strong></div></div>
                                <div class="item"><div class="big">an <strong>engineer</strong></div></div>
                                <div class="item"><div class="big">an <strong>hour</strong></div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong> I ate <span class="hl">an</span> apple. She is <span class="hl">an</span> engineer.
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> Vowels = a, e, i, o, u. But it's about the <strong>sound</strong>, not just the letter.
                            </div>
                            <div class="example-box">
                                <strong>Special Case:</strong> <span class="hl">an</span> hour (h is silent, so vowel sound).
                            </div>
                        `
                    },
                    {
                        title: 'Article "the"',
                        content: `
                            <p>Use <strong>the</strong> when the noun is <strong>specific</strong> or already known.</p>
                            <div class="grid-3">
                                <div class="item"><div class="big">the <strong>sun</strong></div></div>
                                <div class="item"><div class="big">the <strong>moon</strong></div></div>
                                <div class="item"><div class="big">the <strong>book</strong></div></div>
                            </div>
                            <div class="example-box">
                                <strong>Examples:</strong> <span class="hl">The</span> sun is hot. Where is <span class="hl">the</span> book I gave you?
                            </div>
                            <div class="rule-box">
                                <strong>Rule:</strong> Use <strong>the</strong> when the listener already knows which one you're talking about.
                            </div>
                        `
                    },
                    {
                        title: 'Summary: a / an / the',
                        content: `
                            <p>Here's a quick recap of the three articles:</p>
                            <div style="background:rgba(255,255,255,0.04);border-radius:8px;padding:12px 16px;margin:8px 0;">
                                <div style="display:grid;grid-template-columns:1fr 2fr 2fr;gap:6px;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.06);padding-bottom:6px;font-weight:700;color:#e8edf5;">
                                    <span>Article</span><span>When to Use</span><span>Example</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>a</strong></span><span>Consonant sound (general)</span><span>a book</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr 2fr;gap:6px;font-size:13px;padding:4px 0;border-bottom:1px solid rgba(255,255,255,0.04);">
                                    <span><strong>an</strong></span><span>Vowel sound (general)</span><span>an apple</span>
                                </div>
                                <div style="display:grid;grid-template-columns:1fr 2fr 2fr;gap:6px;font-size:13px;padding:4px 0;">
                                    <span><strong>the</strong></span><span>Specific / already known</span><span>the sun</span>
                                </div>
                            </div>
                            <div class="rule-box">
                                <strong>Remember:</strong> <strong>a/an</strong> = "one of many" (introducing something new). <strong>the</strong> = "that specific one" (already known).
                            </div>
                        `
                    }
                ]
            }
        ]
    }
};