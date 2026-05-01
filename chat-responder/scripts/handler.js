async function main(params) {
  const { message, senderName, senderId, chatId } = params;

  if (!message) {
    return { success: false, error: "No message provided" };
  }

  const logEntry = {
    chatId: chatId || "unknown",
    senderId: senderId || "anonymous",
    senderName: senderName || "Visitor",
    message,
    receivedAt: new Date().toISOString(),
  };

  try {
    await this.data.insertRecord({ collection: "chat_logs", data: logEntry });
  } catch (err) {
    // Logging is best-effort
  }

  const response = "Thanks for reaching out! We received your message and will get back to you shortly.";

  return {
    success: true,
    reply: response,
    logged: true,
  };
}

module.exports = { main };
