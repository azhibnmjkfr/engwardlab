// ============================================================
// ENGWARD LAB — MAIN JS (FINAL - CLEAN VERSION WITH TIMER)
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
    score: 0,
    totalQuestions: 0,
    answers: [],
    isAnswered: false,
    quizData: null,
    boardData: null,
    questionQueue: [],
    currentQuestionIndex: 0,
    isResultShown: false,
    isProcessing: false,
    // Timer
    timer: 180, // 3 menit dalam detik
    timerInterval: null,
    timerRunning: false,
    timeoutCount: 0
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
// ERROR HANDLING
// ============================================================
function showErrorMessage(message, container) {
    const div = document.createElement('div');
    div.style.cssText = `
        background: rgba(220, 53, 69, 0.12);
        border: 1px solid rgba(220, 53, 69, 0.3);
        border-radius: 12px;
        padding: 30px 20px;
        text-align: center;
        color: #ff6b7a;
        margin: 10px 0;
    `;
    div.innerHTML = `
        <div style="font-size: 40px; margin-bottom: 8px;">⚠️</div>
        <div style="font-size: 16px; font-weight: 600;">${message}</div>
        <div style="font-size: 13px; margin-top: 6px; color: #8899bb;">Silakan kembali ke halaman utama</div>
    `;
    if (container) {
        container.innerHTML = '';
        container.appendChild(div);
    }
    return div;
}

// ============================================================
// LOADING STATE
// ============================================================
function showLoading(container) {
    if (!container) return;
    container.innerHTML = `
        <div class="loading-container">
            <div class="spinner-wrapper">
                <div class="loading-spinner"></div>
            </div>
            <div style="font-size:14px;color:#8899bb;">Memuat data...</div>
        </div>
    `;
}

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
    try {
        const gradeData = boardsData[grade];
        if (!gradeData) return null;
        return gradeData.chapters.find(ch => ch.id === chapterId) || null;
    } catch (e) {
        console.error('Error getting chapter data:', e);
        return null;
    }
}

function getQuizData(grade, chapterId) {
    try {
        const gradeData = quizzesData[grade];
        if (!gradeData) return null;
        return gradeData.chapters.find(ch => ch.id === chapterId) || null;
    } catch (e) {
        console.error('Error getting quiz data:', e);
        return null;
    }
}

function getAllChapters(grade) {
    try {
        const gradeData = boardsData[grade];
        if (!gradeData) return [];
        return gradeData.chapters;
    } catch (e) {
        console.error('Error getting all chapters:', e);
        return [];
    }
}

// ============================================================
// SHUFFLE (Fisher-Yates)
// ============================================================
function shuffleArray(arr) {
    const newArr = [...arr];
    for (let i = newArr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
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
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', `${g.label} - ${g.desc}${available ? '' : ' - Coming Soon'}`);
        
        card.innerHTML = `
            <span class="badge ${available ? 'available' : ''}">${available ? 'Available' : 'Coming Soon'}</span>
            <div class="number">${g.key.replace('grade', '')}</div>
            <div class="label">${g.label}</div>
            <div class="desc">${g.desc}</div>
            <div class="arrow ${available ? '' : 'arrow-muted'}">${available ? 'Explore →' : 'In Development'}</div>
        `;
        
        if (available) {
            card.addEventListener('click', () => showChapters(g.key));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    showChapters(g.key);
                }
            });
        } else {
            card.style.cursor = 'default';
            card.setAttribute('aria-disabled', 'true');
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

    showLoading(chapterList);

    setTimeout(() => {
        chapterList.innerHTML = '';
        
        if (!chapters || chapters.length === 0) {
            showErrorMessage('Belum ada materi untuk grade ini.', chapterList);
            return;
        }

        chapters.forEach((ch, idx) => {
            const item = document.createElement('div');
            item.className = 'chapter-item';
            item.innerHTML = `
                <div class="info">
                    <div class="title">${idx + 1}. ${ch.title}</div>
                    <div class="sub">${ch.subtitle}</div>
                </div>
                <div class="actions">
                    <button class="btn btn-secondary btn-sm" data-action="board" data-id="${ch.id}" aria-label="Lihat materi ${ch.title}">Materi</button>
                    <button class="btn btn-primary btn-sm" data-action="quiz" data-id="${ch.id}" aria-label="Mulai quiz ${ch.title}">Quiz</button>
                </div>
            `;
            
            const boardBtn = item.querySelector('[data-action="board"]');
            const quizBtn = item.querySelector('[data-action="quiz"]');
            
            boardBtn.addEventListener('click', () => {
                state.currentChapter = ch.id;
                state.currentSlide = 0;
                showBoard();
            });
            
            quizBtn.addEventListener('click', () => {
                state.currentChapter = ch.id;
                showRegister();
            });
            
            chapterList.appendChild(item);
        });
    }, 200);

    document.getElementById('backHomeBtn').addEventListener('click', () => {
        showHome();
    });
}

