// ============================================================
// ENGWARD LAB — MAIN JS (FINAL REVISI)
// ============================================================

// ============================================================
// STATE
// ============================================================
let state = {
    currentGrade: 'grade4',
    currentChapter: null,
    currentSlide: 0,
    playerName: '',
    playerClass: '',
    quizIndex: 0,
    score: 0,
    totalQuestions: 0,
    answers: [],
    isAnswered: false,
    quizData: null,
    boardData: null,
    isSkipped: false,
    questionQueue: [],
    originalQuestions: [],
    currentQuestionIndex: 0,
    isResultShown: false,
    quizCompleted: false
};

// ============================================================
// DOM REFS
// ============================================================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const pageHome = $('#pageHome');
const pageChapters = $('#pageChapters');
const pageBoard = $('#pageBoard');
const pageRegister = $('#pageRegister');
const pageQuiz = $('#pageQuiz');
const pageResult = $('#pageResult');

const gradeGrid = $('#gradeGrid');
const chapterList = $('#chapterList');
const chaptersTitle = $('#chaptersTitle');
const chaptersSub = $('#chaptersSub');

const boardSlides = $('#boardSlides');
const boardDots = $('#boardDots');
const boardPrev = $('#boardPrev');
const boardNext = $('#boardNext');
const boardTitle = $('#boardTitle');
const boardSub = $('#boardSub');
const boardStartQuiz = $('#boardStartQuiz');

const regName = $('#regName');
const regClass = $('#regClass');
const regStartQuiz = $('#regStartQuiz');

const quizBox = $('#quizBox');
const quizTitle = $('#quizTitle');
const quizSub = $('#quizSub');
const exitQuizBtn = $('#exitQuizBtn');

const resultBox = $('#resultBox');
const resultSub = $('#resultSub');

const modalOverlay = $('#modalOverlay');
const modalTitle = $('#modalTitle');
const modalDesc = $('#modalDesc');
const modalCancel = $('#modalCancel');
const modalConfirm = $('#modalConfirm');

// ============================================================
// NAVIGATION HELPERS
// ============================================================
function showPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    page.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showHome() {
    showPage(pageHome);
}

function getChapterData(grade, chapterId) {
    const gradeData = boardsData[grade];
    if (!gradeData) return null;
    return gradeData.chapters.find(ch => ch.id === chapterId) || null;
}

function getQuizData(grade, chapterId) {
    const gradeData = quizzesData[grade];
    if (!gradeData) return null;
    return gradeData.chapters.find(ch => ch.id === chapterId) || null;
}

function getAllChapters(grade) {
    const gradeData = boardsData[grade];
    if (!gradeData) return [];
    return gradeData.chapters;
}

// ============================================================
// SHUFFLE (Fisher-Yates)
// ============================================================
function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// ============================================================
// MODAL
// ============================================================
let modalCallback = null;

function showModal(title, desc, confirmText, callback) {
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalConfirm.textContent = confirmText || 'Yes, Leave';
    modalCallback = callback;
    modalOverlay.classList.add('active');
}

function hideModal() {
    modalOverlay.classList.remove('active');
    modalCallback = null;
}

modalCancel.addEventListener('click', hideModal);
modalConfirm.addEventListener('click', function() {
    if (modalCallback) modalCallback();
    hideModal();
});

modalOverlay.addEventListener('click', function(e) {
    if (e.target === this) hideModal();
});

// ============================================================
// HOME
// ============================================================
function renderHome() {
    const grades = [
        { key: 'grade4', label: 'Grade 4', desc: 'Basic Nouns & To Be' },
        { key: 'grade5', label: 'Grade 5', desc: 'Nouns, Pronouns & Verbs' },
        { key: 'grade6', label: 'Grade 6', desc: 'Review & Comparatives' },
        { key: 'grade7', label: 'Grade 7', desc: 'Modals & Daily Routine' },
        { key: 'grade8', label: 'Grade 8', desc: 'Articles & Tenses' }
    ];

    gradeGrid.innerHTML = '';
    grades.forEach(g => {
        const chapters = getAllChapters(g.key);
        const available = chapters.length > 0;
        const card = document.createElement('div');
        card.className = 'grade-card';
        card.innerHTML = `
            <span class="badge ${available ? 'available' : ''}">${available ? 'Available' : 'Coming Soon'}</span>
            <div class="number">${g.key.replace('grade', '')}</div>
            <div class="label">${g.label}</div>
            <div class="desc">${g.desc}</div>
            <div class="arrow ${available ? '' : 'arrow-muted'}">${available ? 'Explore →' : 'In Development'}</div>
        `;
        if (available) {
            card.addEventListener('click', () => showChapters(g.key));
        } else {
            card.style.cursor = 'default';
        }
        gradeGrid.appendChild(card);
    });
}

