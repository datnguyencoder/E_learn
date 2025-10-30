// ============================================
// GLOBAL UTILITIES
// ============================================

// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// HOME PAGE FUNCTIONALITY
// ============================================

if (document.querySelector('.home-page')) {
    
    // ============================================
    // CURSOR GLOW EFFECT
    // ============================================
    const cursorGlow = document.getElementById('cursorGlow');
    if (cursorGlow) {
        let mouseX = 0;
        let mouseY = 0;
        let glowX = 0;
        let glowY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorGlow.style.opacity = '1';
        });
        
        document.addEventListener('mouseleave', () => {
            cursorGlow.style.opacity = '0';
        });
        
        // Smooth cursor follow animation
        function animateGlow() {
            glowX += (mouseX - glowX) * 0.1;
            glowY += (mouseY - glowY) * 0.1;
            cursorGlow.style.left = glowX + 'px';
            cursorGlow.style.top = glowY + 'px';
            requestAnimationFrame(animateGlow);
        }
        animateGlow();
    }
    
    // ============================================
    // HEADER SCROLL EFFECT
    // ============================================
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ============================================
    // GENERATE FLOATING PARTICLES
    // ============================================
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (10 + Math.random() * 10) + 's';
            particlesContainer.appendChild(particle);
        }
    }

    // ============================================
    // NUMBER COUNTING ANIMATION
    // ============================================
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-count'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // Format number with commas
            const formatted = Math.floor(current).toLocaleString();
            element.textContent = formatted;
        }, 16);
    }
    
    // Observe stats for counting animation
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.target.textContent === '0') {
                animateCounter(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.stat-number, .stat-big-number').forEach(stat => {
        statsObserver.observe(stat);
    });

    // ============================================
    // CTA BUTTON PAGE TRANSITION
    // ============================================
    const startLearningBtn = document.getElementById('startLearning');
    if (startLearningBtn) {
        startLearningBtn.addEventListener('click', () => {
            document.body.classList.add('transitioning');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 500);
        });
    }

    // ============================================
    // TYPING EFFECT FOR SUBTITLE
    // ============================================
    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        const text = typingText.textContent;
        typingText.textContent = '';
        let index = 0;
        
        setTimeout(() => {
            const typingInterval = setInterval(() => {
                if (index < text.length) {
                    typingText.textContent += text.charAt(index);
                    index++;
                } else {
                    clearInterval(typingInterval);
                    // Remove blinking cursor after typing
                    setTimeout(() => {
                        typingText.style.borderRight = 'none';
                    }, 1000);
                }
            }, 50);
        }, 1000);
    }

    // ============================================
    // 3D TILT EFFECT ON FEATURE CARDS
    // ============================================
    const tiltCards = document.querySelectorAll('[data-tilt]');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
        });
    });

    // ============================================
    // SCROLL REVEAL ANIMATIONS
    // ============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all animated elements
    document.querySelectorAll('.feature-card, .stat-card, .features-tag').forEach(element => {
        revealObserver.observe(element);
    });

    // ============================================
    // PARALLAX SCROLL EFFECT
    // ============================================
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        // Parallax for orbs
        const orbs = document.querySelectorAll('.orb');
        orbs.forEach((orb, index) => {
            const speed = 0.1 + (index * 0.05);
            orb.style.transform = `translateY(${scrolled * speed}px)`;
        });
        
        // Parallax for shapes
        const shapes = document.querySelectorAll('.shape');
        shapes.forEach((shape, index) => {
            const speed = 0.05 + (index * 0.03);
            const offset = scrolled * speed;
            shape.style.transform = `translateY(${offset}px) rotate(${offset * 0.1}deg)`;
        });
    });

    // ============================================
    // SMOOTH SCROLL FOR NAV LINKS
    // ============================================
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ============================================
    // LOGO ANIMATION
    // ============================================
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ============================================
    // CONTACT FORM SUBMISSION
    // ============================================
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalText = submitBtn.querySelector('span').textContent;
            
            // Show loading state
            submitBtn.querySelector('span').textContent = 'Sending...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            
            // Simulate form submission
            setTimeout(() => {
                submitBtn.querySelector('span').textContent = 'Message Sent! ✓';
                submitBtn.style.background = '#43b581';
                
                // Reset form
                contactForm.reset();
                
                // Reset button after 3 seconds
                setTimeout(() => {
                    submitBtn.querySelector('span').textContent = originalText;
                    submitBtn.style.background = '';
                    submitBtn.disabled = false;
                    submitBtn.style.opacity = '1';
                }, 3000);
            }, 1500);
        });
    }

    console.log('✨ StudyCircle Home Page loaded with amazing effects!');
}

