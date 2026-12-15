const discordLink = "https://discord.gg/zQUdWaAyV5"; 
const telegramLink = "https://t.me/miniviperr_bot";        
const donateTgLink = "https://t.me/miniviperr";
const discordInviteCode = "zQUdWaAyV5";

let liveDiscord = null;
let liveDiscordOffline = false;

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById('link-discord').href = discordLink;
    document.getElementById('link-telegram').href = telegramLink;
    document.getElementById('link-donate').href = donateTgLink;

    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeToggle.innerText = '☀️';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        if (document.body.classList.contains('dark-mode')) {
            themeToggle.innerText = '☀️';
            localStorage.setItem('theme', 'dark');
        } else {
            themeToggle.innerText = '🌙';
            localStorage.setItem('theme', 'light');
        }
    });

    // МУЗЫКА
    const musicToggle = document.getElementById('music-toggle');
    const musicPlayer = document.querySelector('.music-player');
    const playPauseBtn = document.getElementById('play-pause');
    const nextTrackBtn = document.getElementById('next-track');
    const prevTrackBtn = document.getElementById('prev-track');
    const volumeSlider = document.getElementById('volume-slider');
    const bgMusic = document.getElementById('bg-music');
    const trackTitle = document.getElementById('track-title');
    const sources = bgMusic.querySelectorAll('source');
    
    // НАЗВАНИЯ ТРЕКОВ (В ТОМ ЖЕ ПОРЯДКЕ, ЧТО И В HTML)
    const trackNames = [
        "Bobby Helms - Jingle Bell Rock",
        "Dean Martin - Let It Snow",
        "Wham! - Last Christmas"
    ];

    let currentTrackIndex = 0;

    function loadTrack(index) {
        bgMusic.src = sources[index].src;
        bgMusic.load();
        
        if (trackNames[index]) {
            trackTitle.innerText = trackNames[index];
        } else {
            trackTitle.innerText = "Трек " + (index + 1);
        }
        
        trackTitle.style.animation = 'none';
        trackTitle.offsetHeight; 
        trackTitle.style.animation = null;
    }

    loadTrack(currentTrackIndex);

    musicToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        musicPlayer.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
        if (!musicPlayer.contains(e.target)) {
            musicPlayer.classList.remove('active');
        }
    });

    playPauseBtn.addEventListener('click', () => {
        if (bgMusic.paused) {
            bgMusic.play();
            playPauseBtn.innerText = '⏸️';
        } else {
            bgMusic.pause();
            playPauseBtn.innerText = '▶️';
        }
    });

    nextTrackBtn.addEventListener('click', () => {
        currentTrackIndex = (currentTrackIndex + 1) % sources.length;
        loadTrack(currentTrackIndex);
        bgMusic.play();
        playPauseBtn.innerText = '⏸️';
    });

    prevTrackBtn.addEventListener('click', () => {
        currentTrackIndex = (currentTrackIndex - 1 + sources.length) % sources.length;
        loadTrack(currentTrackIndex);
        bgMusic.play();
        playPauseBtn.innerText = '⏸️';
    });

    bgMusic.addEventListener('ended', () => {
        currentTrackIndex = (currentTrackIndex + 1) % sources.length;
        loadTrack(currentTrackIndex);
        bgMusic.play();
    });

    volumeSlider.addEventListener('input', (e) => {
        bgMusic.volume = e.target.value;
    });

    bgMusic.volume = 0.5;

    // ОСТАЛЬНОЕ
    const scrollToTopBtn = document.getElementById("scrollToTop");
    window.onscroll = function() {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            scrollToTopBtn.style.display = "block";
        } else {
            scrollToTopBtn.style.display = "none";
        }
    };
    scrollToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;
        
        revealElements.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); 

    if(document.getElementById('page-home').style.display !== 'none') {
        startTypewriter('ru');
    }

    initMobileMenu();
    initCustomCursor();
    initParticles();
    initNewYearToggle();
    initWinterReflections();
    init3DTilt();
    initKonamiCode();
    startNewYearTimer();
    initPWA();
    initLiveStatus();

    const startPage = new URLSearchParams(window.location.search).get('page');
    if (startPage === 'important' || startPage === 'donate') {
        showPage(startPage);
    }

    setTimeout(() => {
        const newYearToggle = document.getElementById('newyear-toggle');
        if (!document.body.classList.contains('new-year-mode')) {
            newYearToggle.click();
        }
    }, 100);
});

