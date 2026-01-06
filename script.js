// script.js

const generateBtn = document.getElementById("generateBtn");
const usersContainer = document.getElementById("users");

const countSelect = document.getElementById("count");
const genderSelect = document.getElementById("gender");
const countrySelect = document.getElementById("country");

// Build Random User API URL.[web:11]
function buildApiUrl() {
  const base = "https://randomuser.me/api/";
  const params = new URLSearchParams();

  const count = Number(countSelect.value) || 1;
  params.set("results", count);

  if (genderSelect.value) params.set("gender", genderSelect.value);
  if (countrySelect.value) params.set("nat", countrySelect.value);

  // for demo consistency
  params.set("inc", "name,location,email,login,dob,picture,gender,nat");

  return `${base}?${params.toString()}`;
}

// Convert country code (nat) to small flag emoji (rough map).
// Works for common expo demos; you can extend this list.
function natToFlag(nat) {
  if (!nat) return "";
  const map = {
    US: "🇺🇸",
    GB: "🇬🇧",
    IN: "🇮🇳",
    AU: "🇦🇺",
    CA: "🇨🇦",
    DE: "🇩🇪",
    FR: "🇫🇷",
    BR: "🇧🇷",
  };
  return map[nat.toUpperCase()] || "";
}

// Render user cards
function renderUsers(users) {
  if (!users || users.length === 0) {
    usersContainer.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">😕</span>
        <h2>No users found</h2>
        <p>Try changing the filters and click Generate Users again.</p>
      </div>
    `;
    return;
  }

  const cards = users
    .map((user) => {
      const fullName = `${user.name.title} ${user.name.first} ${user.name.last}`;
      const email = user.email;
      const cityCountry = `${user.location.city}, ${user.location.country}`;
      const picture = user.picture.large;
      const age = user.dob.age;
      const nat = user.nat;
      const flag = natToFlag(nat);

      const genderLabel =
        user.gender === "male"
          ? "Male"
          : user.gender === "female"
          ? "Female"
          : "Other";

      return `
        <article class="user-card">
          <div class="user-avatar">
            <img src="${picture}" alt="${fullName}" loading="lazy" />
            <span class="gender-pill">${genderLabel}</span>
          </div>

          <div class="user-info">
            <h3>${fullName}</h3>
            <p class="email">${email}</p>
            <div class="user-meta">
              <span class="badge">Username: ${user.login.username}</span>
              <span class="badge">${cityCountry}</span>
            </div>
          </div>

          <div class="user-extra">
            <span class="age-pill">${age} yrs</span>
            <span class="country">${flag} ${nat}</span>
          </div>
        </article>
      `;
    })
    .join("");

  usersContainer.innerHTML = cards;
}

// Fetch and display
async function generateUsers() {
  usersContainer.innerHTML = `
    <div class="empty-state">
      <span class="empty-icon">⏳</span>
      <h2>Loading users...</h2>
      <p>Fetching fresh profiles for your demo.</p>
    </div>
  `;

  try {
    const url = buildApiUrl();
    const res = await fetch(url);
    const data = await res.json(); // { results: [...] }.[web:11]
    renderUsers(data.results);
  } catch (error) {
    console.error(error);
    usersContainer.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">⚠️</span>
        <h2>Network error</h2>
        <p>Please check your connection and try again.</p>
      </div>
    `;
  }
}

generateBtn.addEventListener("click", generateUsers);
