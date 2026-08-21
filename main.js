const chatWindow = document.getElementById("chat-window");
const errorToast = document.getElementById("error-toast");
const chatInput = document.getElementById("message-input");
const sendButton = document.getElementById("send-button");

const proccessMessage = (rowText) => {
  try {
    const cleanText = rowText.trim();
    if (cleanText.length === 0) {
      throw new Error("Сообщение не может быть пустым!");
    }
    const spamRegex = /спам|реклама|купи|продай|продаю|куплю|продам/i;
    if (spamRegex.test(cleanText)) {
      throw new Error("Введенное слово запрещено");
    }
    return cleanText;
  } catch (err) {
    errorToast.textContent = err.message;
    throw err.message;
  }
};

const simulateSendToServer = (text) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const processedText = proccessMessage(text);
        resolve({
          id: Date.now(),
          text: processedText,
        });
      } catch (err) {
        reject(err);
      }
      sendButton.removeAttribute("disabled");
    }, 600);
  });
};

const renderMessage = (response) => {
  const messageEl = document.createElement("div");
  const messageSendTime = new Date(response.id);
  const formatNum = (num) => (num > 9 ? num : `0${num}`);
  messageEl.innerHTML = `<h2 class="message-text">${response.text}</h2> <h5 class="message-time">${messageSendTime.getHours()}:${formatNum(messageSendTime.getMinutes())}</h5>`;
  messageEl.setAttribute("class", "message");
  chatWindow.appendChild(messageEl);
};

sendButton.addEventListener("click", () => {
  const text = chatInput.value;
  sendButton.setAttribute("disabled", true);

  simulateSendToServer(text).then((response) => {
    renderMessage(response);
    chatInput.value = "";
  });
});