function showPage(pageId) {
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(sec => sec.style.display = 'none');
    const target = document.getElementById('page-' + pageId);
    target.style.display = 'block';

    document.querySelectorAll('#main-nav > a').forEach(link => link.classList.remove('active'));
    const activeLink = document.getElementById('nav-' + pageId);
    if (activeLink) activeLink.classList.add('active');
    
    target.style.animation = 'none';
    target.offsetHeight; 
    target.style.animation = null; 

    const currentLang = document.getElementById('lang-ru').classList.contains('active-lang') ? 'ru' : 'en';

    if(pageId === 'home') {
        setTimeout(() => {
            startTypewriter(currentLang);
        }, 50);
    } else if (pageId === 'important') {
        setTimeout(() => {
            typewriterEffect('t-important-title', translations[currentLang].importantTitle);
            typewriterEffect('t-important-desc', translations[currentLang].importantDesc);
        }, 50);
    } else if (pageId === 'donate') {
        setTimeout(() => {
            typewriterEffect('t-donate-title', translations[currentLang].donateTitle);
            typewriterEffect('t-donate-desc1', translations[currentLang].donateDesc1, true);
        }, 50);
    }
}

const translations = {
    ru: {
        navHome: "Главная", navImportant: "Важное", navDonate: "Донатик",
        homeTitle: "Добро пожаловать!",
        homeDesc: "Этот сайт перенаправит вас на Discord сервер создателей сайта и бота для Telegram.",
        statServers: "1", statServersDesc: "Сервер",
        statUsers: "12", statUsersDesc: "Участников",
        statUptime: "99.9%", statUptimeDesc: "Аптайм",
        liveOnline: "онлайн",
        liveMembers: "участников",
        liveUpdated: "обновлено в",
        liveOffline: "офлайн",
        liveJoin: "Присоединиться",
        importantTitle: "Важные ссылки",
        importantDesc: "Здесь вы можете найти наши основные проекты.",
        discordDesc: "По ссылке ниже вы сможете перейти на Discord сервер создателей.",
        btnDiscord: "Перейти в Discord",
        telegramDesc: "По ссылке вы сможете найти нашего бота для Telegram.",
        btnTelegram: "Открыть Telegram-бота",
        donateTitle: "Поддержать проект",
        donateDesc1: "Если вы хотите поддержать нас, то вы можете написать в ТГ личку @miniviperr. Также вы можете тыкнуть по картинке ниже и поддержать через DonationAlerts.",
        donateDesc2: "Также вы можете накинуть туда нфтишок, которые мы продадим и обновим хостинги и купим хороший домен.",
        footer: "Все права защищены."
    },
    en: {
        navHome: "Home", navImportant: "Important", navDonate: "Donate",
        homeTitle: "Welcome!",
        homeDesc: "This website will redirect you to the Discord server of the creators and a Telegram bot.",
        statServers: "1", statServersDesc: "Server",
        statUsers: "12", statUsersDesc: "Members",
        statUptime: "99.9%", statUptimeDesc: "Uptime",
        liveOnline: "online",
        liveMembers: "members",
        liveUpdated: "updated at",
        liveOffline: "offline",
        liveJoin: "Join",
        importantTitle: "Important Links",
        importantDesc: "Here you can find our main projects.",
        discordDesc: "You can use the link below to join the creators' Discord server.",
        btnDiscord: "Join Discord",
        telegramDesc: "You can find our Telegram bot at the link.",
        btnTelegram: "Open Telegram Bot",
        donateTitle: "Support the Project",
        donateDesc1: "If you want to support us, you can message us on Telegram @miniviperr. You can also click on the picture below and support via DonationAlerts.",
        donateDesc2: "You can also send us an NFT, which we will sell to update our hosting and buy a good domain.",
        footer: "All rights reserved."
    }
};

