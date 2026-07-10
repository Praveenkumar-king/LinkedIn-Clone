/* messaging.js - Messaging pane controllers and automated replies */

// Mock conversations data
const CONVERSATIONS = [
  {
    id: 1,
    name: 'Sarah Connor',
    avatar: 'assets/avatars/avatar_travel.jpg',
    online: true,
    status: 'Active now',
    messages: [
      { sender: 'them', text: 'Hi Praveen, loved your portfolio website!', time: 'Yesterday, 6:04 PM' },
      { sender: 'me', text: 'Hi Sarah! Thank you, I appreciate the kind feedback.', time: 'Yesterday, 6:15 PM' },
      { sender: 'them', text: 'Are you open to discussing freelance UI projects?', time: 'Today, 11:20 AM' }
    ]
  },
  {
    id: 2,
    name: 'Marco Silva',
    avatar: 'assets/avatars/avatar_chef.jpg',
    online: false,
    status: 'Active 2h ago',
    messages: [
      { sender: 'them', text: 'Hey, did you review the sourdough pasta layout?', time: 'Tuesday, 4:10 PM' },
      { sender: 'me', text: 'Yes, looking good. I added some subtle micro-animations to the recipe selector.', time: 'Tuesday, 5:30 PM' }
    ]
  },
  {
    id: 3,
    name: 'Aria Lee',
    avatar: 'assets/avatars/avatar_artist.jpg',
    online: true,
    status: 'Active now',
    messages: [
      { sender: 'them', text: 'Hey Praveen! Check out my new 3D render.', time: 'Today, 2:15 PM' }
    ]
  }
];

let activeChatId = 1;

document.addEventListener('DOMContentLoaded', () => {
  const threadsContainer = document.getElementById('chat-threads-list');
  const chatPane = document.getElementById('messaging-chat-view');

  if (threadsContainer && chatPane) {
    renderThreadsList();
    loadActiveConversation(activeChatId);

    // Setup send message listener
    const messageForm = document.getElementById('chat-message-form');
    if (messageForm) {
      messageForm.addEventListener('submit', handleSendMessageSubmit);
      
      const textarea = document.getElementById('chat-textarea-input');
      if (textarea) {
        textarea.addEventListener('keypress', (e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            messageForm.dispatchEvent(new Event('submit'));
          }
        });
      }
    }
  }
});

/* ==========================================
   1. Render Left Threads List
   ========================================== */
function renderThreadsList() {
  const container = document.getElementById('chat-threads-list');
  if (!container) return;

  container.innerHTML = CONVERSATIONS.map(chat => {
    const lastMsg = chat.messages[chat.messages.length - 1];
    const previewText = lastMsg ? (lastMsg.sender === 'me' ? `You: ${lastMsg.text}` : lastMsg.text) : 'No messages';
    const activeClass = chat.id === activeChatId ? 'active' : '';
    const onlineBadge = chat.online ? '<div class="online-indicator"></div>' : '';

    return `
      <div class="chat-thread-item ${activeClass}" onclick="switchActiveChat(${chat.id})" data-chat-id="${chat.id}">
        <div class="chat-thread-avatar-wrapper">
          <img src="${chat.avatar}" class="chat-thread-avatar" alt="${chat.name}">
          ${onlineBadge}
        </div>
        <div class="chat-thread-meta">
          <div class="chat-thread-name-row">
            <span>${chat.name}</span>
            <span class="chat-thread-time">Today</span>
          </div>
          <span class="chat-thread-preview">${previewText}</span>
        </div>
      </div>
    `;
  }).join('');
}

/* ==========================================
   2. Switch active chat
   ========================================== */
window.switchActiveChat = function(chatId) {
  activeChatId = chatId;
  
  // Toggle layout class for mobile layout slides
  const layout = document.querySelector('.messaging-layout');
  if (layout) {
    layout.classList.add('chat-active');
  }

  // Highlight list item
  document.querySelectorAll('.chat-thread-item').forEach(item => {
    if (parseInt(item.dataset.chatId) === chatId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  loadActiveConversation(chatId);
}

// Back button trigger on mobile views to slide list back
window.closeActiveChat = function() {
  const layout = document.querySelector('.messaging-layout');
  if (layout) {
    layout.classList.remove('chat-active');
  }
}

function loadActiveConversation(chatId) {
  const chat = CONVERSATIONS.find(c => c.id === chatId);
  if (!chat) return;

  // Header Details
  const headerAvatar = document.getElementById('chat-header-avatar');
  const headerName = document.getElementById('chat-header-name');
  const headerStatus = document.getElementById('chat-header-status');

  if (headerAvatar) headerAvatar.src = chat.avatar;
  if (headerName) headerName.textContent = chat.name;
  if (headerStatus) {
    headerStatus.textContent = chat.status;
    if (chat.online) {
      headerStatus.style.color = 'var(--green-online)';
    } else {
      headerStatus.style.color = 'var(--text-secondary)';
    }
  }

  // Render Bubbles
  renderBubbles(chat.messages, chat.avatar);
}

function renderBubbles(messages, otherAvatar) {
  const viewport = document.getElementById('chat-viewport');
  if (!viewport) return;

  viewport.innerHTML = messages.map(msg => {
    const isMe = msg.sender === 'me';
    const avatar = isMe ? 'assets/avatars/avatar_praveen.jpg' : otherAvatar;
    const rowClass = isMe ? 'msg-me' : '';

    return `
      <div class="chat-msg-row ${rowClass}">
        <img src="${avatar}" class="chat-msg-avatar" alt="">
        <div class="chat-msg-content">
          <div class="chat-msg-bubble">
            <span>${msg.text}</span>
          </div>
          <span class="chat-msg-time">${msg.time || 'Just now'}</span>
        </div>
      </div>
    `;
  }).join('');

  // Scroll to bottom
  viewport.scrollTop = viewport.scrollHeight;
}

/* ==========================================
   3. Send Message Submission
   ========================================== */
function handleSendMessageSubmit(e) {
  e.preventDefault();
  const textarea = document.getElementById('chat-textarea-input');
  const text = textarea.value.trim();
  if (!text) return;

  const chat = CONVERSATIONS.find(c => c.id === activeChatId);
  if (!chat) return;

  // Add outgoing message
  const newMsg = { sender: 'me', text: text, time: 'Just now' };
  chat.messages.push(newMsg);

  // Re-render
  renderBubbles(chat.messages, chat.avatar);
  renderThreadsList(); // update preview text

  // Clear
  textarea.value = '';

  // Simulate Autoreply
  setTimeout(() => {
    triggerChatAutoReply(chat);
  }, 1500);
}

const MOCK_MESSAGES_REPLIES = [
  "That sounds like a great plan! I'll review it.",
  "Let me look at my calendar and get back to you.",
  "Excellent! Thanks for keeping me updated.",
  "Haha indeed, it requires precision. 😊",
  "Could you send over the Github repo link?",
  "Let's jump on a Zoom call tomorrow afternoon to discuss."
];

function triggerChatAutoReply(chat) {
  const randomText = MOCK_MESSAGES_REPLIES[Math.floor(Math.random() * MOCK_MESSAGES_REPLIES.length)];
  const newReply = { sender: 'them', text: randomText, time: 'Just now' };
  
  chat.messages.push(newReply);

  // Update DOM if chat is still active
  if (chat.id === activeChatId) {
    renderBubbles(chat.messages, chat.avatar);
  }

  renderThreadsList();
  showToast(`New message from ${chat.name}`);
}
