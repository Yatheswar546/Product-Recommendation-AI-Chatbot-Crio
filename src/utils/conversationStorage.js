const STORAGE_KEY = "product-ai-conversations";

export const getSavedConversations = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Unable to load conversations:", error);
    return [];
  }
};

export const saveConversation = (conversation) => {
  try {
    const conversations = getSavedConversations();

    // Update an existing conversation instead of creating duplicates.
    const existingIndex = conversations.findIndex(
      (item) => item.id === conversation.id
    );

    const updatedConversation = {
      ...conversation,
      updatedAt: new Date().toISOString(),
    };

    if (existingIndex !== -1) {
      conversations[existingIndex] = updatedConversation;
    } else {
      conversations.unshift(updatedConversation);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));

    return true;
  } catch (error) {
    console.error("Unable to save conversation:", error);
    return false;
  }
};

export const deleteConversation = (conversationId) => {
  try {
    const conversations = getSavedConversations();

    const updatedConversations = conversations.filter(
      (item) => item.id !== conversationId
    );

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedConversations));

    return true;
  } catch (error) {
    console.error("Unable to delete conversation:", error);
    return false;
  }
};