// ============================================================
// BOARD
// ============================================================
function showBoard() {
    const data = getChapterData(state.currentGrade, state.currentChapter);
    
    if (!data) {
        boardSlides.innerHTML = '';
        showErrorMessage('Materi tidak ditemukan untuk chapter ini.', boardSlides);
        boardTitle.textContent = 'Error';
        boardSub.textContent = 'Materi tidak tersedia';
        showPage(pageBoard);
        return;
    }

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
    if (!data || !data.slides || data.slides.length === 0) {
        boardSlides.innerHTML = '';
        showErrorMessage('Materi kosong untuk chapter ini.', boardSlides);
        return;
    }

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
        dot.setAttribute('role', 'button');
        dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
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
// QUIZ WITH TIMER
// ============================================================
function startQuiz() {
    const data = getQuizData(state.currentGrade, state.currentChapter);
    
    if (!data || !data.questions || data.questions.length === 0) {
        quizBox.innerHTML = '';
        showErrorMessage('Quiz belum tersedia untuk chapter ini.', quizBox);
        quizTitle.textContent = 'Quiz Tidak Tersedia';
        quizSub.textContent = 'Mohon maaf, quiz untuk chapter ini belum tersedia.';
        showPage(pageQuiz);
        return;
    }

    // Reset state
    state.quizData = data;
    state.totalQuestions = data.questions.length;
    state.score = 0;
    state.answers = [];
    state.isAnswered = false;
    state.isResultShown = false;
    state.isProcessing = false;
    state.timeoutCount = 0;
    state.timer = 180; // 3 menit
    state.timerRunning = true;

    // Hentikan timer lama jika ada
    if (state.timerInterval) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
    }

    // Acak soal
    const shuffledQuestions = shuffleArray([...data.questions]);
    state.questionQueue = shuffledQuestions.map((q, idx) => ({
        ...q,
        originalIndex: idx,
        shuffledOptions: shuffleArray([...q.options]),
        answered: false
    }));

    quizTitle.textContent = data.title;
    quizSub.textContent = data.subtitle;
    showPage(pageQuiz);

    renderQuestionWithTimer();
}

function renderQuestionWithTimer() {
    // Cari soal pertama yang belum dijawab
    const pendingIndex = state.questionQueue.findIndex(q => !q.answered);
    
    if (pendingIndex === -1) {
        stopTimer();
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

    // Format timer
    const minutes = Math.floor(state.timer / 60);
    const seconds = state.timer % 60;
    const timerDisplay = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    // Warna timer berubah jika < 60 detik
    const timerColor = state.timer <= 60 ? '#ff6b7a' : '#e8edf5';
    const timerBlink = state.timer <= 30 ? 'animation: blink 1s infinite;' : '';

    let optionsHTML = q.shuffledOptions.map((opt, idx) => `
        <button class="option-btn" data-idx="${idx}" data-correct="${idx === correctIndex}" role="radio" aria-checked="false">
            ${opt}
        </button>
    `).join('');

    quizBox.innerHTML = `
        <div class="quiz-progress">
            <span class="q-counter">Question ${answeredCount + 1} of ${total}</span>
            <span class="timer-display" style="font-weight:700;color:${timerColor};${timerBlink}">⏱️ ${timerDisplay}</span>
        </div>
        <div class="progress-bar">
            <div class="fill" style="width:${progress}%;"></div>
        </div>
        <div class="question-text">
            ${q.q}
        </div>
        <div class="options-grid" id="optionsGrid">
            ${optionsHTML}
        </div>
        <div class="quiz-footer">
            <button class="btn btn-primary" id="nextBtn" style="display:none;">Next →</button>
        </div>
    `;

    // Event untuk option buttons
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            if (state.isAnswered || state.isProcessing || !state.timerRunning) return;
            const selectedIdx = parseInt(this.dataset.idx);
            const isCorrect = this.dataset.correct === 'true';
            handleAnswerWithTimer(selectedIdx, isCorrect, q);
        });
        
        btn.addEventListener('keydown', function(e) {
            if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                if (!state.isAnswered && !state.isProcessing && state.timerRunning) {
                    const selectedIdx = parseInt(this.dataset.idx);
                    const isCorrect = this.dataset.correct === 'true';
                    handleAnswerWithTimer(selectedIdx, isCorrect, q);
                }
            }
        });
    });

    // Event untuk Next
    document.getElementById('nextBtn').addEventListener('click', function() {
        renderQuestionWithTimer();
    });

    // Mulai timer jika belum berjalan
    if (!state.timerInterval && state.timerRunning) {
        startTimer();
    }
}

