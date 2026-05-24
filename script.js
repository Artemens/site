// script.js

document.addEventListener('DOMContentLoaded', function() {
    // ЛОЖНЫЙ ЧАТ: Обработка отправки сообщения
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendChatBtn');
    const chatMessages = document.getElementById('chatMessages');

    if (chatInput && sendBtn) {
        // Массив заготовленных ответов "поддержки", чтобы чат выглядел живым
        const fakeSupportAnswers = [
            "Проверьте подключение к интернету.",
            "Статья по OpenVPN находится в разделе 'VPN и Сети', там есть команды для терминала.",
            "Какой именно роутер используете? Если MikroTik, там есть отдельный гайд.",
            "Попробуйте перезагрузить виртуальную машину.",
            "Напишите на почту support@virtualnet.local",
            "Сейчас все операторы заняты, ожидайте.",
            "Проверьте настройки брандмауэра Windows."
        ];

        function addUserMessage(text) {
            const msgDiv = document.createElement('div');
            msgDiv.className = 'msg user';
            msgDiv.textContent = text;
            chatMessages.appendChild(msgDiv);
            chatMessages.scrollTop = chatMessages.scrollHeight;
            
            // Имитация ответа поддержки через 1-3 секунды
            setTimeout(() => {
                const randomAnswer = fakeSupportAnswers[Math.floor(Math.random() * fakeSupportAnswers.length)];
                const supportDiv = document.createElement('div');
                supportDiv.className = 'msg support';
                supportDiv.textContent = randomAnswer;
                chatMessages.appendChild(supportDiv);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 1500 + Math.random() * 2000);
        }

        sendBtn.addEventListener('click', function() {
            const text = chatInput.value.trim();
            if (text !== '') {
                addUserMessage(text);
                chatInput.value = '';
            }
        });

        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendBtn.click();
            }
        });
    }

    // Имитация активности: добавление случайного комментария через 15 секунд (эффект живого сайта)
    const commentsContainer = document.querySelector('.comments-section');
    if (commentsContainer) {
        setTimeout(() => {
            // Проверяем, не добавили ли мы уже такой
            if (!document.querySelector('.auto-comment')) {
                const newComment = document.createElement('div');
                newComment.className = 'comment auto-comment';
                newComment.innerHTML = `
                    <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='18' fill='%23cccccc'/%3E%3Ctext x='50%25' y='55%25' font-size='14' text-anchor='middle' fill='%23555'%3E?%3C/text%3E%3C/svg%3E" alt="ava" class="ava">
                    <div class="comment-body">
                        <strong>VPNovichok</strong> <span class="time">только что</span>
                        <p>Ребята, спасибо за гайд по OpenVPN. Заработало с полпинка!</p>
                    </div>
                `;
                // Вставляем перед формой
                const form = document.querySelector('.comment-form-placeholder');
                commentsContainer.insertBefore(newComment, form);
            }
        }, 15000);
    }
});