function setLang(lang) {
    document.documentElement.lang = lang;

    document.getElementById('nav-home').innerText = translations[lang].navHome;
    document.getElementById('nav-important').innerText = translations[lang].navImportant;
    document.getElementById('nav-donate').innerText = translations[lang].navDonate;

    if (document.getElementById('page-home').style.display !== 'none') {
        startTypewriter(lang);
    } else if (document.getElementById('page-important').style.display !== 'none') {
        typewriterEffect('t-important-title', translations[lang].importantTitle);
        typewriterEffect('t-important-desc', translations[lang].importantDesc);
    } else if (document.getElementById('page-donate').style.display !== 'none') {
        typewriterEffect('t-donate-title', translations[lang].donateTitle);
        typewriterEffect('t-donate-desc1', translations[lang].donateDesc1, true);
    }

    document.getElementById('t-home-desc').innerText = translations[lang].homeDesc;

    document.getElementById('t-stat-servers').innerText = translations[lang].statServers;
    document.getElementById('t-stat-servers-desc').innerText = translations[lang].statServersDesc;
    document.getElementById('t-stat-users').innerText = liveDiscord ? String(liveDiscord.members) : translations[lang].statUsers;
    document.getElementById('t-stat-users-desc').innerText = translations[lang].statUsersDesc;
    document.getElementById('t-stat-uptime').innerText = translations[lang].statUptime;
    document.getElementById('t-stat-uptime-desc').innerText = translations[lang].statUptimeDesc;

    document.getElementById('t-discord-desc').innerText = translations[lang].discordDesc;
    document.getElementById('t-telegram-desc').innerText = translations[lang].telegramDesc;
    
    document.getElementById('t-btn-discord-text').innerText = translations[lang].btnDiscord;
    document.getElementById('t-btn-telegram-text').innerText = translations[lang].btnTelegram;

    document.getElementById('t-donate-desc2').innerText = translations[lang].donateDesc2;

    document.getElementById('t-footer').innerText = translations[lang].footer;

    document.getElementById('lang-ru').classList.remove('active-lang');
    document.getElementById('lang-en').classList.remove('active-lang');
    document.getElementById('lang-' + lang).classList.add('active-lang');

    const liveOnlineLabel = document.getElementById('t-live-online');
    if (liveOnlineLabel) {
        liveOnlineLabel.innerText = translations[lang].liveOnline;
        document.getElementById('t-live-members').innerText = translations[lang].liveMembers;
        document.getElementById('t-live-join').innerText = translations[lang].liveJoin;
        renderLiveStatus();
    }
}

function startTypewriter(lang = 'ru') {
    const text = translations[lang].homeTitle;
    const element = document.getElementById('t-home-title');
    if (!element) return;
    
    element.innerHTML = '<span id="typewriter-text"></span><span class="typewriter-cursor">&nbsp;</span>';
    
    const textSpan = document.getElementById('typewriter-text');
    const cursor = element.querySelector('.typewriter-cursor');
    let i = 0;
    const speed = 100; 

    function typeWriter() {
        if (i < text.length) {
            textSpan.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, speed);
        } else {
            cursor.style.display = 'none';
        }
    }
    cursor.style.display = 'inline-block';
    typeWriter();
}

function typewriterEffect(elementId, text, isHtml = false) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    element.innerHTML = '';
    
    let textToType = text;
    let finalHtml = text;

    if (isHtml) {
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = text;
        textToType = tempDiv.textContent || tempDiv.innerText || "";
    }
    
    let i = 0;
    const speed = 30; 
    
    function typeWriter() {
        if (i < textToType.length) {
            element.textContent += textToType.charAt(i);
            i++;
            setTimeout(typeWriter, speed);
        } else {
            if (isHtml) {
                element.innerHTML = finalHtml;
            }
        }
    }
    typeWriter();
}

function startNewYearTimer() {
    const targetDate = new Date('2027-01-01T00:00:00+05:00').getTime();

    setInterval(() => {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            document.getElementById("days").innerText = "00";
            document.getElementById("hours").innerText = "00";
            document.getElementById("minutes").innerText = "00";
            document.getElementById("seconds").innerText = "00";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days < 10 ? "0" + days : days;
        document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
        document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
        document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;
    }, 1000);
}

