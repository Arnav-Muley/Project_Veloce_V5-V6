$(document).ready(function () {

  /* ===============================
     COMMON HELPERS
  =============================== */

  function showMessage(id, text, type = "success") {
    const box = $("#" + id);
    box
      .removeClass("success error")
      .addClass(type)
      .text(text)
      .fadeIn();

    setTimeout(() => box.fadeOut(), 3000);
  }

  function saveToStorage(key, data) {
    const existing = JSON.parse(localStorage.getItem(key)) || [];
    existing.push(data);
    localStorage.setItem(key, JSON.stringify(existing));
  }

  /* ===============================
     COMMITTEE VALIDATION + STORAGE
  =============================== */

  $("#committee .submit-btn").on("click", function (e) {
    e.preventDefault();

    const clubName = $("#clubName").val().trim();
    const memberName = $("#memberName").val().trim();
    const position = $("#position").val();
    const email = $("#memberEmail").val().trim();
    const phone = $("#memberPhone").val().trim();

    if (!clubName || !memberName || !position || !email || !phone) {
      showMessage("committeeMsg", "❌ All fields are required", "error");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      showMessage("committeeMsg", "❌ Invalid email format", "error");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      showMessage("committeeMsg", "❌ Phone must be 10 digits", "error");
      return;
    }

    const member = {
      clubName,
      memberName,
      position,
      email,
      phone,
      createdAt: new Date().toISOString()
    };

    saveToStorage("committeeMembers", member);
    showMessage("committeeMsg", "✅ Committee member added successfully");

    $(document).ready(function () {

  /* ===============================
     COMMON HELPERS
  =============================== */

  function showMessage(id, text, type = "success") {
    const box = $("#" + id);
    box
      .removeClass("success error")
      .addClass(type)
      .text(text)
      .fadeIn();

    setTimeout(() => box.fadeOut(), 3000);
  }

  function saveToStorage(key, data) {
    const existing = JSON.parse(localStorage.getItem(key)) || [];
    existing.push(data);
    localStorage.setItem(key, JSON.stringify(existing));
  }

  /* ===============================
     COMMITTEE VALIDATION + STORAGE
  =============================== */

  $("#committee .submit-btn").on("click", function (e) {
    e.preventDefault();

    const clubName = $("#clubName").val().trim();
    const memberName = $("#memberName").val().trim();
    const position = $("#position").val();
    const email = $("#memberEmail").val().trim();
    const phone = $("#memberPhone").val().trim();

    if (!clubName || !memberName || !position || !email || !phone) {
      showMessage("committeeMsg", "❌ All fields are required", "error");
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(email)) {
      showMessage("committeeMsg", "❌ Invalid email format", "error");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      showMessage("committeeMsg", "❌ Phone must be 10 digits", "error");
      return;
    }

    const member = {
      clubName,
      memberName,
      position,
      email,
      phone,
      createdAt: new Date().toISOString()
    };

    saveToStorage("committeeMembers", member);
    showMessage("committeeMsg", "✅ Committee member added successfully");

    loadCommittee();

    $("#clubName, #memberName, #memberEmail, #memberPhone").val("");
    $("#position").val("");
  });

  /* ===============================
     SUCCESS STORIES VALIDATION
  =============================== */

  $("#stories .submit-btn").on("click", function (e) {
    e.preventDefault();

    const clubName = $("#storyClubName").val().trim();
    const title = $("#storyTitle").val().trim();
    const description = $("#storyDescription").val().trim();
    const date = $("#storyDate").val();
    const author = $("#storyAuthor").val().trim();

    if (!clubName || !title || !description || !date || !author) {
      showMessage("storiesMsg", "❌ All fields are required", "error");
      return;
    }

    if (description.length < 20) {
      showMessage("storiesMsg", "❌ Description must be at least 20 characters", "error");
      return;
    }

    const story = {
      clubName,
      title,
      description,
      date,
      author,
      createdAt: new Date().toISOString()
    };

    saveToStorage("successStories", story);
    showMessage("storiesMsg", "🏆 Success story added");

    loadStories();

    $("#storyClubName, #storyTitle, #storyDescription, #storyAuthor").val("");
    $("#storyDate").val("");
  });

  /* ===============================
     EMAIL SIMULATION LOGGING
  =============================== */

  $(".send-btn").on("click", function () {
    const stories = JSON.parse(localStorage.getItem("successStories")) || [];

    if (stories.length === 0) {
      alert("❌ No success stories available to send");
      return;
    }

    const emailLog = {
      subject: "VIT Success Stories Newsletter",
      recipientsCount: 50,
      storiesSent: stories.length,
      sentAt: new Date().toISOString()
    };

    saveToStorage("emailLogs", emailLog);
    loadEmails();

    $("#emailModal").addClass("active");
  });

});
/* ===============================
   DISPLAY STORED DATA
=============================== */

function loadCommittee() {
  const data = JSON.parse(localStorage.getItem("committeeMembers")) || [];
  const tbody = $("#committeeTable tbody");
  tbody.empty();

  data.forEach(member => {
    tbody.append(`
      <tr>
        <td>${member.clubName}</td>
        <td>${member.memberName}</td>
        <td>${member.position}</td>
        <td>${member.email}</td>
        <td>${member.phone}</td>
      </tr>
    `);
  });
}

function loadStories() {
  const data = JSON.parse(localStorage.getItem("successStories")) || [];
  const container = $("#storiesList");
  container.empty();

  data.forEach(story => {
    container.append(`
      <div class="card">
        <h4>${story.title}</h4>
        <p><strong>Club:</strong> ${story.clubName}</p>
        <p>${story.description}</p>
        <div class="card-meta">
          ${story.author} • ${story.date}
        </div>
      </div>
    `);
  });
}

function loadEmails() {
  const data = JSON.parse(localStorage.getItem("emailLogs")) || [];
  const tbody = $("#emailTable tbody");
  tbody.empty();

  data.forEach(mail => {
    tbody.append(`
      <tr>
        <td>${mail.subject}</td>
        <td>${mail.recipientsCount}</td>
        <td>${mail.storiesSent}</td>
        <td>${new Date(mail.sentAt).toLocaleString()}</td>
      </tr>
    `);
  });
}

/* ===============================
   INITIAL LOAD
=============================== */

loadCommittee();
loadStories();
loadEmails();


    $("#clubName, #memberName, #memberEmail, #memberPhone").val("");
    $("#position").val("");
  });

  /* ===============================
     SUCCESS STORIES VALIDATION
  =============================== */

  $("#stories .submit-btn").on("click", function (e) {
    e.preventDefault();

    const clubName = $("#storyClubName").val().trim();
    const title = $("#storyTitle").val().trim();
    const description = $("#storyDescription").val().trim();
    const date = $("#storyDate").val();
    const author = $("#storyAuthor").val().trim();

    if (!clubName || !title || !description || !date || !author) {
      showMessage("storiesMsg", "❌ All fields are required", "error");
      return;
    }

    if (description.length < 20) {
      showMessage("storiesMsg", "❌ Description must be at least 20 characters", "error");
      return;
    }

    const story = {
      clubName,
      title,
      description,
      date,
      author,
      createdAt: new Date().toISOString()
    };

    saveToStorage("successStories", story);
    showMessage("storiesMsg", "🏆 Success story added");

    $("#storyClubName, #storyTitle, #storyDescription, #storyAuthor").val("");
    $("#storyDate").val("");
  });

  /* ===============================
     EMAIL SIMULATION LOGGING
  =============================== */

  $(".send-btn").on("click", function () {
    const stories = JSON.parse(localStorage.getItem("successStories")) || [];

    if (stories.length === 0) {
      alert("❌ No success stories available to send");
      return;
    }

    const emailLog = {
      subject: "VIT Success Stories Newsletter",
      recipientsCount: 50,
      storiesSent: stories.length,
      sentAt: new Date().toISOString()
    };

    saveToStorage("emailLogs", emailLog);

    $("#emailModal").addClass("active");
  });

});
/* ===============================
   DISPLAY STORED DATA
=============================== */

