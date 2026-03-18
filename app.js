const EMOTION_GROUPS = [
  {
    id: "joy",
    name: "Золотой ретривер в состоянии чистого счастья",
    imageUrl: "assets/dog_joy.png",
    description: "Сегодня ты — тот самый пёс, который бежит навстречу хозяину после 5 минут разлуки, как будто не виделись целый год. Хвост не остановить. Мир прекрасен. 🐾",
    keywords: ["радость", "счастье", "веселье", "удовольствие", "наслаждение", "ликование", "восторг", "воодушевление", "оживление", "приподнятость", "праздничность", "эйфория", "кайф", "удовлетворение", "умиротворенность"]
  },
  {
    id: "calm",
    name: "Бульдог в состоянии дзен-комы",
    imageUrl: "assets/dog_calm.png",
    description: "Ты сейчас как бульдог на солнечном подоконнике. Проблемы? Не слышал. Дедлайны? Где-то там. Твоё тело плавно приобрело форму любимого кресла. 🛋️",
    keywords: ["спокойствие", "умиротворение", "гармония", "покой", "расслабленность", "безмятежность", "легкость", "тепло", "уют", "благодарность", "довольство", "принятие", "тихость", "мягкость", "комфорт"]
  },
  {
    id: "interest",
    name: "Сиба-ину в режиме исследователя",
    imageUrl: "assets/dog_interest.png",
    description: "Уши торчком, нос работает, глаза горят. Ты сегодня весь в деле. Где-то там прячется ответ — и ты его найдёшь, даже если придётся перерыть весь двор. 🔍",
    keywords: ["интерес", "любопытство", "увлеченность", "вовлеченность", "сосредоточенность", "вдохновение", "заинтересованность", "азарт", "предвкушение", "исследовательность", "энтузиазм", "мотивация", "драйв", "поток", "продуктивность"]
  },
  {
    id: "confidence",
    name: "Чихуахуа, которая всё решит",
    imageUrl: "assets/dog_confidence.png",
    description: "Маленький, но космический. Ты сегодня входишь в комнату как будто уже знаешь все ответы. Не трогай — сделает сам. 💅",
    keywords: ["уверенность", "смелость", "решимость", "стойкость", "собранность", "устойчивость", "контроль", "самообладание", "внутренняя сила", "храбрость", "дерзость", "амбициозность", "напористость", "независимость", "самоценность"]
  },
  {
    id: "love",
    name: "Ретривер, переполненный нежностью",
    imageUrl: "assets/dog_love.jpeg",
    description: "Ты сегодня такой мягкий и тёплый, что рядом с тобой хочется остаться навсегда. Обнимашки включены, режим заботы активирован. Лапу! ❤️",
    keywords: ["любовь", "нежность", "привязанность", "симпатия", "забота", "доверие", "близость", "теплота", "восхищение", "умиление", "благодарность", "преданность", "участие", "эмпатия", "сердечность"]
  },
  {
    id: "neutral",
    name: "Капибара в режиме «и так сойдёт»",
    imageUrl: "assets/dog_neutral.png",
    description: "Ты сегодня просто есть. Не хорошо, не плохо — ровно. Как фоновая музыка в лифте: присутствуешь, никому не мешаешь, всё нормально. 😶",
    keywords: ["нейтральность", "ровность", "обычность", "стабильность", "спокойность", "отсутствие", "пустоватость", "фоновость", "отстраненность", "будничность"]
  },
  {
    id: "tired",
    name: "Энергосберегающий мопс на 1%",
    imageUrl: "assets/dog_tired.png",
    description: "Батарейка критически низкая. Тело функционирует на автопилоте, глаза закрываются сами. Ты заслужил лечь прямо там, где стоишь — никто не осудит. 💤",
    keywords: ["усталость", "сонливость", "вялость", "апатичность", "заторможенность", "разбитость", "истощение", "выжатость", "опустошение", "слабость", "переутомление", "безжизненность", "ленивость", "инертность", "медлительность", "апатия"]
  },
  {
    id: "embarrassed",
    name: "Корги, провалившийся сквозь землю",
    imageUrl: "assets/dog_embarrassed.png",
    description: "Ушки прижаты, взгляд в сторону, хочется стать невидимым. Ты только что вспомнил что-то из прошлого — и внутри всё сжалось. Всё нормально, лапу! 🙈",
    keywords: ["смущение", "неловкость", "застенчивость", "стеснение", "скованность", "растерянность", "конфуз", "неудобство", "робость", "зажатость", "тревожность", "неуверенность"]
  },
  {
    id: "surprised",
    name: "Сиба-ину в шоке от жизни",
    imageUrl: "assets/dog_surprised.png",
    description: "Глаза как блюдца. Рот приоткрыт. Ты только что узнал что-то, что изменило всё. Мозг перезагружается… пожалуйста, подождите. 😳",
    keywords: ["удивление", "изумление", "шок", "ошеломление", "поражение", "недоумение", "озадаченность", "потрясение", "шокированность", "впечатленность", "благоговение", "вау"]
  },
  {
    id: "sad",
    name: "Грустный мопс у дождливого окна",
    imageUrl: "assets/dog_sad.png",
    description: "Ты смотришь в окно и думаешь о чём-то своём. На улице, наверное, дождь. Внутри — тоже немного. Это нормально — иногда просто нужно погрустить. 🌧️",
    keywords: ["грусть", "печаль", "тоска", "уныние", "подавленность", "меланхолия", "скорбь", "сожаление", "расстройство", "огорчение", "боль", "потерянность", "безрадостность", "унылость", "хандра", "одиночество", "изоляция", "покинутость", "ненужность", "отверженность", "отчужденность", "отдаленность", "неприкаянность", "пустота", "невидимость", "эмоциональность"]
  },
  {
    id: "anxiety",
    name: "Вибрирующий корги-паника",
    imageUrl: "assets/dog_anxiety.png",
    description: "Ты сейчас вибрируешь на частоте экзистенциального ужаса. Всё кажется слишком громким, слишком быстрым, слишком всем. Срочно нужен пледик и что-то тёплое. 😰",
    keywords: ["тревога", "беспокойство", "волнение", "нервозность", "страх", "испуг", "паника", "напряжение", "настороженность", "опасение", "неуверенность", "тревожность", "предчувствие", "мандраж", "гипербдительность"]
  },
  {
    id: "anger",
    name: "Микро-демон-чихуахуа на пределе",
    imageUrl: "assets/dog_anger.png",
    description: "Маленький, но ненависть безгранична. Одно неверное движение — и будет кусь. К тебе сегодня лучше не подходить без предварительного извинения. 😤",
    keywords: ["раздражение", "злость", "гнев", "ярость", "бешенство", "агрессия", "досада", "возмущение", "негодование", "фрустрация", "вспыльчивость", "злость на себя", "озлобленность", "ожесточение", "недовольство"]
  },
  {
    id: "disgust",
    name: "Тревожная жаба с принципами",
    imageUrl: "assets/dog_disgust.png",
    description: "Ты сегодня встретил что-то, что просто не укладывается в голове. Внутреннее «фу» зашкалило. Жаба внутри тебя согласна — это было лишнее. Дыши. 🐸",
    keywords: ["отвращение", "брезгливость", "неприязнь", "омерзение", "антипатия", "отталкивание", "тошнотворность", "моральное отвращение", "непринятие"]
  },
  {
    id: "shame",
    name: "Голубь, которому неловко сверху",
    imageUrl: "assets/dog_shame.png",
    description: "Ты сегодня смотришь на себя немного сверху вниз. Что-то пошло не так — и ты об этом знаешь. Но голубь тоже иногда роняет что-то не туда. Простим. 🕊️",
    keywords: ["стыд", "вина", "самоуничижение", "раскаяние", "угрызения", "самоукор", "чувство вины", "сожаление о поступке", "внутренняя зажатость", "униженность", "беспомощность", "бессилие", "безнадежность", "отчаяние", "безысходность", "сломленность", "обреченность", "потеря опоры", "капитуляция", "тупик", "эмоциональный коллапс"]
  },
  {
    id: "pride",
    name: "Ретривер с медалью на шее",
    imageUrl: "assets/dog_pride.jpeg",
    description: "Ты сегодня знаешь себе цену — и это ровно столько, сколько нужно. Хвост высоко, взгляд уверенный. Ты справился — и это очень видно. 🏅",
    keywords: ["гордость", "самоуважение", "достоинство", "значимость", "удовлетворенность", "признание", "важность", "успешность", "уязвимость", "ранимость", "открытость", "хрупкость", "чувствительность", "беззащитность", "оголенность", "подозрительность", "недоверие", "закрытость", "защищенность", "оборонительность", "скепсис", "барьер"]
  },
  {
    id: "resentment",
    name: "Чайка обиды на берегу",
    imageUrl: "assets/dog_resentment.png",
    description: "Ты сегодня орёшь молча. Внутри всё кипит, но снаружи — тишина. Кто-то задел — и ты это не забыл. Чайка понимает. Чайка тоже так умеет. 🌊",
    keywords: ["обида", "задетость", "уязвленность", "оскорбленность", "ущемленность", "внутренний протест", "горечь", "resentment"]
  }
];

