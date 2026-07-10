/* feed.js - Home Feed rendering and sharing interactions */

// Mock feed data
const MOCK_POSTS = [
  {
    id: 1,
    name: 'Sarah Connor',
    avatar: 'assets/avatars/avatar_travel.jpg',
    headline: 'Senior UI/UX Researcher | Human-Centered Design Advocate',
    time: '2 hours ago',
    text: "Excited to share that I'm starting a new position as Lead Design Systems Researcher at Google! 🚀\n\nBig thank you to everyone who helped me along this journey. Can't wait to work with this talented team and build tools that empower developers worldwide.",
    image: 'assets/images/post_travel_1.jpg',
    likes: 342,
    comments: [
      { name: 'Marco Silva', text: 'Huge congratulations Sarah! Well deserved.' },
      { name: 'Aria Lee', text: 'This is amazing news! Best of luck in the new role.' }
    ],
    liked: false
  },
  {
    id: 2,
    name: 'Marco Silva',
    avatar: 'assets/avatars/avatar_chef.jpg',
    headline: 'Founder & Head Chef at Verde Kitchen | Food Consultant',
    time: '5 hours ago',
    text: "Consistency is key in the kitchen as it is in software engineering. Every ingredient must have its purpose, and every step must follow a logical sequence. Here is a snap of our signature rustic sourdough pasta prep today! 🍝",
    image: 'assets/images/post_chef_1.jpg',
    likes: 124,
    comments: [
      { name: 'David H.', text: 'Looks absolutely delicious Marco!' }
    ],
    liked: true
  },
  {
    id: 3,
    name: 'Aria Lee',
    avatar: 'assets/avatars/avatar_artist.jpg',
    headline: '3D Artist & Digital Illustrator | Freelance Designer',
    time: '1 day ago',
    text: "Exploring abstract geometries in Blender this week. Focusing on refraction indices and color dynamics. Here's a render I completed this morning. Feedback is always welcome!",
    image: 'assets/images/post_artist_1.jpg',
    likes: 859,
    comments: [],
    liked: false
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const feedContainer = document.getElementById('feed-container');
  if (feedContainer) {
    // Show Skeletons first
    renderFeedSkeletons(feedContainer);

    // Load actual feed after delay
    setTimeout(() => {
      renderFeedPosts(feedContainer);
    }, 1200);

    // Setup Create Post Form Submit listener
    const createPostForm = document.getElementById('create-post-form');
    if (createPostForm) {
      createPostForm.addEventListener('submit', handleCreatePostSubmit);
    }
  }
});

/* ==========================================
   1. Skeleton Loaders Render
   ========================================== */
function renderFeedSkeletons(container) {
  container.innerHTML = Array(2).fill(0).map(() => `
    <div class="card-widget skeleton-loading" style="padding: 16px; margin-bottom: 8px;">
      <div style="display: flex; gap: 12px; align-items: center; margin-bottom: 16px;">
        <div class="skeleton-avatar skeleton-loading" style="background-color:#e0e0e0;"></div>
        <div style="flex-grow:1; display:flex; flex-direction:column; gap:6px;">
          <div class="skeleton-text skeleton-loading" style="width: 40%;"></div>
          <div class="skeleton-text skeleton-loading" style="width: 70%;"></div>
        </div>
      </div>
      <div class="skeleton-text skeleton-loading" style="width: 90%;"></div>
      <div class="skeleton-text skeleton-loading" style="width: 80%;"></div>
      <div class="skeleton-rect skeleton-loading" style="height: 250px;"></div>
    </div>
  `).join('');
}

/* ==========================================
   2. Render Posts Feed
   ========================================== */