// ============================================================
// HEADER: Klik logo ke Home
// ============================================================
document.getElementById('homeLink').addEventListener('click', () => {
    showHome();
});

// ============================================================
// CHAPTERS
// ============================================================
function showChapters(grade) {
    state.currentGrade = grade;
    const chapters = getAllChapters(grade);
    const gradeLabel = grade.replace('grade', 'Grade ');

    chaptersTitle.textContent = gradeLabel;
    chaptersSub.textContent = 'Select a chapter to start learning.';
    showPage(pageChapters);

    chapterList.innerHTML = '';
    chapters.forEach((ch, idx) => {
        const item = document.createElement('div');
        item.className = 'chapter-item';
        item.innerHTML = `
            <div class="info">
                <div class="title">${idx + 1}. ${ch.title}</div>
                <div class="sub">${ch.subtitle}</div>
            </div>
            <div class="actions">
                <button class="btn btn-secondary btn-sm" data-action="board" data-id="${ch.id}">Materi</button>
                <button class="btn btn-primary btn-sm" data-action="quiz" data-id="${ch.id}">Quiz</button>
            </div>
        `;
        item.querySelector('[data-action="board"]').addEventListener('click', () => {
            state.currentChapter = ch.id;
            state.currentSlide = 0;
            showBoard();
        });
        item.querySelector('[data-action="quiz"]').addEventListener('click', () => {
            state.currentChapter = ch.id;
            showRegister();
        });
        chapterList.appendChild(item);
    });

    document.getElementById('backHomeBtn').addEventListener('click', () => {
        showHome();
    });
}

// ============================================================
// BOARD
// ============================================================
function showBoard() {
    const data = getChapterData(state.currentGrade, state.currentChapter);
    if (!data) return;

    state.boardData = data;
    boardTitle.textContent = data.title;
    boardSub.textContent = data.subtitle;
    showPage(pageBoard);

    renderBoardSlides();
    updateBoardNav();

    boardStartQuiz.onclick = () => {
        showRegister();
    };

    document.getElementById('backChaptersBtn').onclick = () => {
        showChapters(state.currentGrade);
    };
}

function renderBoardSlides() {
    const data = state.boardData;
    if (!data || !data.slides) return;

    boardSlides.innerHTML = '';
    data.slides.forEach((slide, idx) => {
        const div = document.createElement('div');
        div.className = `board-slide ${idx === 0 ? 'active' : ''}`;
        div.dataset.index = idx;
        div.innerHTML = `
            <h3>${slide.title}</h3>
            <div class="slide-content">${slide.content}</div>
        `;
        boardSlides.appendChild(div);
    });

    boardDots.innerHTML = '';
    data.slides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.className = `board-dot ${idx === 0 ? 'active' : ''}`;
        dot.dataset.index = idx;
        dot.addEventListener('click', () => goToSlide(idx));
        boardDots.appendChild(dot);
    });
}

function goToSlide(idx) {
    const slides = boardSlides.querySelectorAll('.board-slide');
    const dots = boardDots.querySelectorAll('.board-dot');
    const total = slides.length;

    if (idx < 0) idx = 0;
    if (idx >= total) idx = total - 1;

    state.currentSlide = idx;

    slides.forEach((s, i) => s.classList.toggle('active', i === idx));
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));

    updateBoardNav();
}

function updateBoardNav() {
    const total = boardSlides.querySelectorAll('.board-slide').length;
    boardPrev.disabled = state.currentSlide === 0;
    boardNext.disabled = state.currentSlide === total - 1;
}

