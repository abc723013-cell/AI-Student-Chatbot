
const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

function addMessage(message, sender) {
    const div = document.createElement("div");
    div.className = sender + "-message";
    div.textContent = message;

    div.style.padding = "12px";
    div.style.margin = "10px 0";
    div.style.borderRadius = "12px";
    div.style.background = sender === "user"
        ? "#dce7ff" : "#e8f5e9";

    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function getAnswer(question) {
    const q = question.toLowerCase();

  if (q === "hi" || q === "hello" || q.startsWith("hello ")) {
        return "Hello! Welcome. How can I help you today?";
    }

    if (q.includes("machine learning")) {
        return "Machine Learning is a branch of AI that helps computers learn from data.";
    }

    if (q.includes("python")) {
        return "Python is a popular programming language used in AI, data science and web development.";
    }

    if (q.includes("java")) {
        return "Java is an object-oriented programming language used to build applications.";
    }

    if (q.includes("exam")) {
        return "Make a study timetable, revise important topics and practise previous year questions.";
    }

    if (q.includes("thank")) {
        return "You're welcome! Happy to help you.";
    }

    return "That's an interesting question! I am still learning. Please try asking about studies, Python, Java or Machine Learning.";
}

function sendMessage() {
    const question = userInput.value.trim();

    if (question === "") {
        return;
    }

    addMessage(question, "user");

    const answer = getAnswer(question);

    addMessage(answer, "bot");

    userInput.value = "";
}

sendBtn.addEventListener("click", sendMessage);

userInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});