function handleAnswerWithTimer(selectedIdx, isCorrect, q) {
    if (state.isAnswered || state.isProcessing || !state.timerRunning) return;
    state.isProcessing = true;
    state.isAnswered = true;

    q.answered = true;

    if (isCorrect) {
        state.score++;
    }

    state.answers.push({
        question: q,
        selected: selectedIdx,
        correct: q.correct,
        isCorrect: isCorrect
    });

    // Tampilkan tanda jawaban dipilih
    const btns = document.querySelectorAll('.option-btn');
    btns.forEach((btn, idx) => {
        btn.classList.add('disabled');
        btn.setAttribute('aria-disabled', 'true');
        if (idx === selectedIdx) {
            btn.classList.add('selected');
            btn.setAttribute('aria-checked', 'true');
        }
    });

    // Tampilkan next
    const nextBtn = document.getElementById('nextBtn');
    nextBtn.style.display = 'inline-flex';
    
    const total = state.questionQueue.length;
    const answeredCount = state.questionQueue.filter(q => q.answered).length;
    if (answeredCount >= total) {
        nextBtn.textContent = 'Lihat Hasil';
        nextBtn.onclick = () => {
            stopTimer();
            showResult();
        };
    } else {
        nextBtn.textContent = 'Next →';
        nextBtn.onclick = () => {
            state.isProcessing = false;
            renderQuestionWithTimer();
        };
    }
    
    setTimeout(() => {
        state.isProcessing = false;
    }, 400);
}