function renderFeedPosts(container) {
  container.innerHTML = ''; // clear skeletons

  MOCK_POSTS.forEach(post => {
    const postArticle = document.createElement('article');
    postArticle.className = 'card-widget post-card fade-in-up';
    postArticle.dataset.postId = post.id;

    const postImageHtml = post.image 
      ? `<div class="post-image-wrapper">
           <img src="${post.image}" alt="Post attachment">
         </div>`
      : '';

    const commentsSectionHtml = `
      <div class="comments-section" style="display: none;">
        <form class="post-comment-form" onsubmit="submitFeedComment(event, ${post.id})">
          <img src="assets/avatars/avatar_praveen.jpg" alt="">
          <div class="comment-input-wrapper">
            <input type="text" placeholder="Add a comment..." class="comment-input" required>
            <button type="submit" style="display:none;" class="btn-comment-post">Post</button>
          </div>
        </form>
        <div class="comments-container-list">
          ${post.comments.map(c => `
            <div class="comment-item">
              <div class="comment-item-name">${c.name}</div>
              <div class="comment-item-bubble">${c.text}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    postArticle.innerHTML = `
      <div class="post-card-header">
        <div class="post-poster-info">
          <img src="${post.avatar}" class="poster-avatar" alt="${post.name}">
          <div class="poster-details">
            <span class="poster-name" onclick="window.location.href='profile.html'">${post.name}</span>
            <span class="poster-headline">${post.headline}</span>
            <div class="post-time-row">
              <span>${post.time}</span> &bull; <i class="fa-solid fa-earth-americas" style="font-size:10px;"></i>
            </div>
          </div>
        </div>
        <button class="post-options-btn"><i class="fa-solid fa-ellipsis"></i></button>
      </div>

      <div class="post-card-body">
        <p class="post-text">${post.text}</p>
      </div>

      ${postImageHtml}

      <div class="post-social-stats">
        <div class="reactions-list">
          <span class="reaction-icons">
            <i class="fa-solid fa-thumbs-up like-stat-icon"></i>
            <i class="fa-solid fa-heart love-stat-icon"></i>
          </span>
          <span class="likes-count">${post.likes} reactions</span>
        </div>
        <div>
          <span class="comments-count" style="cursor:pointer;" onclick="toggleCommentsSection(${post.id})">${post.comments.length} comments</span>
        </div>
      </div>

      <div class="post-actions-bar">
        <button class="post-action-btn btn-like ${post.liked ? 'liked' : ''}" onclick="togglePostLike(this, ${post.id})">
          <i class="${post.liked ? 'fa-solid' : 'fa-regular'} fa-thumbs-up"></i>
          <span>Like</span>
        </button>
        <button class="post-action-btn" onclick="toggleCommentsSection(${post.id})">
          <i class="fa-regular fa-comment-dots"></i>
          <span>Comment</span>
        </button>
        <button class="post-action-btn" onclick="showToast('Post reposted')">
          <i class="fa-solid fa-retweet"></i>
          <span>Repost</span>
        </button>
        <button class="post-action-btn" onclick="showToast('Post sent in chat')">
          <i class="fa-regular fa-paper-plane"></i>
          <span>Send</span>
        </button>
      </div>

      ${commentsSectionHtml}
    `;

    container.appendChild(postArticle);

    // Watch comment inputs to show post button
    const commentInput = postArticle.querySelector('.comment-input');
    const commentSubmitBtn = postArticle.querySelector('.btn-comment-post');
    if (commentInput && commentSubmitBtn) {
      commentInput.addEventListener('input', () => {
        commentSubmitBtn.style.display = commentInput.value.trim().length > 0 ? 'block' : 'none';
      });
    }
  });
}

/* ==========================================
   3. Likes Toggle & Comment Box Toggle
   ========================================== */
window.togglePostLike = function(btn, postId) {
  const post = MOCK_POSTS.find(p => p.id === postId);
  if (!post) return;

  post.liked = !post.liked;
  const icon = btn.querySelector('i');
  const card = document.querySelector(`.post-card[data-post-id="${postId}"]`);
  const likesCountEl = card.querySelector('.likes-count');

  if (post.liked) {
    btn.classList.add('liked');
    icon.className = 'fa-solid fa-thumbs-up';
    btn.querySelector('i').classList.add('icon-pop');
    setTimeout(() => btn.querySelector('i').classList.remove('icon-pop'), 400);
    post.likes++;
  } else {
    btn.classList.remove('liked');
    icon.className = 'fa-regular fa-thumbs-up';
    post.likes--;
  }

  likesCountEl.textContent = `${post.likes} reactions`;
}

window.toggleCommentsSection = function(postId) {
  const card = document.querySelector(`.post-card[data-post-id="${postId}"]`);
  if (!card) return;
  const section = card.querySelector('.comments-section');
  if (section) {
    section.style.display = section.style.display === 'none' ? 'block' : 'none';
  }
}

/* ==========================================
   4. Submit In-line comment
   ========================================== */
window.submitFeedComment = function(e, postId) {
  e.preventDefault();
  const form = e.target;
  const input = form.querySelector('.comment-input');
  const text = input.value.trim();
  if (!text) return;

  const post = MOCK_POSTS.find(p => p.id === postId);
  if (!post) return;

  // Save comment
  const newComment = { name: 'Praveen Kumar B', text: text };
  post.comments.push(newComment);

  // Re-render in list
  const card = document.querySelector(`.post-card[data-post-id="${postId}"]`);
  const listContainer = card.querySelector('.comments-container-list');
  const commentsCountEl = card.querySelector('.comments-count');

  const commentDiv = document.createElement('div');
  commentDiv.className = 'comment-item';
  commentDiv.innerHTML = `
    <div class="comment-item-name">${newComment.name}</div>
    <div class="comment-item-bubble">${newComment.text}</div>
  `;
  listContainer.appendChild(commentDiv);

  commentsCountEl.textContent = `${post.comments.length} comments`;

  // Reset
  input.value = '';
  form.querySelector('.btn-comment-post').style.display = 'none';
  showToast('Comment posted successfully.');
}

/* ==========================================
   5. Create Post Modal submission
   ========================================== */
function handleCreatePostSubmit(e) {
  e.preventDefault();
  const textarea = document.getElementById('create-post-textarea');
  const text = textarea.value.trim();
  if (!text) return;

  // Construct new post mock
  const newPost = {
    id: MOCK_POSTS.length + 1,
    name: 'Praveen Kumar B',
    avatar: 'assets/avatars/avatar_praveen.jpg',
    headline: 'Frontend Developer | HTML, CSS, JavaScript',
    time: 'Just now',
    text: text,
    image: null, // text post
    likes: 0,
    comments: [],
    liked: false
  };

  // Add to top of list
  MOCK_POSTS.unshift(newPost);

  // Re-render feed
  const feedContainer = document.getElementById('feed-container');
  if (feedContainer) {
    renderFeedPosts(feedContainer);
  }

  // Clear and close
  textarea.value = '';
  closeModal('create-post-modal');
  showToast('Post shared successfully.');
}