function loadCommittee() {
  const data = JSON.parse(localStorage.getItem("committeeMembers")) || [];
  const tbody = $("#committeeTable tbody");
  tbody.empty();

  data.forEach(member => {
    tbody.append(`
      <tr>
        <td>${member.clubName}</td>
        <td>${member.memberName}</td>
        <td>${member.position}</td>
        <td>${member.email}</td>
        <td>${member.phone}</td>
      </tr>
    `);
  });
}

function loadStories() {
  const data = JSON.parse(localStorage.getItem("successStories")) || [];
  const container = $("#storiesList");
  container.empty();

  data.forEach(story => {
    container.append(`
      <div class="card">
        <h4>${story.title}</h4>
        <p><strong>Club:</strong> ${story.clubName}</p>
        <p>${story.description}</p>
        <div class="card-meta">
          ${story.author} • ${story.date}
        </div>
      </div>
    `);
  });
}

function loadEmails() {
  const data = JSON.parse(localStorage.getItem("emailLogs")) || [];
  const tbody = $("#emailTable tbody");
  tbody.empty();

  data.forEach(mail => {
    tbody.append(`
      <tr>
        <td>${mail.subject}</td>
        <td>${mail.recipientsCount}</td>
        <td>${mail.storiesSent}</td>
        <td>${new Date(mail.sentAt).toLocaleString()}</td>
      </tr>
    `);
  });
}

/* ===============================
   INITIAL LOAD
=============================== */

loadCommittee();
loadStories();
loadEmails();