boardPrev.addEventListener('click', () => goToSlide(state.currentSlide - 1));
boardNext.addEventListener('click', () => goToSlide(state.currentSlide + 1));

document.addEventListener('keydown', (e) => {
    if (!pageBoard.classList.contains('active')) return;
    if (e.key === 'ArrowLeft') goToSlide(state.currentSlide - 1);
    if (e.key === 'ArrowRight') goToSlide(state.currentSlide + 1);
});

// ============================================================
// REGISTER
// ============================================================
function showRegister() {
    showPage(pageRegister);
    regName.value = '';
    regClass.value = '';
    regName.focus();

    document.getElementById('backBoardBtn').onclick = () => {
        showBoard();
    };

    regStartQuiz.onclick = () => {
        const name = regName.value.trim();
        const cls = regClass.value.trim();
        if (!name || !cls) {
            alert('Please fill in both Name and Class.');
            return;
        }
        state.playerName = name;
        state.playerClass = cls;
        startQuiz();
    };

    regName.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') regClass.focus();
    });
    regClass.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') regStartQuiz.click();
    });
}

// ============================================================
// QUIZ
// ============================================================
function startQuiz() {
    const data = getQuizData(state.currentGrade, state.currentChapter);
    if (!data || !data.questions || data.questions.length === 0) {
        alert('Quiz data not found for this chapter.');
        return;
    }

    state.quizData = data;
    state.totalQuestions = data.questions.length;
    state.score = 0;
    state.answers = [];
    state.isAnswered = false;
    state.quizCompleted = false;
    state.isResultShown = false;
    state.quizIndex = 0;

    // Acak soal
    state.originalQuestions = shuffleArray([...data.questions]);
    state.questionQueue = state.originalQuestions.map((q, idx) => ({
        ...q,
        originalIndex: idx,
        shuffledOptions: shuffleArray([...q.options]),
        answered: false
    }));

    quizTitle.textContent = data.title;
    quizSub.textContent = data.subtitle;
    showPage(pageQuiz);

    renderQuestion();
}

function renderQuestion() {
    // Cari soal pertama yang belum dijawab
    const pendingIndex = state.questionQueue.findIndex(q => !q.answered);
    
    if (pendingIndex === -1) {
        showResult();
        return;
    }

    state.currentQuestionIndex = pendingIndex;
    const q = state.questionQueue[pendingIndex];
    state.isAnswered = false;

    const total = state.questionQueue.length;
    const answeredCount = state.questionQueue.filter(q => q.answered).length;
    const progress = (answeredCount / total) * 100;

    // Cari index jawaban benar pada pilihan yang sudah diacak
    const correctIndex = q.shuffledOptions.indexOf(q.options[q.correct]);

    let optionsHTML = q.shuffledOptions.map((opt, idx) => `
        <button class="option-btn" data-idx="${idx}" data-correct="${idx === correctIndex}">
            ${opt}
        </button>
    `).join('');

    quizBox.innerHTML = `
        <div class="quiz-progress">
            <span class="q-counter">Question ${answeredCount + 1} of ${total}</span>
        </div>
        <div class="progress-bar">
            <div class="fill" style="width:${progress}%;"></div>
        </div>
        <div class="question-text">${q.q}</div>
        <div class="options-grid" id="optionsGrid">
            ${optionsHTML}
        </div>
        <div class="quiz-footer">
            <button class="btn btn-secondary" id="skipBtn">Skip</button>
            <button class="btn btn-primary" id="nextBtn" style="display:none;">Next →</button>
        </div>
    `;

    // Event untuk option buttons
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            if (state.isAnswered) return;
            const selectedIdx = parseInt(this.dataset.idx);
            const isCorrect = this.dataset.correct === 'true';
            handleAnswer(selectedIdx, isCorrect, q);
        });
    });

    // Event untuk Skip
    document.getElementById('skipBtn').addEventListener('click', function() {
        if (state.isAnswered) return;
        q.answered = true;
        q.skipped = true;
        state.answers.push({
            question: q,
            selected: -1,
            correct: q.correct,
            isCorrect: false,
            skipped: true
        });
        state.questionQueue.push({ ...q, answered: false, skipped: false });
        renderQuestion();
    });

    // Event untuk Next (muncul setelah jawab)
    document.getElementById('nextBtn').addEventListener('click', function() {
        renderQuestion();
    });
}

