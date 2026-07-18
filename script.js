function handleEnter(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

}

function sendMessage() {

    const input = document.getElementById("message");
    const chat = document.getElementById("chat");

    const msg = input.value.trim();

    if (msg === "") return;

    // User Message
    chat.innerHTML += `
        <div class="user">
            ${msg}
        </div>
    `;

    input.value = "";

    // Auto Scroll
    chat.scrollTop = chat.scrollHeight;

    // Typing Animation
    chat.innerHTML += `
        <div class="bot typing" id="typing">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;

    chat.scrollTop = chat.scrollHeight;

    fetch("http://127.0.0.1:5000/chat", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            question: msg
        })

    })

    .then(response => response.json())

    .then(data => {

        // Remove typing animation
        const typing = document.getElementById("typing");

        if (typing) {
            typing.remove();
        }

        // Convert Markdown to HTML
        const formattedAnswer = marked.parse(data.answer);

        // Display Bot Message
        chat.innerHTML += `
            <div class="bot">
                ${formattedAnswer}
            </div>
        `;

        chat.scrollTop = chat.scrollHeight;

    })

    .catch(error => {

        const typing = document.getElementById("typing");

        if (typing) {
            typing.remove();
        }

        chat.innerHTML += `
            <div class="bot">
                ⚠️ Unable to connect to the server.
            </div>
        `;

        chat.scrollTop = chat.scrollHeight;

    });

}