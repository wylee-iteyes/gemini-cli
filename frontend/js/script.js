document.getElementById('send-btn').addEventListener('click', sendMessage);
document.getElementById('user-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

async function sendMessage() {
    const userInput = document.getElementById('user-input');
    const chatMessages = document.getElementById('chat-messages');
    const message = userInput.value.trim();

    if (!message) return;

    // 사용자 메시지 추가
    appendMessage('user', message);
    userInput.value = '';

    // 로딩 표시
    const loadingMsg = appendMessage('ai', '생각 중...');

    try {
        const response = await fetch('http://127.0.0.1:5000/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ message: message }),
        });

        const data = await response.json();
        chatMessages.removeChild(loadingMsg);

        if (data.response) {
            appendMessage('ai', data.response);
        } else if (data.error) {
            appendMessage('ai', '오류가 발생했습니다: ' + data.error);
        }
    } catch (error) {
        chatMessages.removeChild(loadingMsg);
        appendMessage('ai', '서버 연결에 실패했습니다.');
        console.error('Error:', error);
    }
}

function appendMessage(sender, text) {
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.classList.add(sender === 'user' ? 'user-message' : 'ai-message');
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return messageDiv;
}