function handleAnswer(selectedIdx, isCorrect, q) {
    if (state.isAnswered) return;
    state.isAnswered = true;

    q.answered = true;
    q.skipped = false;

    if (isCorrect) {
        state.score++;
    }

    state.answers.push({
        question: q,
        selected: selectedIdx,
        correct: q.correct,
        isCorrect: isCorrect,
        skipped: false
    });

    // Tampilkan tanda jawaban dipilih (warna kuning)
    const btns = document.querySelectorAll('.option-btn');
    btns.forEach((btn, idx) => {
        btn.classList.add('disabled');
        if (idx === selectedIdx) {
            btn.classList.add('selected');
        }
    });

    // Sembunyikan skip, tampilkan next
    document.getElementById('skipBtn').style.display = 'none';
    const nextBtn = document.getElementById('nextBtn');
    nextBtn.style.display = 'inline-flex';
    
    const total = state.questionQueue.length;
    const answeredCount = state.questionQueue.filter(q => q.answered).length;
    if (answeredCount >= total) {
        nextBtn.textContent = 'Lihat Hasil';
        nextBtn.onclick = () => {
            showResult();
        };
    } else {
        nextBtn.textContent = 'Next →';
        nextBtn.onclick = () => {
            renderQuestion();
        };
    }
}

// ============================================================
// EXIT QUIZ
// ============================================================
exitQuizBtn.addEventListener('click', function() {
    showModal(
        'Keluar dari Quiz?',
        'Progress kamu akan hilang jika keluar sekarang. Kamu bisa kembali ke materi atau ke halaman utama.',
        'Ya, Keluar',
        function() {
            showChapters(state.currentGrade);
        }
    );
});

