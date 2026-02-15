
        const allQuestions = {
            Science: [
                { question: "Which planet is known as the 'Red Planet'?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correct: 1 },
                { question: "What is the chemical symbol for Oxygen?", options: ["Ox", "O2", "O", "Og"], correct: 2 },
                { question: "What is the hardest natural substance on Earth?", options: ["Gold", "Iron", "Diamond", "Quartz"], correct: 2 },
                { question: "What gas do plants absorb from the atmosphere for photosynthesis?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], correct: 2 },
                { question: "What is the center of an atom called?", options: ["Proton", "Nucleus", "Electron", "Neutron"], correct: 1 },
                { question: "What force keeps planets in orbit around the sun?", options: ["Magnetism", "Friction", "Gravity", "Electricity"], correct: 2 },
                { question: "What is H2O commonly known as?", options: ["Salt", "Water", "Oxygen", "Hydrogen"], correct: 1 },
                { question: "Which organ pumps blood through the human body?", options: ["Brain", "Liver", "Heart", "Kidney"], correct: 2 },
                { question: "What is the speed of light in vacuum approximately (m/s)?", options: ["3×10^8", "3×10^6", "3×10^5", "3×10^3"], correct: 0 },
                { question: "Which vitamin is produced when skin is exposed to sunlight?", options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"], correct: 3 }
            ],
            History: [
                { question: "Who was the first President of the United States?", options: ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "John Adams"], correct: 2 },
                { question: "In which year did World War II end?", options: ["1943", "1944", "1945", "1946"], correct: 2 },
                { question: "Which ancient civilization built the Great Pyramid of Giza?", options: ["Romans", "Greeks", "Egyptians", "Mayans"], correct: 2 },
                { question: "What city was the capital of the Roman Empire?", options: ["Rome", "Constantinople", "Athens", "Carthage"], correct: 0 },
                { question: "Who wrote the United States Declaration of Independence?", options: ["George Washington", "Thomas Jefferson", "Benjamin Franklin", "John Adams"], correct: 1 },
                { question: "The Berlin Wall fell in which year?", options: ["1987", "1989", "1991", "1993"], correct: 1 },
                { question: "Who was known as the 'Maid of Orléans'?", options: ["Catherine", "Joan of Arc", "Marie Curie", "Eleanor"], correct: 1 },
                { question: "Which empire was ruled by Genghis Khan?", options: ["Ottoman", "Roman", "Mongol", "Persian"], correct: 2 },
                { question: "The Magna Carta was signed in which year?", options: ["1215", "1315", "1415", "1515"], correct: 0 },
                { question: "Who is credited with 'discovering' America in 1492?", options: ["Christopher Columbus", "Amerigo Vespucci", "Leif Erikson", "Ferdinand Magellan"], correct: 0 }
            ],
            Technology: [
                { question: "What does CPU stand for?", options: ["Computer Processing Unit", "Central Peripheral Unit", "Central Processing Unit", "Core Power Unit"], correct: 2 },
                { question: "Which company created the iPhone?", options: ["Microsoft", "Apple", "Samsung", "Google"], correct: 1 },
                { question: "What is the most popular programming language for web dev?", options: ["Java", "C++", "JavaScript", "PHP"], correct: 2 },
                { question: "What does RAM stand for?", options: ["Random Access Memory", "Read Access Memory", "Rapid Action Memory", "Run-time Access Memory"], correct: 0 },
                { question: "Which language is primarily used for styling web pages?", options: ["HTML", "CSS", "JavaScript", "SQL"], correct: 1 },
                { question: "What does HTML stand for?", options: ["HyperText Markup Language", "HighText Machine Language", "HyperTool Markup Language", "Hyperlink and Text Markup Language"], correct: 0 },
                { question: "Who founded Microsoft?", options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Larry Page"], correct: 1 },
                { question: "What is the name of Google's mobile operating system?", options: ["iOS", "Android", "Windows Phone", "BlackBerry OS"], correct: 1 },
                { question: "What is the term for malicious software?", options: ["Malware", "Firmware", "Shareware", "Hardware"], correct: 0 },
                { question: "Which company originally developed the Java programming language?", options: ["Sun Microsystems", "Microsoft", "Apple", "IBM"], correct: 0 }
            ],
           
           
            
        };

        let activeQuestions = [];
        let currentSubject = "";
        let currentQuestionIndex = 0;
        let score = 0;
        let canAnswer = true;
        let currentUser = null;

        // UI References
        const sections = ['login-screen', 'dashboard', 'quiz-content', 'result-screen'];
        const navbar = document.getElementById('navbar');

        function showSection(sectionId) {
            sections.forEach(id => {
                document.getElementById(id).style.display = (id === sectionId) ? 'block' : 'none';
            });
            navbar.style.display = (sectionId === 'login-screen') ? 'none' : 'flex';
        }

        // --- AUTH LOGIC ---
        function handleLogin(e) {
            e.preventDefault();
            const username = document.getElementById('username-input').value.trim();
            if (username) {
                currentUser = username;
                document.getElementById('user-display').innerText = `Hello, ${username}`;
                showSection('dashboard');
            }
        }

        function logout() {
            currentUser = null;
            document.getElementById('username-input').value = "";
            showSection('login-screen');
        }

        // --- QUIZ LOGIC ---
        function selectSubject(subject) {
            currentSubject = subject;
            activeQuestions = allQuestions[subject];
            currentQuestionIndex = 0;
            score = 0;
            document.getElementById('current-category').innerText = subject;
            showSection('quiz-content');
            loadQuestion();
        }

        function loadQuestion() {
            canAnswer = true;
            document.getElementById('next-btn').classList.add('hidden');
            document.getElementById('feedback-text').classList.add('opacity-0');
            
            const q = activeQuestions[currentQuestionIndex];
            document.getElementById('question-text').innerText = q.question;
            
            // Progress
            const progress = ((currentQuestionIndex + 1) / activeQuestions.length) * 100;
            document.getElementById('progress-bar').style.width = `${progress}%`;
            document.getElementById('progress-text').innerText = `Question ${currentQuestionIndex + 1} of ${activeQuestions.length}`;

            // Options
            const grid = document.getElementById('options-grid');
            grid.innerHTML = '';
            q.options.forEach((opt, idx) => {
                const btn = document.createElement('button');
                btn.innerText = opt;
                btn.className = 'option-btn w-full text-left p-4 rounded-xl border border-slate-700 bg-slate-800/50 hover:bg-slate-800 focus:outline-none';
                btn.onclick = () => checkAnswer(idx, btn);
                grid.appendChild(btn);
            });
        }

        function checkAnswer(idx, btn) {
            if (!canAnswer) return;
            canAnswer = false;

            const correctIdx = activeQuestions[currentQuestionIndex].correct;
            const buttons = document.getElementById('options-grid').querySelectorAll('button');
            const feedback = document.getElementById('feedback-text');

            if (idx === correctIdx) {
                score++;
                btn.classList.add('correct');
                feedback.innerText = "Correct!";
                feedback.className = "text-sm font-medium text-green-400 opacity-100";
            } else {
                btn.classList.add('wrong');
                buttons[correctIdx].classList.add('correct');
                feedback.innerText = "Incorrect.";
                feedback.className = "text-sm font-medium text-red-400 opacity-100";
            }

            buttons.forEach(b => b.disabled = true);
            document.getElementById('next-btn').classList.remove('hidden');
            if (currentQuestionIndex === activeQuestions.length - 1) {
                document.getElementById('next-btn').innerText = "Finish Quiz";
            } else {
                document.getElementById('next-btn').innerText = "Next Question";
            }
        }

        function nextQuestion() {
            if (currentQuestionIndex < activeQuestions.length - 1) {
                currentQuestionIndex++;
                loadQuestion();
            } else {
                showResults();
            }
        }

        function showResults() {
            showSection('result-screen');
            document.getElementById('res-category').innerText = currentSubject;
            document.getElementById('final-score').innerText = `${score} / ${activeQuestions.length}`;
        }

        function backToDashboard() {
            showSection('dashboard');
        }

        function resetQuiz() {
            selectSubject(currentSubject);
        }

        // Initialize view
        showSection('login-screen');
