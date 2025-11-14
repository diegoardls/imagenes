document.addEventListener('DOMContentLoaded', () => {

    // --------- REFERENCIAS BÁSICAS ----------
    const historySidebar = document.getElementById('history-sidebar');
    const menuToggleIcon = document.querySelector('.menu-toggle-icon');

    const profileButton = document.getElementById('open-profiles-sidebar');
    const profileSidebar = document.getElementById('profile-sidebar');

    const sendButton = document.getElementById('send-button');
    const chatInput = document.getElementById('chat-input');
    const chatArea = document.getElementById('chat-area');
    const welcomeMessage = document.getElementById('welcome-message');

    const inputBar = document.querySelector(".chat-input-container-fixed");

    const newChatBtn = document.querySelector('.new-chat');
    const recentChatsList = document.querySelector('.recents ul');

    let currentChatId = null;


    // Subir barra al inicio
    inputBar.classList.add("input-up");

    // ===========================================================
    // --------- CREAR NUEVO CHAT (MYSQL) ----------
    // ===========================================================
    function startNewChat() {

        const chatName = "Chat nuevo";

        fetch("api/new_chat.php", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: "nombre=" + encodeURIComponent(chatName)
        })
        .then(res => res.text())
        .then(newChatId => {

            currentChatId = newChatId;

            addChatToSidebar(newChatId, chatName);

            // limpiar área de chat
            chatArea.innerHTML = "";
            welcomeMessage.style.display = "block";

            inputBar.classList.add("input-up"); // barra arriba
            highlightActiveChat(newChatId);
        });
    }


    // ===========================================================
    // --------- DIBUJAR CHAT EN LA LISTA LATERAL ----------
    // ===========================================================
    function addChatToSidebar(chatId, chatName) {

        const li = document.createElement("li");
        li.classList.add("recent-chat-item");
        li.setAttribute("data-chat-id", chatId);

        li.innerHTML = `
            <span class="chat-name">${chatName}</span>
            <i class="fas fa-ellipsis-v options-btn"></i>

            <div class="chat-options-menu">
                <p class="rename-option">Renombrar</p>
                <p class="delete-option">Eliminar</p>
            </div>
        `;

        // -------- CLICK EN ABRIR CHAT --------
        li.addEventListener("click", (e) => {

            if (e.target.classList.contains("options-btn") ||
                e.target.classList.contains("rename-option") ||
                e.target.classList.contains("delete-option"))
            {
                return;
            }

            openChat(chatId);
        });

        // -------- ABRIR MENÚ OPCIONES --------
        const btnOptions = li.querySelector(".options-btn");
        const menu = li.querySelector(".chat-options-menu");

        btnOptions.addEventListener("click", (e) => {
            e.stopPropagation();
            menu.style.display = menu.style.display === "block" ? "none" : "block";
        });

        document.addEventListener("click", () => {
            menu.style.display = "none";
        });

        // -------- RENOMBRAR --------
        const rename = li.querySelector(".rename-option");
        rename.addEventListener("click", () => {
            const nuevo = prompt("Nuevo nombre:", chatName);
            if (nuevo && nuevo.trim() !== "") {

                li.querySelector(".chat-name").textContent = nuevo;

                fetch("api/rename_chat.php", {
                    method: "POST",
                    headers: { "Content-Type": "application/x-www-form-urlencoded" },
                    body: `chat_id=${chatId}&nombre=${encodeURIComponent(nuevo)}`
                });
            }
        });

        // -------- ELIMINAR --------
        const deleteBtn = li.querySelector(".delete-option");
        deleteBtn.addEventListener("click", () => {

            fetch("api/delete_chat.php", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: "chat_id=" + chatId
            });

            li.remove();

            if (currentChatId == chatId) {
                chatArea.innerHTML = "";
                welcomeMessage.style.display = "block";
                inputBar.classList.add("input-up");
                currentChatId = null;
            }
        });

        recentChatsList.appendChild(li);
    }


    // ===========================================================
    // --------- ABRIR UN CHAT Y CARGAR MENSAJES ----------
    // ===========================================================
    function openChat(chatId) {

        currentChatId = chatId;

        fetch("api/get_messages.php?chat_id=" + chatId)
        .then(res => res.json())
        .then(mensajes => {

            chatArea.innerHTML = "";

            if (mensajes.length === 0) {
                welcomeMessage.style.display = "block";
            } else {
                welcomeMessage.style.display = "none";
                mensajes.forEach(msg => {
                    const msgBox = document.createElement("div");
                    msgBox.classList.add("chat-message", "user-message");
                    msgBox.innerHTML = `<p>${msg}</p>`;
                    chatArea.appendChild(msgBox);
                });
            }

            inputBar.classList.add("input-up");
            highlightActiveChat(chatId);

            chatArea.scrollTop = chatArea.scrollHeight;
        });
    }


    // ===========================================================
    // --------- RESALTAR CHAT ACTIVO ----------
    // ===========================================================
    function highlightActiveChat(chatId) {
        document.querySelectorAll(".recent-chat-item")
            .forEach(li => li.classList.remove("active-chat"));

        const active = document.querySelector(`.recent-chat-item[data-chat-id="${chatId}"]`);
        if (active) active.classList.add("active-chat");
    }


    // ===========================================================
    // --------- ENVIAR MENSAJE ----------
    // ===========================================================
    function sendMessage() {
        const messageText = chatInput.value.trim();
        if (messageText === "" || !currentChatId) return;

        fetch("api/save_message.php", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: `chat_id=${currentChatId}&mensaje=${encodeURIComponent(messageText)}`
        });

        welcomeMessage.style.display = "none";
        inputBar.classList.remove("input-up");

        const msg = document.createElement("div");
        msg.classList.add("chat-message", "user-message");
        msg.innerHTML = `<p>${messageText}</p>`;
        chatArea.appendChild(msg);

        chatInput.value = "";
        chatArea.scrollTop = chatArea.scrollHeight;
    }


    // ===========================================================
    // --------- EVENTOS ----------
    // ===========================================================
    sendButton.addEventListener("click", sendMessage);
    chatInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") sendMessage();
    });

    newChatBtn.addEventListener("click", (e) => {
        e.preventDefault();
        startNewChat();
    });

});
