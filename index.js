const type_area = document.getElementById("type_area");
const close_button = document.getElementById("close_button");
const send_button = document.getElementById("send_button");

// Enter fullscreen mode on focus
type_area.addEventListener("focus", () => {
    document.body.classList.add("typing-mode");
});

// Exit fullscreen on close, retain text
close_button.addEventListener("click", () => {
    type_area.blur();
    document.body.classList.remove("typing-mode");
});

// Send message (for demo, just log)
send_button.addEventListener("click", () => {
    const text = type_area.value.trim();
    if (text.length > 0) {
        chat_data.push({ name: "Rafeeq", message: text });
        type_area.value = "";
        document.body.classList.remove("typing-mode");
        renderChat(); // Refresh display
    }
});


chat_data = [
    { name: "RandomUser", message: "Hello Rafeeq!" }
]

// Render messages
function renderChat() {
    chat_messages.innerHTML = ""; // Clear previous messages
    chat_data.forEach(entry => {
        const msg = document.createElement("div");
        msg.className = "message";
        msg.innerHTML = `<strong>${entry.name}:</strong> ${entry.message}`;
        chat_messages.appendChild(msg);
    });
}

renderChat(); // Initial load
