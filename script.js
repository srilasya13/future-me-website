function saveMessage() {
    let name = document.getElementById("name").value;
    let date = document.getElementById("date").value;
    let message = document.getElementById("message").value;

    if (!name || !date || !message) {
        alert("Please fill all fields 🌸");
        return;
    }

    let messages = JSON.parse(localStorage.getItem("futureMessages")) || [];

    messages.push({ name, date, message });

    localStorage.setItem("futureMessages", JSON.stringify(messages));

    alert("Saved for your future self 💫");

    document.getElementById("name").value = "";
    document.getElementById("date").value = "";
    document.getElementById("message").value = "";
}

function viewMessages() {
    let messages = JSON.parse(localStorage.getItem("futureMessages")) || [];
    let now = new Date();

    let output = "";

    messages.forEach(m => {
        let messageTime = new Date(m.date);

        if (messageTime <= now) {
            let formatted = new Date(m.date).toLocaleString();
            output += `🌸 ${m.name}\n⏳ ${formatted}\n💌 ${m.message}\n\n`;
        } else {
            let formatted = new Date(m.date).toLocaleString();
            output += `🔒 Locked until ${formatted} ⏰✨\n\n`;
        }
    });

    alert(output || "No messages yet 🌙");
}