function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    const links = document.querySelectorAll('a, button, .btn-link');
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursor.classList.add('hover-active');
        });
        link.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover-active');
        });
    });
}

function init3DTilt() {
    const cards = document.querySelectorAll('.card, .stat-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
        });
    });
}

let animationFrameId = null;
let particleType = 'snow';
let particlesArray = [];
let mouse = { x: null, y: null, radius: 150 };

function initParticles() {
    const canvas = document.getElementById('particles-bg');
    const ctx = canvas.getContext('2d');
    const particleToggle = document.getElementById('particle-toggle');

    const menu = document.createElement('div');
    menu.className = 'particle-menu';
    menu.innerHTML = `
        <button data-type="snow" class="active">❄️ Снежинки</button>
        <button data-type="rain">🌧️ Дождь</button>
        <button data-type="matrix">🟩 Матрица</button>
        <button data-type="dots">🔴 Точки</button>
        <button data-type="off">🚫 Выключить</button>
    `;
    particleToggle.parentElement.style.position = 'relative';
    particleToggle.parentElement.appendChild(menu);

    const menuButtons = menu.querySelectorAll('button');

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.x;
        mouse.y = e.y;
    });

    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticleArray();
    });

    class Particle {
        constructor() {
            this.reset();
            this.y = Math.random() * canvas.height; 
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = 0 - Math.random() * 100; 
            this.size = Math.random() * 1.5 + 1.2;
            this.density = (Math.random() * 30) + 10; 
            this.speedY = Math.random() * 1.5 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 0.5 - 0.25;
            this.opacity = Math.random() * 0.6 + 0.4;
            this.char = String.fromCharCode(Math.floor(Math.random() * 96) + 33);
        }

        update() {
            if (mouse.x != null && mouse.y != null) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                let maxDistance = mouse.radius;
                
                if (distance < maxDistance) {
                    let forceDirectionX = dx / distance;
                    let forceDirectionY = dy / distance;
                    let force = (maxDistance - distance) / maxDistance;
                    
                    this.x -= forceDirectionX * force * this.density;
                    this.y -= forceDirectionY * force * this.density;
                }
            }

            this.x += this.speedX;
            this.y += this.speedY;
            this.rotation += this.rotationSpeed;

            if (this.y > canvas.height + 20) {
                this.reset();
            }
            
            if (this.x > canvas.width + 20) this.x = -20;
            if (this.x < -20) this.x = canvas.width + 20;
        }

        draw() {
            if (particleType === 'snow') {
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rotation * Math.PI / 180);
                ctx.strokeStyle = `rgba(255, 255, 255, ${this.opacity})`;
                ctx.lineWidth = 1.2;
                ctx.lineCap = 'round';
                for (let i = 0; i < 6; i++) {
                    ctx.rotate(Math.PI / 3);
                    ctx.beginPath();
                    ctx.moveTo(0, 0);
                    ctx.lineTo(0, -this.size * 3.5);
                    ctx.stroke();
                    ctx.beginPath();
                    ctx.moveTo(0, -this.size * 2);
                    ctx.lineTo(-this.size * 0.8, -this.size * 2.8);
                    ctx.stroke();
                    ctx.beginPath();
                    ctx.moveTo(0, -this.size * 2);
                    ctx.lineTo(this.size * 0.8, -this.size * 2.8);
                    ctx.stroke();
                }
                ctx.restore();
            } else if (particleType === 'rain') {
                ctx.strokeStyle = `rgba(174, 194, 224, ${this.opacity})`;
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(this.x, this.y);
                ctx.lineTo(this.x + this.speedX * 2, this.y - this.size * 6);
                ctx.stroke();
            } else if (particleType === 'matrix') {
                ctx.fillStyle = `rgba(0, 255, 0, ${this.opacity})`;
                ctx.font = `${this.size * 6}px monospace`;
                ctx.fillText(this.char, this.x, this.y);
            } else if (particleType === 'dots') {
                ctx.fillStyle = `rgba(255, 0, 0, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    function initParticleArray() {
        particlesArray = [];
        let numberOfParticles = (canvas.width * canvas.height) / 6000; 
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animate() {
        if (particleType === 'off') {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            return; 
        }
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        animationFrameId = requestAnimationFrame(animate);
    }

    function startAnimation() {
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        initParticleArray();
        animate();
    }

    startAnimation();

    let pressTimer;
    let isLongPress = false;

    particleToggle.addEventListener('mousedown', () => {
        isLongPress = false;
        pressTimer = setTimeout(() => {
            isLongPress = true;
            menu.classList.add('active');
        }, 400);
    });

    particleToggle.addEventListener('mouseup', () => {
        clearTimeout(pressTimer);
        if (!isLongPress) {
            menu.classList.toggle('active');
        }
    });

    particleToggle.addEventListener('mouseleave', () => {
        clearTimeout(pressTimer);
    });

    document.addEventListener('click', (e) => {
        if (!particleToggle.contains(e.target) && !menu.contains(e.target)) {
            menu.classList.remove('active');
        }
    });

    menuButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            menuButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            particleType = btn.getAttribute('data-type');
            
            if (particleType === 'snow') particleToggle.innerText = '❄️';
            else if (particleType === 'rain') particleToggle.innerText = '🌧️';
            else if (particleType === 'matrix') particleToggle.innerText = '🟩';
            else if (particleType === 'dots') particleToggle.innerText = '🔴';
            else particleToggle.innerText = '🚫';

            if (particleType !== 'off') {
                startAnimation();
            } else {
                if (animationFrameId) cancelAnimationFrame(animationFrameId);
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
            menu.classList.remove('active');
        });
    });

    window.startAnimation = startAnimation;
    window.getParticleType = () => particleType;
    window.setParticleType = (type) => { particleType = type; };
}

function initKonamiCode() {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight'];
    let konamiIndex = 0;

    window.addEventListener('keydown', (e) => {
        if (e.key.startsWith('Arrow')) {
            e.preventDefault();
        }

        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                document.body.classList.toggle('red-snow');
                
                document.body.style.transition = 'filter 0.2s';
                document.body.style.filter = 'brightness(1.5)';
                setTimeout(() => {
                    document.body.style.filter = 'none';
                }, 200);

                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });
}

function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');
    if (!menuToggle || !mainNav) return;

    const setOpen = (open) => {
        mainNav.classList.toggle('open', open);
        document.body.classList.toggle('menu-open', open);
        menuToggle.setAttribute('aria-expanded', String(open));
    };

    menuToggle.addEventListener('click', () => {
        setOpen(!mainNav.classList.contains('open'));
    });

    mainNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('click', (e) => {
        if (!mainNav.contains(e.target) && !menuToggle.contains(e.target)) {
            setOpen(false);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setOpen(false);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 860) setOpen(false);
    });
}

function initNewYearToggle() {
    const newYearToggle = document.getElementById('newyear-toggle');
    const garland = document.getElementById('garland');
    const winterFooter = document.getElementById('winter-footer');
    const particleToggle = document.getElementById('particle-toggle');

    newYearToggle.addEventListener('click', () => {
        document.body.classList.toggle('new-year-mode');
        
        if (document.body.classList.contains('new-year-mode')) {
            garland.style.display = 'block';
            winterFooter.style.display = 'block';
            newYearToggle.innerText = '🌴'; 
            
            document.body.classList.add('dark-mode');
            document.getElementById('theme-toggle').innerText = '☀️';
            
            window.setParticleType('snow');
            particleToggle.innerText = '❄️';
            window.startAnimation();
            
            const menuButtons = document.querySelectorAll('.particle-menu button');
            menuButtons.forEach(b => b.classList.remove('active'));
            document.querySelector('.particle-menu button[data-type="snow"]').classList.add('active');
        } else {
            garland.style.display = 'none';
            winterFooter.style.display = 'none';
            newYearToggle.innerText = '🎄';
        }
    });
}

function initWinterReflections() {
    const footer = document.getElementById('winter-footer');
    if (!footer || footer.dataset.mirror === 'true') return;
    footer.dataset.mirror = 'true';

    footer.querySelectorAll('.scene-item:not(.scene-tree--far)').forEach(item => {
        const reflection = item.cloneNode(true);
        reflection.classList.add('scene-reflection');
        reflection.setAttribute('aria-hidden', 'true');
        item.after(reflection);
    });
}

/* PWA: установка приложения и офлайн-режим */
function initPWA() {
    const installBtn = document.getElementById('install-app');
    let deferredPrompt = null;

    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('sw.js').catch(() => {});
        });
    }

    window.addEventListener('beforeinstallprompt', (event) => {
        event.preventDefault();
        deferredPrompt = event;
        if (installBtn) installBtn.classList.add('show');
    });

    if (installBtn) {
        installBtn.addEventListener('click', async () => {
            if (!deferredPrompt) return;
            deferredPrompt.prompt();
            try {
                await deferredPrompt.userChoice;
            } catch (error) {
                /* пользователь закрыл диалог — ничего страшного */
            }
            deferredPrompt = null;
            installBtn.classList.remove('show');
        });
    }

    window.addEventListener('appinstalled', () => {
        deferredPrompt = null;
        if (installBtn) installBtn.classList.remove('show');
    });
}

/* Живой статус Discord: онлайн и число участников */
function initLiveStatus() {
    if (!document.getElementById('live-status')) return;

    const cached = readLiveCache();
    if (cached) {
        liveDiscord = cached;
        renderLiveStatus();
    }

    loadLiveStatus();
    setInterval(() => {
        if (!document.hidden) loadLiveStatus();
    }, 120000);

    window.addEventListener('online', loadLiveStatus);
    window.addEventListener('offline', () => {
        liveDiscordOffline = true;
        renderLiveStatus();
    });
}

function readLiveCache() {
    try {
        const raw = localStorage.getItem('mv.discord.status');
        if (!raw) return null;
        const data = JSON.parse(raw);
        if (data && Number.isFinite(data.members) && Number.isFinite(data.online)) return data;
    } catch (error) {
        /* localStorage может быть недоступен */
    }
    return null;
}

async function loadLiveStatus() {
    try {
        const response = await fetch(
            'https://discord.com/api/v10/invites/' + discordInviteCode + '?with_counts=true&with_expiration=true',
            { cache: 'no-store' }
        );
        if (!response.ok) throw new Error('HTTP ' + response.status);

        const data = await response.json();
        if (typeof data.approximate_member_count !== 'number') throw new Error('Bad payload');

        liveDiscord = {
            online: typeof data.approximate_presence_count === 'number' ? data.approximate_presence_count : 0,
            members: data.approximate_member_count,
            ts: Date.now()
        };
        liveDiscordOffline = false;

        try {
            localStorage.setItem('mv.discord.status', JSON.stringify(liveDiscord));
        } catch (error) {
            /* кэш не обязателен */
        }
    } catch (error) {
        liveDiscordOffline = true;
        if (!liveDiscord) liveDiscord = readLiveCache();
    }

    renderLiveStatus();
}

function renderLiveStatus() {
    const onlineEl = document.getElementById('live-online');
    if (!onlineEl) return;

    const lang = document.getElementById('lang-ru').classList.contains('active-lang') ? 'ru' : 'en';
    const tr = translations[lang];
    const isOffline = liveDiscordOffline || !navigator.onLine;

    onlineEl.textContent = liveDiscord ? String(liveDiscord.online) : '—';
    document.getElementById('live-members').textContent = liveDiscord ? String(liveDiscord.members) : '—';

    const dot = document.getElementById('live-dot');
    if (dot) dot.classList.toggle('is-offline', isOffline);

    const updated = document.getElementById('live-updated');
    if (updated) {
        if (liveDiscord) {
            const time = new Date(liveDiscord.ts).toLocaleTimeString(
                lang === 'ru' ? 'ru-RU' : 'en-GB',
                { hour: '2-digit', minute: '2-digit' }
            );
            updated.textContent = (isOffline ? tr.liveOffline + ' · ' : '') + tr.liveUpdated + ' ' + time;
        } else {
            updated.textContent = isOffline ? tr.liveOffline : '';
        }
    }

    const usersCard = document.getElementById('t-stat-users');
    if (usersCard && liveDiscord) usersCard.textContent = String(liveDiscord.members);
}