const FALLBACK = {
  name: "Чайка",
  imageUrl: "assets/seagull.png",
  description: "Слишком хаотично для собаки. Абсолютно чайка"
};

document.addEventListener('DOMContentLoaded', () => {
    const introCard = document.getElementById('introCard');
    const moodInput = document.getElementById('moodInput');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const restartBtn = document.getElementById('restartBtn');
    const errorMsg = document.getElementById('errorMsg');
    
    const bottomTitle = document.getElementById('bottomTitle');
    const inputWrapper = document.getElementById('inputWrapper');
    const autocompleteList = document.getElementById('autocompleteList');
    const heroImg = document.querySelector('.main-portrait');
    let slideshowInterval;

    analyzeBtn.addEventListener('click', processInput);
    moodInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') processInput();
    });

    const allKeywords = [...new Set(EMOTION_GROUPS.flatMap(g => g.keywords))].sort();

    moodInput.addEventListener('input', (e) => {
        const val = e.target.value.toLowerCase().trim();
        autocompleteList.innerHTML = '';
        
        if (val.length === 1) {
            const matches = allKeywords.filter(k => k.toLowerCase().startsWith(val));
            if (matches.length > 0) {
                matches.forEach(match => {
                    const div = document.createElement('div');
                    div.className = 'autocomplete-item';
                    div.textContent = match;
                    div.addEventListener('click', () => {
                        moodInput.value = match;
                        autocompleteList.style.display = 'none';
                        processInput();
                    });
                    autocompleteList.appendChild(div);
                });
                autocompleteList.style.display = 'flex';
            } else {
                autocompleteList.style.display = 'none';
            }
        } else {
            autocompleteList.style.display = 'none';
        }
    });

    document.addEventListener('click', (e) => {
        if (!inputWrapper.contains(e.target)) {
            autocompleteList.style.display = 'none';
        }
    });

    restartBtn.addEventListener('click', () => {
        // Сразу прячем изображение и заголовок
        heroImg.style.opacity = '0';
        bottomTitle.style.opacity = '0';
        
        setTimeout(() => {
            bottomTitle.textContent = "Открой своё истинное собачье состояние";
            restartBtn.style.display = 'none';
            inputWrapper.style.display = 'flex';
            autocompleteList.style.display = 'none';
            moodInput.value = '';
            
            if (slides.length > 0) {
                currentSlideIdx = (currentSlideIdx + 1) % slides.length;
                heroImg.src = slides[currentSlideIdx];
            }
            startSlideshow();
            moodInput.focus();
            
            heroImg.style.opacity = '1';
            bottomTitle.style.opacity = '1';
        }, 150);
    });

    function processInput() {
        const text = moodInput.value.trim().toLowerCase();

        if (!text) {
            errorMsg.classList.add('visible');
            return;
        }
        errorMsg.classList.remove('visible');

        const result = analyzeMood(text);
        showResult(result);
    }

    function analyzeMood(text) {
        let bestGroup = null;
        let bestScore = 0;

        for (const group of EMOTION_GROUPS) {
            let score = 0;
            for (const kw of group.keywords) {
                if (text.includes(kw.toLowerCase())) {
                    score++;
                }
            }
            if (score > bestScore) {
                bestScore = score;
                bestGroup = group;
            }
        }

        return bestScore > 0 ? bestGroup : FALLBACK;
    }

    function showResult(data) {
        if (slideshowInterval) clearInterval(slideshowInterval);
        
        heroImg.style.opacity = '0';
        bottomTitle.style.opacity = '0';
        
        setTimeout(() => {
            heroImg.src = data.imageUrl;
            bottomTitle.textContent = data.description;
            
            if (data.name === "Чайка") {
                restartBtn.textContent = "Нет, я собака!";
            } else {
                restartBtn.textContent = "Я другая собака";
            }
            
            heroImg.style.opacity = '1';
            bottomTitle.style.opacity = '1';
            
            inputWrapper.style.display = 'none';
            autocompleteList.style.display = 'none';
            restartBtn.style.display = 'inline-block';
        }, 150);
    }

    let slides = [];
    let currentSlideIdx = 0;
    
    function startSlideshow() {
        if (slideshowInterval) clearInterval(slideshowInterval);
        slideshowInterval = setInterval(() => {
            if (slides.length === 0) return;
            currentSlideIdx = (currentSlideIdx + 1) % slides.length;
            heroImg.src = slides[currentSlideIdx];
        }, 2000);
    }

    function initHeroSlideshow() {
        if (!heroImg) return;

        const EXCLUDE_IDS = ['confidence', 'calm', 'embarrassed', 'interest', 'neutral', 'surprised'];
        slides = EMOTION_GROUPS
            .filter(g => !EXCLUDE_IDS.includes(g.id))
            .map(g => g.imageUrl);
        
        // Initial setup to avoid bad first image
        if (slides.length > 0) {
            heroImg.src = slides[0];
        }

        // Preload all images silently
        slides.forEach(src => { const i = new Image(); i.src = src; });

        startSlideshow();
    }

    function initPawPrints() {
        const pawSVG = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="50" cy="65" rx="22" ry="18" />
            <ellipse cx="24" cy="42" rx="10" ry="12" transform="rotate(-15 24 42)" />
            <ellipse cx="40" cy="33" rx="10" ry="12" transform="rotate(-5 40 33)" />
            <ellipse cx="58" cy="33" rx="10" ry="12" transform="rotate(5 58 33)" />
            <ellipse cx="74" cy="42" rx="10" ry="12" transform="rotate(15 74 42)" />
        </svg>`;

        function rand(min, max) { return min + Math.random() * (max - min); }

        function createPrint(x, y, angleDeg, delay, lifetime) {
            const el = document.createElement('div');
            el.className = 'paw-print';
            el.innerHTML = pawSVG;
            el.style.cssText = `
                left: ${x - 14}px;
                top: ${y - 14}px;
                --rot: ${angleDeg}deg;
                animation-duration: ${lifetime}ms;
                animation-delay: ${delay}ms;
            `;
            document.body.appendChild(el);
            setTimeout(() => el.remove(), delay + lifetime + 50);
        }

        function spawnTrail() {
            const W = window.innerWidth;
            const H = window.innerHeight;

            const edge = Math.floor(Math.random() * 4);
            let startX, startY;
            if (edge === 0)      { startX = rand(0, W); startY = -30; }
            else if (edge === 1) { startX = W + 30; startY = rand(0, H); }
            else if (edge === 2) { startX = rand(0, W); startY = H + 30; }
            else                 { startX = -30; startY = rand(0, H); }

            const exitX = rand(W * 0.2, W * 0.8);
            const exitY = rand(H * 0.2, H * 0.8);
            const cp1x = rand(W * 0.1, W * 0.9);
            const cp1y = rand(H * 0.1, H * 0.9);
            const cp2x = rand(W * 0.1, W * 0.9);
            const cp2y = rand(H * 0.1, H * 0.9);

            const steps = 10 + Math.floor(Math.random() * 8);
            const stepDelay = rand(80, 160);
            const printLifetime = Math.round(rand(2200, 3200));
            const lateralOffset = 14;

            function bezier(t, p0, p1, p2, p3) {
                const mt = 1 - t;
                return mt*mt*mt*p0 + 3*mt*mt*t*p1 + 3*mt*t*t*p2 + t*t*t*p3;
            }

            for (let i = 0; i < steps; i++) {
                const t = i / (steps - 1);
                const tNext = Math.min(1, (i + 0.5) / (steps - 1));

                const cx = bezier(t, startX, cp1x, cp2x, exitX);
                const cy = bezier(t, startY, cp1y, cp2y, exitY);
                const nx = bezier(tNext, startX, cp1x, cp2x, exitX);
                const ny = bezier(tNext, startY, cp1y, cp2y, exitY);

                const angleDeg = Math.atan2(ny - cy, nx - cx) * (180 / Math.PI) + 90;
                const perpAngle = Math.atan2(ny - cy, nx - cx) + Math.PI / 2;
                const side = i % 2 === 0 ? 1 : -1;
                const px = cx + Math.cos(perpAngle) * lateralOffset * side + rand(-5, 5);
                const py = cy + Math.sin(perpAngle) * lateralOffset * side + rand(-5, 5);

                createPrint(px, py, angleDeg, i * stepDelay, printLifetime);
            }
        }

        spawnTrail();
        setTimeout(spawnTrail, rand(900, 1400));

        function scheduleNext() {
            const delay = rand(2500, 5000);
            setTimeout(() => {
                spawnTrail();
                if (Math.random() < 0.3) {
                    setTimeout(spawnTrail, rand(300, 800));
                }
                scheduleNext();
            }, delay);
        }
        scheduleNext();
    }

    initHeroSlideshow();
    initPawPrints();
});
