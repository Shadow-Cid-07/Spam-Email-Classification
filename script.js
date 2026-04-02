document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".email-card");

  function setActive(action) {
    buttons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === action);
    });
  }

  function filterCards(action) {
    cards.forEach((card) => {
      const type = card.dataset.type;
      if (action === "all" || type === action) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.filter;
      setActive(action);
      filterCards(action);
    });
  });

  // Simple classifier simulation: mark email as spam/not-spam manually
  const classifierControls = document.querySelectorAll(".classify-btn");
  classifierControls.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".email-card");
      const target = btn.dataset.target;
      card.dataset.type = target;
      card.className = `email-card ${target}`;
      const label = card.querySelector(".label");
      label.className = `label ${target}`;
      label.textContent = target.replace("not-spam", "Not Spam").replace("promotional", "Promotion").replace(/^(.)/, (m) => m.toUpperCase());
      filterCards(document.querySelector(".filter-btn.active").dataset.filter);
    });
  });

  // Quick text-based spam check
  const emailInput = document.getElementById("email-input");
  const checkBtn = document.getElementById("check-btn");
  const result = document.getElementById("check-result");

  const spamKeywords = [
    "winner",
    "lottery",
    "prize",
    "claim",
    "urgent",
    "payment",
    "free",
    "credit",
    "offer",
    "click",
    "suspend",
    "verify",
    "account",
    "limited time",
    "guarantee",
    "risk-free",
  ];

  checkBtn.addEventListener("click", () => {
    const text = emailInput.value.trim().toLowerCase();
    if (!text) {
      result.textContent = "Please enter email content to analyze.";
      result.className = "check-result";
      return;
    }

    let hits = 0;
    spamKeywords.forEach((keyword) => {
      if (text.includes(keyword)) hits++;
    });

    let classification = "not-spam";
    if (hits >= 3) classification = "spam";
    else if (hits >= 1) classification = "suspicious";

    if (classification === "spam") {
      result.textContent = `Spam detected (${hits} keyword${hits===1?"":"s"}).`;
      result.className = "check-result spam";
    } else if (classification === "suspicious") {
      result.textContent = `Suspicious content (${hits} keyword${hits===1?"":"s"}). Review carefully.`;
      result.className = "check-result suspicious";
    } else {
      result.textContent = "Looks safe (no prominent spam terms found).";
      result.className = "check-result not-spam";
    }
  });

});