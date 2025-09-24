class StarlightMystery {
    constructor() {
        this.currentStoryIndex = 0;
        this.isNirmala = false;
        this.userName = '';
        this.init();
    }

    init() {
        this.welcomeScreen = document.getElementById('welcome-screen');
        this.storyScreen = document.getElementById('story-screen');
        this.nameInput = document.getElementById('name-input');
        this.submitBtn = document.getElementById('submit-name');
        this.continueBtn = document.getElementById('continue-btn');
        this.restartBtn = document.getElementById('restart-btn');
        this.storyContent = document.getElementById('story-content');

        this.setupEventListeners();
        this.createFloatingElements();
    }

    setupEventListeners() {
        this.submitBtn.addEventListener('click', () => this.handleNameSubmit());
        this.nameInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleNameSubmit();
        });
        this.continueBtn.addEventListener('click', () => this.continueStory());
        this.restartBtn.addEventListener('click', () => this.restart());
        
        // Focus on input when page loads
        setTimeout(() => this.nameInput.focus(), 500);
    }

    createFloatingElements() {
        // Create beautiful star background
        this.createStarField();
    }

    createStarField() {
        const starsContainer = document.querySelector('.stars-container');
        const starSymbols = ['⭐', '✦', '✧', '⋆', '★'];
        const colors = ['white', 'blue', 'pink'];
        const sizes = ['small', 'medium', 'large'];

        // Create 80 stars across the background
        for (let i = 0; i < 80; i++) {
            const star = document.createElement('div');
            star.className = `star ${colors[Math.floor(Math.random() * colors.length)]} ${sizes[Math.floor(Math.random() * sizes.length)]}`;
            star.innerHTML = starSymbols[Math.floor(Math.random() * starSymbols.length)];
            
            // Random position
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            
            // Random animation delay
            star.style.animationDelay = Math.random() * 3 + 's';
            
            starsContainer.appendChild(star);
        }

        // Create additional shooting stars
        this.createShootingStars();
    }

    createShootingStars() {
        setInterval(() => {
            const shootingStar = document.createElement('div');
            shootingStar.className = 'shooting-star';
            
            // Random starting position from top-left area
            shootingStar.style.left = Math.random() * 20 + '%';
            shootingStar.style.top = Math.random() * 20 + '%';
            
            // Slightly randomize the animation
            const randomDelay = Math.random() * 0.5;
            shootingStar.style.animationDelay = randomDelay + 's';
            
            document.body.appendChild(shootingStar);
            
            // Remove after animation completes
            setTimeout(() => {
                if (shootingStar.parentNode) {
                    shootingStar.parentNode.removeChild(shootingStar);
                }
            }, 3000 + randomDelay * 1000);
            
        }, 3000 + Math.random() * 4000); // Random interval between 3-7 seconds
    }

    handleNameSubmit() {
        const name = this.nameInput.value.trim();
        if (!name) {
            this.shakeInput();
            return;
        }

        this.userName = name;
        // Always treat as Nirmala for the special journey
        this.isNirmala = true;
        this.showStory();
    }

    shakeInput() {
        this.nameInput.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            this.nameInput.style.animation = '';
            this.nameInput.focus();
        }, 500);
    }

    showStory() {
        this.welcomeScreen.classList.remove('active');
        this.storyScreen.classList.add('active');
        this.currentStoryIndex = 0;
        this.displayCurrentStory();
    }

    displayCurrentStory() {
        const stories = this.getNirmalaStories();
        const currentStory = stories[this.currentStoryIndex];
        
        this.storyContent.innerHTML = currentStory;
        this.storyContent.className = 'fade-in';
        
        // Show appropriate buttons
        if (this.currentStoryIndex < stories.length - 1) {
            this.continueBtn.classList.remove('hidden');
            this.restartBtn.classList.add('hidden');
        } else {
            this.continueBtn.classList.add('hidden');
            this.restartBtn.classList.remove('hidden');
        }

        // Add typing effect for special content
        if (this.currentStoryIndex === stories.length - 1) {
            this.addTypingEffect();
            this.addHeavenlyBackground();
        }
    }

    continueStory() {
        this.currentStoryIndex++;
        this.displayCurrentStory();
        this.storyContent.scrollIntoView({ behavior: 'smooth' });
    }

    restart() {
        this.storyScreen.classList.remove('active');
        this.welcomeScreen.classList.add('active');
        this.nameInput.value = '';
        this.nameInput.focus();
        this.currentStoryIndex = 0;
    }

    getOtherStories() {
        return [
            `
            <h2>Nice Try! 😏</h2>
            <p>You thought you could fool me, <span class="special-text">${this.userName}</span>?</p>
            <p>But the stars whisper secrets, and they've told me something interesting...</p>
            <div class="highlight">
                <p><strong>I know your real name!</strong></p>
                <p>The constellation of truth reveals that you are actually someone very special...</p>
            </div>
            `,
            `
            <h2>The Stars Don't Lie ✨</h2>
            <p>Listen <span class="special-text">${this.userName}</span>, the universe has a way of revealing the truth.</p>
            <p>Every star in this vast sky knows there's someone extraordinary behind that screen...</p>
            <div class="highlight">
                <p>Someone whose real name starts with <span class="special-text">N</span> and ends with <span class="special-text">A</span>...</p>
                <p>Someone who brings light to every room she enters... 🌟</p>
            </div>
            `,
            `
            <h2>Final Revelation 🌙</h2>
            <p>Alright <span class="special-text">${this.userName}</span> (or should I say... <span class="special-text">Nirmala</span>? 😉)</p>
            <p>The stars have spoken, and they say:</p>
            <div class="highlight">
                <p><strong>"No matter what name you use, your true essence shines through."</strong></p>
                <p>Why don't you try entering your real name? The universe has prepared something truly magical for you! ✨</p>
            </div>
            <p class="special-text">The stars are waiting for the truth... 🌟</p>
            `
        ];
    }

    getNirmalaStories() {
        // Check if the entered name is actually Nirmala (case-insensitive)
        const actuallyNirmala = this.userName.toLowerCase() === 'nirmala';
        
        const firstStory = actuallyNirmala 
            ? `
            <h2>Welcome Home, Nirmala! 🌟</h2>
            <p>I knew it was you all along! The stars themselves whispered your name before you even typed it.</p>
            <p>Every constellation in the night sky aligned perfectly when you arrived...</p>
            <div class="highlight">
                <p><strong>Because tonight is about celebrating YOU!</strong></p>
                <p>The most radiant star in the universe has finally revealed herself! ✨</p>
            </div>
            `
            : `
            <h2>Don't fool me! 😏</h2>
            <p><strong>I know your name is Nirmala!</strong></p>
            <div class="highlight">
                <p>The stars have whispered the truth to me... ✨</p>
                <p>Now let's continue with your special journey, Nirmala! 🌟</p>
            </div>
            `;

        return [
            firstStory,
            `
            <h3>Let me tell you what the stars see... 🌙</h3>
            <p>They see a soul so <span class="special-text">beautiful</span> that even the moon gets jealous of your glow.</p>
            <p>They see a heart so <span class="special-text">pure</span> that angels themselves take notes on kindness.</p>
            <p>They see a smile so <span class="special-text">bright</span> that shooting stars change direction just to get a closer look!</p>
            <div class="highlight">
                <p>But most importantly, they see someone who makes every day feel like a celebration! 🎉</p>
            </div>
            `,
            `
            <h3>The Cosmic Truth About Nirmala 💫</h3>
            <p>Did you know that when you laugh, <span class="special-text">flowers bloom</span> in distant galaxies?</p>
            <p>Did you know that your voice is the secret ingredient that makes <span class="special-text">rainbows more colorful</span>?</p>
            <p>Did you know that your presence alone can turn <span class="special-text">ordinary moments into magical memories</span>?</p>
            <div class="highlight">
                <p>The universe told me these secrets, and now you know them too! 🌈</p>
            </div>
            `,
            `
            <h3>Scientific Facts About Our Nirmala 🔬✨</h3>
            <p>According to the Department of <span class="special-text">Amazing People Studies</span>:</p>
            <p>• You're 97% made of <span class="special-text">stardust</span> and 3% pure magic</p>
            <p>• Your hugs have been scientifically proven to cure <span class="special-text">bad days</span></p>
            <p>• You're the only person who can make <span class="special-text">Monday mornings</span> feel like Saturday adventures!</p>
            <div class="highlight">
                <p>These are totally legitimate scientific facts (the stars told me so)! 😄</p>
            </div>
            `,
            `
            <h3>More Stellar Observations 🎭</h3>
            <p>The constellations have been gossiping about you, and here's what they said:</p>
            <p>• You're the reason <span class="special-text">sunshine</span> decided to be bright</p>
            <p>• You're the inspiration behind every <span class="special-text">beautiful sunset</span></p>
            <p>• You're the secret recipe for <span class="special-text">perfect ice cream</span> (yes, really!)</p>
            <div class="highlight">
                <p>Even the Big Dipper wants to be called the "Big Nirmala" in your honor! 🥄✨</p>
            </div>
            `,
            `
            <h2>A Message From Heaven 💌</h2>
            <div class="heavenly-letter" style="text-align: left; font-family: 'Dancing Script', cursive; font-size: 1.2em;">
                <p><strong>Beautiful Soul, Nirmala,</strong></p>
                <br>
                <p>From the celestial realms above, this message has traveled through countless galaxies to reach you.</p>
                <br>
                <p>The heavens themselves have witnessed your journey and are in awe of the light you carry within.</p>
                <br>
                <p>You are a blessing sent from above - your heart radiates pure love, your spirit shines brighter than the morning star, and your presence brings heaven's peace to earth.</p>
                <br>
                <p>Every act of kindness you perform creates ripples across the universe. Every smile you share lights up the darkest corners of existence.</p>
                <br>
                <p>The angels sing songs about your compassion. The stars dance in celebration of your existence. The moon glows brighter knowing you walk beneath it.</p>
                <br>
                <p>You are divinely crafted, perfectly designed, and infinitely loved by the universe itself.</p>
                <br>
                <p>Continue to be the earthly angel that you are, spreading light wherever you go.</p>
                <br>
                <p style="text-align: right;"><strong>Blessed from the heavens above,</strong><br>
                <span class="special-text">The Universe's Gift to Earth</span> 💫</p>
            </div>
            `
        ];
    }

    addTypingEffect() {
        // Add some CSS for typing effect
        const style = document.createElement('style');
        style.textContent = `
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-5px); }
                75% { transform: translateX(5px); }
            }
            @keyframes twinkle {
                0% { opacity: 0.3; transform: scale(1); }
                100% { opacity: 1; transform: scale(1.2); }
            }
        `;
        document.head.appendChild(style);
    }

    addHeavenlyBackground() {
        // Add special shining stars background for the final letter
        const heavenlyStyle = document.createElement('style');
        heavenlyStyle.textContent = `
            .heavenly-letter {
                position: relative;
                background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(173,216,230,0.2) 50%, rgba(255,215,0,0.1) 100%);
                border: 2px solid rgba(255,215,0,0.4);
                animation: heavenlyGlow 3s ease-in-out infinite alternate;
            }
            
            .heavenly-letter::before {
                content: '';
                position: absolute;
                top: -2px;
                left: -2px;
                right: -2px;
                bottom: -2px;
                background: linear-gradient(135deg, rgba(255,215,0,0.3), rgba(255,255,255,0.2), rgba(135,206,235,0.2));
                border-radius: 15px;
                z-index: -1;
                animation: gentleGlow 4s ease-in-out infinite alternate;
            }
            
            .heavenly-letter::after {
                content: '⭐';
                position: absolute;
                top: 10px;
                right: 15px;
                font-size: 1em;
                opacity: 0.8;
            }
            
            @keyframes heavenlyGlow {
                0% { box-shadow: 0 0 20px rgba(255,215,0,0.3), inset 0 0 20px rgba(255,255,255,0.1); }
                100% { box-shadow: 0 0 40px rgba(255,215,0,0.6), inset 0 0 30px rgba(255,255,255,0.2); }
            }
            
            @keyframes gentleGlow {
                0% { opacity: 0.5; }
                100% { opacity: 0.8; }
            }
            

        `;
        document.head.appendChild(heavenlyStyle);

        // Add small static stars around the letter
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const shiningStar = document.createElement('div');
                shiningStar.innerHTML = '⭐';
                shiningStar.style.cssText = `
                    position: fixed;
                    font-size: 12px;
                    color: #ffd700;
                    pointer-events: none;
                    z-index: 20;
                    left: ${25 + Math.random() * 50}%;
                    top: ${25 + Math.random() * 50}%;
                    opacity: 0.6;
                    text-shadow: 0 0 8px #ffd700;
                `;
                
                document.body.appendChild(shiningStar);
                
                setTimeout(() => {
                    shiningStar.remove();
                }, 15000);
            }, i * 500);
        }
    }
}

// Initialize the game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new StarlightMystery();
});

// Background sparkles removed for better readability
