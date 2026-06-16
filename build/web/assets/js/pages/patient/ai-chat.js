const chatWindow = document.getElementById('chatWindow');
const chatForm = document.getElementById('chatForm');
const chatInput = document.getElementById('chatInput');

const endpoint = window.ApiClient.buildUrl('/ai-chat');

const simulateAiReply = (question) => {
    const lower = question.toLowerCase();
    if (lower.includes('glucose') || lower.includes('blood sugar')) {
        return 'Please share your latest glucose level and whether you have eaten recently.';
    }
    if (lower.includes('bmi') || lower.includes('weight') || lower.includes('height')) {
        return 'I can help with BMI. Please tell me your height and weight.';
    }
    if (lower.includes('symptom') || lower.includes('pain') || lower.includes('fatigue')) {
        return 'Please describe your current symptoms and any recent changes in your energy levels.';
    }
    if (lower.includes('family') || lower.includes('history')) {
        return 'Tell me if there is any family history of diabetes or related conditions.';
    }
    return 'Thank you. Please share additional health information like blood pressure, lifestyle habits, or symptoms.';
};

const addMessage = (text, type = 'incoming') => {
    const message = document.createElement('div');
    message.className = `message ${type}`; // Sửa từ chat-message thành message
    
    const avatar = document.createElement('div');
    avatar.className = `message-avatar ${type === 'incoming' ? 'ai' : 'user'}`;
    avatar.innerHTML = type === 'incoming' ? '<i class="bi bi-robot"></i>' : 'U';
    
    const content = document.createElement('div');
    content.className = 'message-content';
    
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    bubble.textContent = text;
    
    const time = document.createElement('div');
    time.className = 'message-time';
    time.textContent = 'Vừa xong';
    
    content.appendChild(bubble);
    content.appendChild(time);
    
    message.appendChild(avatar);
    message.appendChild(content);
    
    chatWindow.appendChild(message);
    chatWindow.scrollTop = chatWindow.scrollHeight;
};

const updateHealthSummary = (data) => {
    if (!data) return;

    // Update mini health form fields
    if (data.urea !== undefined && data.urea !== 0) {
        document.getElementById('chatUrea').value = data.urea;
    }
    if (data.cr !== undefined && data.cr !== 0) {
        document.getElementById('chatCr').value = data.cr;
    }
    if (data.hba1c !== undefined && data.hba1c !== 0) {
        document.getElementById('chatHba1c').value = data.hba1c;
    }
    if (data.chol !== undefined && data.chol !== 0) {
        document.getElementById('chatChol').value = data.chol;
    }
    if (data.tg !== undefined && data.tg !== 0) {
        document.getElementById('chatTg').value = data.tg;
    }
    if (data.hdl !== undefined && data.hdl !== 0) {
        document.getElementById('chatHdl').value = data.hdl;
    }
    if (data.ldl !== undefined && data.ldl !== 0) {
        document.getElementById('chatLdl').value = data.ldl;
    }
    if (data.vldl !== undefined && data.vldl !== 0) {
        document.getElementById('chatVldl').value = data.vldl;
    }
    if (data.weight !== undefined && data.weight !== 0) {
        document.getElementById('chatWeight').value = data.weight;
    }
    if (data.height !== undefined && data.height !== 0) {
        document.getElementById('chatHeight').value = data.height;
    }
    if (data.symptoms !== undefined && data.symptoms !== "" && data.symptoms !== "0") {
        document.getElementById('chatSymptoms').value = data.symptoms;
    }
};

chatForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    
    addMessage(text, 'outgoing');
    chatInput.value = '';

        // Hiển thị trạng thái đang nhập
        const typingIndicator = document.createElement('div');
        typingIndicator.className = 'message incoming';
        typingIndicator.id = 'typingIndicator';
        typingIndicator.innerHTML = `
            <div class="message-avatar ai"><i class="bi bi-robot"></i></div>
            <div class="message-content">
                <div class="typing-indicator">
                    <div class="typing-dots">
                        <span></span><span></span><span></span>
                    </div>
                </div>
            </div>
        `;
        chatWindow.appendChild(typingIndicator);
        chatWindow.scrollTop = chatWindow.scrollHeight;

        try {
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: `message=${encodeURIComponent(text)}`,
            });
            
            const responseText = await response.text();
            console.log("Raw Response from Servlet:", responseText);
            
            let data;
            try {
                // Thử parse JSON thô
                data = JSON.parse(responseText.trim());
            } catch (e) {
                console.error("Initial JSON Parse Error:", e);
                // Nếu thất bại, thử bóc tách JSON bằng regex (đề phòng Servlet trả về text thừa)
                const jsonMatch = responseText.match(/\{[\s\S]*\}/);
                if (jsonMatch) {
                    try {
                        data = JSON.parse(jsonMatch[0]);
                    } catch (e2) {
                        console.error("Regex JSON Parse Error:", e2);
                    }
                }
            }
            
            // Xóa indicator
            if(document.getElementById('typingIndicator')) document.getElementById('typingIndicator').remove();
            
            if (data) {
                // Xử lý trường hợp data.reply cũng là một chuỗi JSON (AI double encode)
                let finalReply = data.reply;
                let healthData = data.healthData;

                if (typeof finalReply === 'string' && finalReply.trim().startsWith('{')) {
                    try {
                        const nestedData = JSON.parse(finalReply);
                        if (nestedData.reply) {
                            finalReply = nestedData.reply;
                            if (nestedData.healthData) healthData = nestedData.healthData;
                        }
                    } catch (e) {}
                }

                if (finalReply) {
                    addMessage(finalReply, 'incoming');
                    if (healthData) updateHealthSummary(healthData);
                } else {
                    addMessage("Xin lỗi, AI trả về dữ liệu không đúng cấu trúc.", 'incoming');
                }
            } else {
                addMessage("Lỗi cấu trúc dữ liệu từ máy chủ. Vui lòng thử lại.", 'incoming');
            }
        } catch (error) {
            console.error("Chat error:", error);
            if(document.getElementById('typingIndicator')) document.getElementById('typingIndicator').remove();
            addMessage("Không thể kết nối với máy chủ. Vui lòng kiểm tra mạng.", 'incoming');
        }
});

// Submit health record from chat (end conversation and save to history)
function submitHealthRecordFromChat() {
    const healthData = {
        urea: document.getElementById('chatUrea').value,
        creatinine: document.getElementById('chatCr').value,
        hba1c: document.getElementById('chatHba1c').value,
        cholesterol: document.getElementById('chatChol').value,
        tg: document.getElementById('chatTg').value,
        hdl: document.getElementById('chatHdl').value,
        ldl: document.getElementById('chatLdl').value,
        vldl: document.getElementById('chatVldl').value,
        weight: document.getElementById('chatWeight').value,
        height: document.getElementById('chatHeight').value,
        symptoms: document.getElementById('chatSymptoms').value
    };

    // Collect chat history from the chat window
    const chatMessages = [];
    const messageElements = document.querySelectorAll('.message');
    messageElements.forEach(msg => {
        const content = msg.querySelector('.message-bubble');
        const time = msg.querySelector('.message-time');
        const isOutgoing = msg.classList.contains('outgoing');
        
        if (content) {
            const sender = isOutgoing ? 'Patient' : 'AI';
            const text = content.textContent || content.innerText;
            const timestamp = time ? time.textContent : new Date().toLocaleString();
            
            chatMessages.push(`${sender}: ${text.trim()}`);
        }
    });
    
    const chatHistory = chatMessages.join('\n');

    // Confirm with user
    if (!confirm('Bạn có chắc muốn gửi hồ sơ sức khỏe này? Sau khi gửi, cuộc trò chuyện với AI sẽ kết thúc và được lưu vào lịch sử.')) {
        return;
    }

    // Send data to server
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(healthData)) {
        if (value) params.append(key, value);
    }
    // Add chat history to the request
    params.append('chatHistory', chatHistory);

fetch(window.ApiClient.buildUrl('/submit-health-record'), {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString()
    })
    .then(r => r.json())
    .then(data => {
        if (data.success) {
            alert('Hồ sơ sức khỏe đã được gửi thành công!');
            window.location.href = window.ApiClient.buildUrl(`/patient/health-records/detail?id=${data.healthRecordId}`);
        } else {
            alert('Lỗi: ' + (data.error || 'Không thể gửi hồ sơ'));
        }
    })
    .catch(err => {
        console.error('Error submitting health record:', err);
        alert('Lỗi kết nối. Vui lòng thử lại.');
    });
}
