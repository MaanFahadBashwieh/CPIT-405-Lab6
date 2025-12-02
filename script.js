// Helper functions for cookies
function setCookie(name, value, days) {
    const d = new Date();
    d.setTime(d.getTime() + (days*24*60*60*1000));
    document.cookie = `${name}=${encodeURIComponent(value)};expires=${d.toUTCString()};path=/`;
}

function getCookie(name) {
    const cname = name + "=";
    const decoded = decodeURIComponent(document.cookie);
    const ca = decoded.split(';');
    for(let c of ca) {
        c = c.trim();
        if (c.indexOf(cname) === 0) return c.substring(cname.length, c.length);
    }
    return "";
}

function eraseCookie(name) {
    setCookie(name, "", -1);
}

// Initial state
let likes = parseInt(getCookie("likes")) || 0;
let dislikes = parseInt(getCookie("dislikes")) || 0;
let comments = getCookie("comments") ? JSON.parse(getCookie("comments")) : [];

// DOM Elements
const likeBtn = document.getElementById("like-btn");
const dislikeBtn = document.getElementById("dislike-btn");
const likeCount = document.getElementById("like-count");
const dislikeCount = document.getElementById("dislike-count");
const commentInput = document.getElementById("comment-input");
const submitComment = document.getElementById("submit-comment");
const resetBtn = document.getElementById("reset-btn");
const commentsList = document.getElementById("comments-list");

// Functions to update UI
function updateUI() {
    likeCount.textContent = likes;
    dislikeCount.textContent = dislikes;
    commentsList.innerHTML = "";
    comments.forEach(c => {
        const li = document.createElement("li");
        li.textContent = c;
        commentsList.appendChild(li);
    });
}

// Load UI initially
updateUI();

// Event Listeners
likeBtn.addEventListener("click", () => {
    if (!getCookie("voted")) {
        likes++;
        setCookie("likes", likes, 7);
        setCookie("voted", "like", 7);
        updateUI();
    } else {
        alert("You have already voted!");
    }
});

dislikeBtn.addEventListener("click", () => {
    if (!getCookie("voted")) {
        dislikes++;
        setCookie("dislikes", dislikes, 7);
        setCookie("voted", "dislike", 7);
        updateUI();
    } else {
        alert("You have already voted!");
    }
});

submitComment.addEventListener("click", () => {
    const comment = commentInput.value.trim();
    if (!comment) return;
    if (!getCookie("commented")) {
        comments.push(comment);
        setCookie("comments", JSON.stringify(comments), 7);
        setCookie("commented", "true", 7);
        commentInput.value = "";
        updateUI();
    } else {
        alert("You have already submitted a comment!");
    }
});

resetBtn.addEventListener("click", () => {
    likes = 0;
    dislikes = 0;
    comments = [];
    eraseCookie("likes");
    eraseCookie("dislikes");
    eraseCookie("voted");
    eraseCookie("comments");
    eraseCookie("commented");
    updateUI();
});