// ============================================
// DASHBOARD PAGE FUNCTIONALITY
// ============================================

if (document.querySelector('.dashboard-page')) {

    // Module switching
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    const modules = document.querySelectorAll('.module');

    sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const moduleName = link.getAttribute('data-module');
            
            if (moduleName) {
                e.preventDefault();
                
                // Update active link
                sidebarLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                // Show corresponding module
                modules.forEach(module => {
                    module.classList.remove('active');
                });
                
                const targetModule = document.getElementById(`${moduleName}-module`);
                if (targetModule) {
                    targetModule.classList.add('active');
                }
            }
        });
    });

    // ============================================
    // CHAT MODULE
    // ============================================

    const chatInput = document.getElementById('chatInput');
    const sendMessageBtn = document.getElementById('sendMessage');
    const chatMessages = document.getElementById('chatMessages');

    function sendChatMessage() {
        const messageText = chatInput.value.trim();
        if (messageText) {
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message message-own';
            
            const now = new Date();
            const timeString = now.toLocaleTimeString('en-US', { 
                hour: 'numeric', 
                minute: '2-digit' 
            });
            
            messageDiv.innerHTML = `
                <div class="message-avatar">YO</div>
                <div class="message-body">
                    <div class="message-header">
                        <span class="message-author">You</span>
                        <span class="message-time">${timeString}</span>
                    </div>
                    <div class="message-content">${messageText}</div>
                </div>
            `;
            
            chatMessages.appendChild(messageDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
            chatInput.value = '';
        }
    }

    if (sendMessageBtn) {
        sendMessageBtn.addEventListener('click', sendChatMessage);
    }

    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendChatMessage();
            }
        });
    }

    // Chat group selection
    const chatGroups = document.querySelectorAll('.chat-group');
    chatGroups.forEach(group => {
        group.addEventListener('click', () => {
            chatGroups.forEach(g => g.classList.remove('active'));
            group.classList.add('active');
            
            const groupName = group.querySelector('.group-name').textContent;
            document.querySelector('.chat-title').textContent = groupName;
        });
    });

    // ============================================
    // FLASHCARDS MODULE
    // ============================================

    const uploadArea = document.getElementById('uploadArea');
    const generateBtn = document.getElementById('generateFlashcards');

    if (uploadArea) {
        uploadArea.addEventListener('click', () => {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = '.pdf';
            input.onchange = (e) => {
                const file = e.target.files[0];
                if (file) {
                    uploadArea.querySelector('.upload-title').textContent = `File uploaded: ${file.name}`;
                    uploadArea.style.borderColor = 'var(--accent)';
                }
            };
            input.click();
        });

        // Drag and drop
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = 'var(--accent)';
            uploadArea.style.background = 'var(--bg-hover)';
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.style.borderColor = 'var(--border-color)';
            uploadArea.style.background = 'var(--bg-secondary)';
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            const file = e.dataTransfer.files[0];
            if (file && file.type === 'application/pdf') {
                uploadArea.querySelector('.upload-title').textContent = `File uploaded: ${file.name}`;
                uploadArea.style.borderColor = 'var(--accent)';
            }
        });
    }

    if (generateBtn) {
        generateBtn.addEventListener('click', () => {
            // Simulate flashcard generation
            generateBtn.textContent = 'Generating...';
            setTimeout(() => {
                generateBtn.textContent = 'Generate Flashcards';
                document.getElementById('flashcardsGrid').style.display = 'grid';
            }, 1500);
        });
    }

    // ============================================
    // TASKS MODULE - Drag and Drop
    // ============================================

    const taskCards = document.querySelectorAll('.task-card');
    const taskLists = document.querySelectorAll('.task-list');
    let draggedElement = null;

    taskCards.forEach(card => {
        card.addEventListener('dragstart', (e) => {
            draggedElement = card;
            card.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'move';
        });

        card.addEventListener('dragend', () => {
            card.classList.remove('dragging');
            draggedElement = null;
        });
    });

    taskLists.forEach(list => {
        list.addEventListener('dragover', (e) => {
            e.preventDefault();
            const afterElement = getDragAfterElement(list, e.clientY);
            if (afterElement == null) {
                list.appendChild(draggedElement);
            } else {
                list.insertBefore(draggedElement, afterElement);
            }
        });

        list.addEventListener('drop', (e) => {
            e.preventDefault();
        });
    });

    function getDragAfterElement(container, y) {
        const draggableElements = [...container.querySelectorAll('.task-card:not(.dragging)')];

        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;

            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child };
            } else {
                return closest;
            }
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }

    // Add task functionality
    const addTaskBtns = document.querySelectorAll('.add-task-btn');
    addTaskBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const column = btn.getAttribute('data-column');
            const taskList = document.querySelector(`.task-list[data-column="${column}"]`);
            
            const taskCard = document.createElement('div');
            taskCard.className = 'task-card';
            taskCard.draggable = true;
            taskCard.innerHTML = `
                <div class="task-title">New Task</div>
                <div class="task-meta">Click to edit</div>
            `;
            
            // Add drag events to new card
            taskCard.addEventListener('dragstart', (e) => {
                draggedElement = taskCard;
                taskCard.classList.add('dragging');
            });
            
            taskCard.addEventListener('dragend', () => {
                taskCard.classList.remove('dragging');
            });
            
            taskList.appendChild(taskCard);
        });
    });

    // ============================================
    // WHITEBOARD MODULE
    // ============================================

    const canvas = document.getElementById('whiteboardCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        
        // Set canvas size
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
        
        let drawing = false;
        let currentTool = 'draw';
        
        // Tool selection
        const toolBtns = document.querySelectorAll('.tool-btn');
        toolBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                toolBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentTool = btn.getAttribute('data-tool');
                
                if (currentTool === 'clear') {
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                    btn.classList.remove('active');
                    document.querySelector('[data-tool="draw"]').classList.add('active');
                    currentTool = 'draw';
                }
            });
        });
        
        // Drawing functionality
        ctx.strokeStyle = '#5865f2';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        
        canvas.addEventListener('mousedown', (e) => {
            drawing = true;
            ctx.beginPath();
            ctx.moveTo(e.offsetX, e.offsetY);
        });
        
        canvas.addEventListener('mousemove', (e) => {
            if (!drawing) return;
            
            if (currentTool === 'draw') {
                ctx.strokeStyle = '#5865f2';
                ctx.lineWidth = 3;
            } else if (currentTool === 'erase') {
                ctx.strokeStyle = '#1e1f22';
                ctx.lineWidth = 20;
            }
            
            ctx.lineTo(e.offsetX, e.offsetY);
            ctx.stroke();
        });
        
        canvas.addEventListener('mouseup', () => {
            drawing = false;
            ctx.closePath();
        });
        
        canvas.addEventListener('mouseleave', () => {
            drawing = false;
            ctx.closePath();
        });
    }

    // ============================================
    // AI TUTOR MODULE
    // ============================================

    const aiInput = document.getElementById('aiInput');
    const sendAIBtn = document.getElementById('sendAI');
    const aiMessages = document.getElementById('aiMessages');

    function sendAIMessage() {
        const messageText = aiInput.value.trim();
        if (messageText) {
            // Add user message
            const userMessage = document.createElement('div');
            userMessage.className = 'ai-message ai-message-user';
            userMessage.innerHTML = `<div class="ai-message-content">${messageText}</div>`;
            aiMessages.appendChild(userMessage);
            
            aiInput.value = '';
            
            // Simulate AI typing
            const typingIndicator = document.createElement('div');
            typingIndicator.className = 'ai-message ai-message-bot';
            typingIndicator.innerHTML = `<div class="ai-message-content">...</div>`;
            aiMessages.appendChild(typingIndicator);
            aiMessages.scrollTop = aiMessages.scrollHeight;
            
            // Simulate AI response
            setTimeout(() => {
                typingIndicator.remove();
                
                const aiResponse = document.createElement('div');
                aiResponse.className = 'ai-message ai-message-bot';
                
                // Simple response logic
                let response = "I understand your question. ";
                if (messageText.toLowerCase().includes('help')) {
                    response = "I'd be happy to help! Could you provide more details about what you're studying?";
                } else if (messageText.toLowerCase().includes('explain')) {
                    response = "Let me break that down for you step by step. First, we need to understand the fundamental concept...";
                } else {
                    response = "That's an interesting question! Based on what you're asking, I recommend focusing on the core principles first, then working through practice examples.";
                }
                
                aiResponse.innerHTML = `<div class="ai-message-content">${response}</div>`;
                aiMessages.appendChild(aiResponse);
                aiMessages.scrollTop = aiMessages.scrollHeight;
            }, 1500);
        }
    }

    if (sendAIBtn) {
        sendAIBtn.addEventListener('click', sendAIMessage);
    }

    if (aiInput) {
        aiInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendAIMessage();
            }
        });
    }

    // ============================================
    // SETTINGS MODULE
    // ============================================

    const toggleSwitches = document.querySelectorAll('.toggle-switch');
    toggleSwitches.forEach(toggle => {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('active');
        });
    });

    const saveSettingsBtn = document.querySelector('.btn-save-settings');
    if (saveSettingsBtn) {
        saveSettingsBtn.addEventListener('click', () => {
            const originalText = saveSettingsBtn.textContent;
            saveSettingsBtn.textContent = 'Saved!';
            saveSettingsBtn.style.background = '#43b581';
            
            setTimeout(() => {
                saveSettingsBtn.textContent = originalText;
                saveSettingsBtn.style.background = '';
            }, 2000);
        });
    }
}