// ============================================================
// TIMER FUNCTIONS
// ============================================================
function startTimer() {
    if (state.timerInterval) return;
    
    state.timerInterval = setInterval(() => {
        state.timer--;
        
        // Update timer display
        const timerEl = document.querySelector('.timer-display');
        if (timerEl) {
            const minutes = Math.floor(state.timer / 60);
            const seconds = state.timer % 60;
            timerEl.textContent = `⏱️ ${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
            
            if (state.timer <= 60) {
                timerEl.style.color = '#ff6b7a';
            }
            if (state.timer <= 30) {
                timerEl.style.animation = 'blink 1s infinite';
            }
        }
        
        // Timer habis
        if (state.timer <= 0) {
            stopTimer();
            state.timerRunning = false;
            
            // Tandai semua soal yang belum dijawab sebagai timeout
            state.questionQueue.forEach(q => {
                if (!q.answered) {
                    q.answered = true;
                    state.timeoutCount++;
                    state.answers.push({
                        question: q,
                        selected: -1,
                        correct: q.correct,
                        isCorrect: false,
                        timeout: true
                    });
                }
            });
            
            // Tampilkan hasil
            showResult();
        }
    }, 1000);
}

function stopTimer() {
    if (state.timerInterval) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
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
            stopTimer();
            state.timerRunning = false;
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
    stopTimer();

    const total = state.totalQuestions;
    const pct = total > 0 ? Math.round((state.score / total) * 100) : 0;

    // Predikat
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

    // Statistik
    const timeoutCount = state.answers.filter(a => a.timeout).length;
    let statMessage = '';
    if (timeoutCount > 0) {
        statMessage = ` ⏰ ${timeoutCount} soal tidak terjawab (waktu habis)`;
    }
    resultSub.textContent = `Nilai: ${state.score}/${total} (${pct}%)${statMessage}`;

    // Review answers
    let reviewHTML = '';
    state.answers.forEach((ans, idx) => {
        const isCorrect = ans.isCorrect;
        const selectedText = ans.selected >= 0 ? ans.question.shuffledOptions[ans.selected] : '(Tidak dijawab)';
        const correctText = ans.question.options[ans.correct];
        let statusText = '';
        let statusColor = '';
        
        if (ans.timeout) {
            statusText = '⏰ Timeout';
            statusColor = '#ff6b7a';
        } else if (isCorrect) {
            statusText = '✅ Benar';
            statusColor = '#2ecc71';
        } else {
            statusText = '❌ Salah';
            statusColor = '#ff6b7a';
        }
        
        reviewHTML += `
            <div class="review-item">
                <div class="q">${idx+1}. ${ans.question.q}</div>
                <div class="ans">
                    Jawaban: <span class="${isCorrect ? 'right' : 'wrong'}">${selectedText}</span>
                    ${!isCorrect && !ans.timeout ? `→ Benar: <span class="right">${correctText}</span>` : ''}
                    ${ans.timeout ? '→ Waktu habis' : ''}
                    <span style="color:${statusColor};font-size:12px;margin-left:8px;">${statusText}</span>
                </div>
                <div class="ex">${ans.question.explanation || ''}</div>
            </div>
        `;
    });

    // Certificate
    const date = new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    const boardData = getChapterData(state.currentGrade, state.currentChapter);
    const chapterTitle = boardData ? boardData.title : state.quizData?.title || 'Chapter';

    let borderColor, borderWidth, innerBorder, titleColor, subtitleColor, dividerColor;
    let scoreBg, scoreTextColor, scoreLabelColor, predicateColor, noteColor;

    if (pct === 100) {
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

    const certHTML = `
        <div class="certificate-preview" style="border: ${borderWidth} solid ${borderColor}; background: #ffffff; max-width: 700px; margin: 0 auto; padding: 0; border-radius: 4px; color: #0d1a2d; font-family: 'Inter', serif; position: relative; box-shadow: 0 8px 30px rgba(0,0,0,0.15);">
            <div class="cert-inner" style="padding: 28px 32px; position: relative; ${innerBorder !== 'none' ? 'border: ' + innerBorder + ';' : ''}">
                <div class="cert-header" style="text-align: center; padding: 4px 0 2px;">
                    <div class="cert-title" style="font-size: 26px; font-weight: 900; letter-spacing: 4px; color: ${titleColor};">
                        ENGWARD <span style="color: #e8a838;">LAB</span>
                    </div>
                    <div class="cert-subtitle" style="font-size: 14px; font-weight: 600; letter-spacing: 2px; margin-top: 2px; color: ${subtitleColor};">${certTitle}</div>
                </div>
                <div style="text-align: center; padding: 6px 0 8px;">
                    <hr style="border: none; border-top: 2px solid ${dividerColor}; width: 80%; margin: 0 auto 4px auto;">
                    <hr style="border: none; border-top: 2px solid ${dividerColor}; width: 80%; margin: 0 auto;">
                </div>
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
                    <div class="cert-score" style="border-radius: 8px; padding: 12px 16px; margin: 10px 0; text-align: center; background: ${scoreBg}; border: 1px solid ${scoreBg === '#e8a838' ? '#d4952e' : '#1a2a44'};">
                        <div class="cert-score-number" style="font-size: 32px; font-weight: 900; color: ${scoreTextColor};">${starSymbol}${state.score} / ${total}</div>
                        <div class="cert-score-label" style="font-size: 13px; color: ${scoreLabelColor};">${pct}% correct</div>
                    </div>
                    <div style="text-align: center; padding: 2px 0 4px 0;">
                        <div style="font-size: 11px; font-weight: 600; color: ${noteColor}; letter-spacing: 1px; text-transform: uppercase;">Note</div>
                        <div class="cert-predicate" style="font-size: 18px; font-weight: 700; color: ${predicateColor};">${predicate}</div>
                    </div>
                </div>
                <div class="cert-footer" style="text-align: center; border-top: 1px solid #e8e8e0; padding-top: 10px; margin-top: 6px; font-size: 11px; color: #6a7b9a;">
                    &copy; 2026 <strong style="color: #0d1a2d;">Engward Lab</strong> — Created by Ahmad Zaman Huri
                </div>
            </div>
        </div>
    `;

    document.title = `Sertifikat_${state.playerName}_${chapterTitle}`;

    resultBox.innerHTML = `
        <div class="result-summary">
            <div class="score-big">${state.score} / ${total}</div>
            <div class="score-label">${pct}% correct${timeoutCount > 0 ? ` (${timeoutCount} timeout)` : ''}</div>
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

    window.addEventListener('afterprint', () => {
        document.title = 'Engward Lab - English Learning';
    });

    showPage(pageResult);
}

// ============================================================
// KEYBOARD SHORTCUTS
// ============================================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
        hideModal();
    }
});

// ============================================================
// INIT
// ============================================================
renderHome();