// ============================================================
// RESULT
// ============================================================
function showResult() {
    if (state.isResultShown) return;
    state.isResultShown = true;

    const total = state.totalQuestions;
    const pct = total > 0 ? Math.round((state.score / total) * 100) : 0;

    // ============================================================
    // PREDIKAT & TIPE SERTIFIKAT (3 OPSI)
    // ============================================================
    let predicate = '';
    let certTitle = '';
    let starSymbol = '';

    if (pct === 100) {
        predicate = 'Sempurna!';
        certTitle = 'Certificate of Excellence';
        starSymbol = '★ ';
    } else if (pct >= 80) {
        predicate = 'Hampir Bisa!';
        certTitle = 'Certificate of Achievement';
        starSymbol = '';
    } else {
        predicate = 'Perlu Belajar Lagi';
        certTitle = 'Certificate of Participation';
        starSymbol = '';
    }

    let message = '';
    if (pct === 100) {
        message = 'Sempurna! Kamu benar-benar paham materi ini.';
    } else if (pct >= 80) {
        message = 'Bagus! Kamu sudah memahami sebagian besar materi.';
    } else if (pct >= 60) {
        message = 'Cukup. Belajar ulang materi untuk meningkatkan pemahaman.';
    } else {
        message = 'Perlu belajar ulang. Klik "Kembali ke Materi" untuk membaca lagi.';
    }

    resultSub.textContent = `Nilai: ${state.score}/${total} (${pct}%)`;

    // Review answers dengan details/summary (default tertutup)
    let reviewHTML = '';
    state.answers.forEach((ans, idx) => {
        const isCorrect = ans.isCorrect;
        const selectedText = ans.selected >= 0 ? ans.question.shuffledOptions[ans.selected] : '(Skipped)';
        const correctText = ans.question.options[ans.correct];
        const cls = isCorrect ? 'correct' : 'wrong';
        const statusText = isCorrect ? 'Benar' : ans.skipped ? 'Skipped' : 'Salah';
        reviewHTML += `
            <div class="review-item ${cls}">
                <div class="q">${idx+1}. ${ans.question.q}</div>
                <div class="ans">
                    Jawaban: <span class="${isCorrect ? 'right' : 'wrong'}">${selectedText}</span>
                    ${!isCorrect && !ans.skipped ? `→ Benar: <span class="right">${correctText}</span>` : ''}
                    ${ans.skipped ? '→ Soal dilewati' : ''}
                    <span style="color:#8899bb;font-size:12px;margin-left:8px;">${statusText}</span>
                </div>
                <div class="ex">${ans.question.explanation || ''}</div>
            </div>
        `;
    });

    // Certificate preview
    const date = new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    const boardData = getChapterData(state.currentGrade, state.currentChapter);
    const chapterTitle = boardData ? boardData.title : state.quizData?.title || 'Chapter';

    // ============================================================
    // WARNA SERTIFIKAT (INLINE STYLE AGAR PRINT BERWARNA)
    // ============================================================
    let borderColor, borderWidth, innerBorder, titleColor, subtitleColor, dividerColor;
    let scoreBg, scoreTextColor, scoreLabelColor, predicateColor, noteColor;

    if (pct === 100) {
        // SEMPURNA
        borderColor = '#e8a838';
        borderWidth = '4px';
        innerBorder = '2px solid #e8a838';
        titleColor = '#0d1a2d';
        subtitleColor = '#e8a838';
        dividerColor = '#e8a838';
        scoreBg = '#e8a838';
        scoreTextColor = '#0d1a2d';
        scoreLabelColor = '#0d1a2d';
        predicateColor = '#e8a838';
        noteColor = '#4a5b7a';
    } else if (pct >= 80) {
        // HAMPIR BISA
        borderColor = '#e8a838';
        borderWidth = '2px';
        innerBorder = 'none';
        titleColor = '#0d1a2d';
        subtitleColor = '#e8a838';
        dividerColor = '#e8a838';
        scoreBg = '#e8a838';
        scoreTextColor = '#0d1a2d';
        scoreLabelColor = '#0d1a2d';
        predicateColor = '#e8a838';
        noteColor = '#4a5b7a';
    } else {
        // PERLU BELAJAR LAGI
        borderColor = '#0d1a2d';
        borderWidth = '2px';
        innerBorder = 'none';
        titleColor = '#0d1a2d';
        subtitleColor = '#0d1a2d';
        dividerColor = '#0d1a2d';
        scoreBg = '#0d1a2d';
        scoreTextColor = '#ffffff';
        scoreLabelColor = '#e8edf5';
        predicateColor = '#0d1a2d';
        noteColor = '#4a5b7a';
    }

    // ============================================================
    // GENERATE SERTIFIKAT DENGAN INLINE STYLE
    // ============================================================
    const certHTML = `
        <div class="certificate-preview" style="border: ${borderWidth} solid ${borderColor}; background: #ffffff; max-width: 700px; margin: 0 auto; padding: 0; border-radius: 4px; color: #0d1a2d; font-family: 'Inter', serif; position: relative; box-shadow: 0 8px 30px rgba(0,0,0,0.15);">
            <div class="cert-inner" style="padding: 28px 32px; position: relative; ${innerBorder !== 'none' ? 'border: ' + innerBorder + ';' : ''}">
                
                <!-- HEADER: ENGWARD (biru) + LAB (emas) -->
                <div class="cert-header" style="text-align: center; padding: 4px 0 2px;">
                    <div class="cert-title" style="font-size: 26px; font-weight: 900; letter-spacing: 4px; color: ${titleColor};">
                        ENGWARD <span style="color: #e8a838;">LAB</span>
                    </div>
                    <div class="cert-subtitle" style="font-size: 14px; font-weight: 600; letter-spacing: 2px; margin-top: 2px; color: ${subtitleColor};">${certTitle}</div>
                </div>

                <!-- 2 GARIS SOLID PANJANG -->
                <div style="text-align: center; padding: 6px 0 8px;">
                    <hr style="border: none; border-top: 2px solid ${dividerColor}; width: 80%; margin: 0 auto 4px auto;">
                    <hr style="border: none; border-top: 2px solid ${dividerColor}; width: 80%; margin: 0 auto;">
                </div>

                <!-- BODY -->
                <div class="cert-body" style="padding: 4px 0;">
                    <div class="cert-row" style="display: flex; justify-content: space-between; padding: 5px 0; border-bottom: 1px solid #e8e8e0; font-size: 14px;">
                        <span class="cert-label" style="color: #4a5b7a; font-weight: 500;">Name</span>
                        <span class="cert-value" style="font-weight: 600; color: #0d1a2d;">${state.playerName}</span>
                    </div>
                    <div class="cert-row" style="display: flex; justify-content: space-between; padding: 5px 0; border-bottom: 1px solid #e8e8e0; font-size: 14px;">
                        <span class="cert-label" style="color: #4a5b7a; font-weight: 500;">Class</span>
                        <span class="cert-value" style="font-weight: 600; color: #0d1a2d;">${state.playerClass}</span>
                    </div>
                    <div class="cert-row" style="display: flex; justify-content: space-between; padding: 5px 0; border-bottom: 1px solid #e8e8e0; font-size: 14px;">
                        <span class="cert-label" style="color: #4a5b7a; font-weight: 500;">Chapter</span>
                        <span class="cert-value" style="font-weight: 600; color: #0d1a2d;">${chapterTitle}</span>
                    </div>
                    <div class="cert-row" style="display: flex; justify-content: space-between; padding: 5px 0; border-bottom: 1px solid #e8e8e0; font-size: 14px;">
                        <span class="cert-label" style="color: #4a5b7a; font-weight: 500;">Date</span>
                        <span class="cert-value" style="font-weight: 600; color: #0d1a2d;">${date}</span>
                    </div>
                    
                    <!-- SCORE -->
                    <div class="cert-score" style="border-radius: 8px; padding: 12px 16px; margin: 10px 0; text-align: center; background: ${scoreBg}; border: 1px solid ${scoreBg === '#e8a838' ? '#d4952e' : '#1a2a44'};">
                        <div class="cert-score-number" style="font-size: 32px; font-weight: 900; color: ${scoreTextColor};">${starSymbol}${state.score} / ${total}</div>
                        <div class="cert-score-label" style="font-size: 13px; color: ${scoreLabelColor};">${pct}% correct</div>
                    </div>
                    
                    <!-- NOTE + PREDIKAT (di bawah score, tanpa garis) -->
                    <div style="text-align: center; padding: 2px 0 4px 0;">
                        <div style="font-size: 11px; font-weight: 600; color: ${noteColor}; letter-spacing: 1px; text-transform: uppercase;">Note</div>
                        <div class="cert-predicate" style="font-size: 18px; font-weight: 700; color: ${predicateColor};">${predicate}</div>
                    </div>
                </div>

                <!-- FOOTER -->
                <div class="cert-footer" style="text-align: center; border-top: 1px solid #e8e8e0; padding-top: 10px; margin-top: 6px; font-size: 11px; color: #6a7b9a;">
                    &copy; 2026 <strong style="color: #0d1a2d;">Engward Lab</strong> — Created by Ahmad Zaman Huri
                </div>
            </div>
        </div>
    `;

    // ⭐ PERUBAHAN: Sertifikat langsung dimasukkan tanpa wrapper
    resultBox.innerHTML = `
        <div class="result-summary">
            <div class="score-big">${state.score} / ${total}</div>
            <div class="score-label">${pct}% correct</div>
            <div class="message">${message}</div>
        </div>
        ${certHTML}
        <div class="result-answers">
            <details>
                <summary>Lihat Detail Jawaban</summary>
                ${reviewHTML}
            </details>
        </div>
        <div class="result-actions">
            <button class="btn btn-secondary" id="resultBackToBoard">Kembali ke Materi</button>
            <button class="btn btn-primary" id="resultRetry">Coba Quiz Lagi</button>
            <button class="btn btn-secondary" id="resultPrint">Print / PDF</button>
        </div>
    `;

    document.getElementById('resultBackToBoard').addEventListener('click', () => {
        showBoard();
    });

    document.getElementById('resultRetry').addEventListener('click', () => {
        state.isResultShown = false;
        startQuiz();
    });

    document.getElementById('resultPrint').addEventListener('click', function() {
        window.print();
    });

    document.getElementById('resultHomeBtn').addEventListener('click', () => {
        showHome();
    });

    showPage(pageResult);
}

// ============================================================
// INIT
// ============================================================
renderHome();