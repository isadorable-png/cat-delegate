/**
 * DELEGATE EVALUATION SYSTEM - GAME CONTROLLER
 * Manages game state, screen transitions, and user interactions
 */

const Game = {
    // Game state
    state: {
        currentScreen: 'intro',
        currentQuestion: 0,
        scores: null,
        result: null
    },

    // DOM element references
    elements: {},

    /**
     * Initialize the game
     */
    init() {
        this.cacheElements();
        this.bindEvents();
        this.resetGame();
        this.updateDateTime();
        this.updateStatus('IDLE');
        
        // Update datetime every second
        setInterval(() => this.updateDateTime(), 1000);
    },

    /**
     * Cache DOM elements for performance
     */
    cacheElements() {
        this.elements = {
            // Screens
            screenIntro: document.getElementById('screen-intro'),
            screenQuiz: document.getElementById('screen-quiz'),
            screenResult: document.getElementById('screen-result'),
            
            // Buttons
            btnStart: document.getElementById('btn-start'),
            btnDownload: document.getElementById('btn-download'),
            btnRestart: document.getElementById('btn-restart'),
            
            // Quiz elements
            currentQ: document.getElementById('current-q'),
            totalQ: document.getElementById('total-q'),
            questionText: document.getElementById('question-text'),
            answersContainer: document.getElementById('answers-container'),
            progressFill: document.getElementById('progress-fill'),
            
            // Result elements
            archetypeName: document.getElementById('archetype-name'),
            archetypeDesc: document.getElementById('archetype-desc'),
            catImage: document.getElementById('cat-image'),
            
            // Sidebar
            statusText: document.getElementById('status-text'),
            sidebarProgress: document.getElementById('sidebar-progress'),
            datetime: document.getElementById('datetime')
        };
    },

    /**
     * Bind event listeners
     */
    bindEvents() {
        this.elements.btnStart.addEventListener('click', () => this.startQuiz());
        this.elements.btnDownload.addEventListener('click', () => this.downloadCat());
        this.elements.btnRestart.addEventListener('click', () => this.restartGame());
    },

    /**
     * Reset game state
     */
    resetGame() {
        this.state.currentQuestion = 0;
        this.state.scores = QuizData.getEmptyScores();
        this.state.result = null;
        
        // Update total questions display
        this.elements.totalQ.textContent = QuizData.questions.length;
    },

    /**
     * Start the quiz
     */
    startQuiz() {
        this.resetGame();
        this.showScreen('quiz');
        this.updateStatus('EVALUATING');
        this.showQuestion(0);
    },

    /**
     * Show a specific question
     * @param {number} index - Question index
     */
    showQuestion(index) {
        const question = QuizData.questions[index];
        if (!question) {
            this.showResult();
            return;
        }

        // Update question counter
        this.elements.currentQ.textContent = index + 1;
        
        // Update progress
        const progress = ((index) / QuizData.questions.length) * 100;
        this.elements.progressFill.style.width = `${progress}%`;
        this.elements.sidebarProgress.textContent = `${Math.round(progress)}%`;
        
        // Set question text
        this.elements.questionText.textContent = `"${question.text}"`;
        
        // Create answer buttons
        this.elements.answersContainer.innerHTML = '';
        const keys = ['A', 'B', 'C', 'D', 'E'];
        
        question.answers.forEach((answer, i) => {
            const btn = document.createElement('button');
            btn.className = 'answer-btn';
            btn.setAttribute('data-key', keys[i]);
            btn.textContent = answer.text;
            btn.addEventListener('click', () => this.selectAnswer(answer));
            this.elements.answersContainer.appendChild(btn);
        });
    },

    /**
     * Handle answer selection
     * @param {Object} answer - The selected answer object
     */
    selectAnswer(answer) {
        // Add scores from this answer
        for (const [archetype, score] of Object.entries(answer.scores)) {
            this.state.scores[archetype] += score;
        }

        // Add visual feedback
        const buttons = this.elements.answersContainer.querySelectorAll('.answer-btn');
        buttons.forEach(btn => btn.disabled = true);

        // Move to next question after brief delay
        this.state.currentQuestion++;
        
        setTimeout(() => {
            if (this.state.currentQuestion < QuizData.questions.length) {
                this.showQuestion(this.state.currentQuestion);
            } else {
                this.showResult();
            }
        }, 300);
    },

    /**
     * Show the result screen
     */
    showResult() {
        // Calculate result
        this.state.result = QuizData.calculateResult(this.state.scores);
        
        // Update UI
        this.elements.archetypeName.textContent = this.state.result.name;
        this.elements.archetypeDesc.textContent = this.state.result.description;
        
        // Update progress
        this.elements.progressFill.style.width = '100%';
        this.elements.sidebarProgress.textContent = '100%';
        
        // Set the cat image from imgs folder
        const imagePath = `imgs/${this.state.result.key}.png`;
        this.elements.catImage.src = imagePath;
        this.elements.catImage.alt = `${this.state.result.name} Cat Avatar`;
        
        // Show result screen
        this.showScreen('result');
        this.updateStatus('COMPLETE');
    },

    /**
     * Download the cat image as PNG
     */
    downloadCat() {
        if (!this.state.result) return;
        
        const imagePath = `imgs/${this.state.result.key}.png`;
        const filename = `delegate-${this.state.result.key}-cat.png`;
        
        // Create a direct download link
        const link = document.createElement('a');
        link.href = imagePath;
        link.download = filename;
        link.target = '_blank';
        
        // For file:// protocol, we need to handle differently
        // Try fetch first (works on http://), fallback to direct link
        fetch(imagePath)
            .then(response => response.blob())
            .then(blob => {
                const url = URL.createObjectURL(blob);
                link.href = url;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                setTimeout(() => URL.revokeObjectURL(url), 100);
            })
            .catch(() => {
                // Fallback for file:// protocol - just click the direct link
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            });
    },

    /**
     * Restart the game
     */
    restartGame() {
        this.showScreen('intro');
        this.resetGame();
        this.updateStatus('IDLE');
        this.elements.progressFill.style.width = '0%';
        this.elements.sidebarProgress.textContent = '0%';
    },

    /**
     * Show a specific screen
     * @param {string} screenName - 'intro', 'quiz', or 'result'
     */
    showScreen(screenName) {
        // Hide all screens
        this.elements.screenIntro.classList.remove('active');
        this.elements.screenQuiz.classList.remove('active');
        this.elements.screenResult.classList.remove('active');

        // Show requested screen
        switch (screenName) {
            case 'intro':
                this.elements.screenIntro.classList.add('active');
                break;
            case 'quiz':
                this.elements.screenQuiz.classList.add('active');
                break;
            case 'result':
                this.elements.screenResult.classList.add('active');
                break;
        }

        this.state.currentScreen = screenName;
    },

    /**
     * Update status display
     * @param {string} status - Status text
     */
    updateStatus(status) {
        this.elements.statusText.textContent = status;
    },

    /**
     * Update date/time display
     */
    updateDateTime() {
        const now = new Date();
        const day = String(now.getDate()).padStart(2, '0');
        const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 
                       'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
        const month = months[now.getMonth()];
        const year = now.getFullYear();
        const hours = String(now.getHours()).padStart(2, '0');
        const mins = String(now.getMinutes()).padStart(2, '0');
        
        this.elements.datetime.textContent = `${day} ${month} ${year} ${hours}:${mins}`;
    }
};

// Initialize game when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Game.init();
});