// ============================================
// GLOBAL ANIMATIONS
// ============================================

// Add smooth entrance animations to all modules when they become active
const moduleObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
            const target = mutation.target;
            if (target.classList.contains('active') && target.classList.contains('module')) {
                target.style.animation = 'fadeIn 0.4s ease';
            }
        }
    });
});

document.querySelectorAll('.module').forEach(module => {
    moduleObserver.observe(module, { attributes: true });
});

// ============================================
// PERFORMANCE OPTIMIZATIONS
// ============================================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimize scroll listeners
if (window.innerWidth > 768) {
    const optimizedScroll = debounce(() => {
        // Scroll-based animations can go here
    }, 10);
    
    window.addEventListener('scroll', optimizedScroll);
}

// ============================================
// MOBILE MENU TOGGLE (for responsive)
// ============================================

// Create mobile menu toggle for sidebar
if (window.innerWidth <= 768) {
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) {
        const menuToggle = document.createElement('button');
        menuToggle.className = 'mobile-menu-toggle';
        menuToggle.innerHTML = '☰';
        menuToggle.style.cssText = `
            position: fixed;
            top: 20px;
            left: 20px;
            z-index: 1001;
            background: var(--accent);
            color: white;
            border: none;
            border-radius: 8px;
            padding: 10px 15px;
            font-size: 20px;
            cursor: pointer;
        `;
        
        document.body.appendChild(menuToggle);
        
        menuToggle.addEventListener('click', () => {
            sidebar.style.display = sidebar.style.display === 'none' || !sidebar.style.display ? 'flex' : 'none';
        });
    }
}

console.log('StudyCircle loaded successfully! 🎓');

