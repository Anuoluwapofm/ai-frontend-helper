document.addEventListener("DOMContentLoaded", () => {
  /* ===== USER PROFILE (INITIAL LOAD) ===== */
  let storedProfile = JSON.parse(localStorage.getItem("profile"));

  if (!storedProfile) {
    const name = prompt("Enter your name:");
    storedProfile = {
      name: name || "Developer",
      role: "Frontend Developer",
      image: "",
    };
    localStorage.setItem("profile", JSON.stringify(storedProfile));
  }

  const usernameEl = document.getElementById("username");
  if (usernameEl) usernameEl.textContent = storedProfile.name;

  /* ===== PROFILE IMAGE ===== */
  const profileImage = document.getElementById("profileImage");
  const imageInput = document.getElementById("imageInput");

  // Default avatar
  const defaultAvatar =
    "https://ui-avatars.com/api/?name=User&background=4f46e5&color=fff";

  if (profileImage) {
    profileImage.src = storedProfile.image || defaultAvatar;

    // Click avatar to upload image
    profileImage.addEventListener("click", () => {
      if (imageInput) imageInput.click();
    });
  }

  if (imageInput) {
    imageInput.addEventListener("change", function () {
      const file = this.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        profileImage.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* ===== CHAT HISTORY ===== */
  const historyList = document.getElementById("historyList");

  function renderHistory() {
    if (!historyList) return;

    const placeholder = document.getElementById("historyPlaceholder");
    historyList.innerHTML = "";

    const history = JSON.parse(localStorage.getItem("chatHistory")) || [];

    if (history.length === 0) {
      if (placeholder) placeholder.style.display = "block";
      return;
    }

    if (placeholder) placeholder.style.display = "none";

    history.forEach((item) => {
      const li = document.createElement("li");
      li.innerHTML = `<strong>You:</strong> ${item.question}<br>
                    <strong>AI:</strong> ${item.answer}`;
      historyList.appendChild(li);
    });
  }

  renderHistory();

  window.askAI = function () {
    const questionInput = document.getElementById("question");
    const answer = document.getElementById("answer");

    if (!questionInput || !answer) return;

    const question = questionInput.value.trim();
    if (!question) {
      answer.textContent = "Please ask a question.";
      return;
    }

    const aiResponse = "AI says: Practice HTML, CSS, and JavaScript daily 🚀";
    answer.textContent = aiResponse;

    const history = JSON.parse(localStorage.getItem("chatHistory")) || [];
    history.push({ question, answer: aiResponse });
    localStorage.setItem("chatHistory", JSON.stringify(history));

    questionInput.value = "";
  };

  /* ===== PROFILE FORM ===== */
  const profileNameInput = document.getElementById("profileName");
  const profileRoleInput = document.getElementById("profileRole");
  const profileMessage = document.getElementById("profileMessage");

  if (profileNameInput) profileNameInput.value = storedProfile.name;
  if (profileRoleInput) profileRoleInput.value = storedProfile.role;

  window.saveProfile = function () {
    const updatedProfile = {
      name: profileNameInput.value || "Developer",
      role: profileRoleInput.value || "Frontend Developer",
      image: profileImage.src || defaultAvatar,
    };

    localStorage.setItem("profile", JSON.stringify(updatedProfile));

    if (usernameEl) usernameEl.textContent = updatedProfile.name;
    if (profileMessage) {
      profileMessage.textContent = "Profile saved successfully ✅";
      setTimeout(() => (profileMessage.textContent = ""), 3000);
    }
  };

  /* ===== NAVIGATION ===== */
  window.showSection = function (sectionId) {
    const sections = ["home", "features", "chat", "history", "profile"];

    sections.forEach((id) => {
      const section = document.getElementById(id);
      if (section) section.style.display = "none";
    });

    const activeSection = document.getElementById(sectionId);
    if (activeSection) activeSection.style.display = "block";

    if (sectionId === "history") {
      renderHistory();
    }
  };
});
