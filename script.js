const welcomeButton = document.getElementById("welcome-button");
const welcomeMessage = document.getElementById("welcome-message");
const year = document.getElementById("year");

welcomeButton.addEventListener("click", () => {
    welcomeMessage.textContent = "Hello! Welcome to Larry's website.";
});

year.textContent = new Date().getFullYear();

const themeButtons = document.querySelectorAll(".theme-button");

function applyTheme(theme) {
    document.body.classList.remove("theme-green", "theme-purple");

    if (theme !== "blue") {
        document.body.classList.add(`theme-${theme}`);
    }

    localStorage.setItem("website-theme", theme);
}

themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
        applyTheme(button.dataset.theme);
    });
});

applyTheme(localStorage.getItem("website-theme") || "blue");

const loginLink = document.getElementById("login-link");
const loginDialog = document.getElementById("login");
const closeLogin = document.getElementById("close-login");
const loginForm = document.getElementById("login-form");
const loginEmail = document.getElementById("login-email");
const rememberEmail = document.getElementById("remember-email");
const activityStorageKey = "account-activity";
const activityList = document.getElementById("activity-list");
const activityEmptyMessage = document.getElementById("activity-empty");

loginEmail.value = localStorage.getItem("remembered-email") || "";

function renderActivity() {
    const entries = JSON.parse(localStorage.getItem(activityStorageKey) || "[]");
    activityList.replaceChildren();
    activityEmptyMessage.hidden = entries.length > 0;

    entries.forEach((entry) => {
        const listItem = document.createElement("li");
        listItem.textContent = entry;
        activityList.append(listItem);
    });
}

renderActivity();

loginLink.addEventListener("click", (event) => {
    event.preventDefault();
    loginDialog.showModal();
});

closeLogin.addEventListener("click", () => {
    loginDialog.close();
});

loginDialog.addEventListener("click", (event) => {
    if (event.target === loginDialog) {
        loginDialog.close();
    }
});

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = loginEmail.value.trim();
    if (rememberEmail.checked) {
        localStorage.setItem("remembered-email", email);
    } else {
        localStorage.removeItem("remembered-email");
    }
    const activity = JSON.parse(localStorage.getItem(activityStorageKey) || "[]");
    activity.unshift(`Signed in as ${email} - ${new Date().toLocaleString()}`);
    localStorage.setItem(activityStorageKey, JSON.stringify(activity));
    renderActivity();

    const account = JSON.parse(localStorage.getItem("registered-account") || "{}");
    loginDialog.close();
    document.getElementById("profile-name").value = account.name || "Guest";
    document.getElementById("profile-email").textContent = email;
    document.getElementById("profile-deposit").textContent = `$${Number(account.deposited || 0).toFixed(2)}`;
    document.getElementById("profile-withdrawal").textContent = `$${Number(account.withdrawal || 0).toFixed(2)}`;
    document.body.classList.add("dashboard-active");
    document.getElementById("dashboard").hidden = false;
});

const registerLink = document.getElementById("register-link");
const registerDialog = document.getElementById("register");
const closeRegister = document.getElementById("close-register");
const registerForm = document.getElementById("register-form");

if (registerLink) {
    registerLink.addEventListener("click", (event) => {
        event.preventDefault();
        registerDialog.showModal();
    });
}

closeRegister.addEventListener("click", () => {
    registerDialog.close();
});

registerDialog.addEventListener("click", (event) => {
    if (event.target === registerDialog) {
        registerDialog.close();
    }
});

registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const account = {
        name: document.getElementById("register-name").value,
        age: document.getElementById("register-age").value,
        gender: document.getElementById("register-gender").value,
        nationality: document.getElementById("register-nationality").value,
        deposited: 0,
        withdrawal: 0
    };
    localStorage.setItem("registered-account", JSON.stringify(account));
    registerDialog.close();
    registerForm.reset();
    alert("Registration submitted.");
});

const dashboardItems = document.querySelectorAll("[data-dashboard-panel]");
const dashboardPanels = document.querySelectorAll(".dashboard-panel");

dashboardItems.forEach((item) => {
    item.addEventListener("click", () => {
        dashboardPanels.forEach((panel) => {
            panel.hidden = true;
        });

        document.getElementById(`${item.dataset.dashboardPanel}-panel`).hidden = false;
    });
});

const withdrawalForm = document.getElementById("withdrawal-form");
const withdrawalAmount = document.getElementById("withdrawal-amount");
const withdrawalStatus = document.getElementById("withdrawal-status");

withdrawalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const amount = Number(withdrawalAmount.value);
    const activity = JSON.parse(localStorage.getItem(activityStorageKey) || "[]");
    activity.unshift(`Demo withdrawal request: $${amount.toFixed(2)} (not processed) - ${new Date().toLocaleString()}`);
    localStorage.setItem(activityStorageKey, JSON.stringify(activity));
    renderActivity();
    withdrawalStatus.textContent = "Demo request recorded locally. No money was transferred.";
    withdrawalForm.reset();
});

document.getElementById("clear-activity-button").addEventListener("click", () => {
    localStorage.removeItem(activityStorageKey);
    renderActivity();
});

document.getElementById("logout-button").addEventListener("click", () => {
    document.getElementById("dashboard").hidden = true;
    document.body.classList.remove("dashboard-active");
    loginForm.reset();
});

const profileForm = document.getElementById("profile-form");

profileForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("profile-name").value.trim();

    if (!name) {
        return;
    }

    const account = JSON.parse(localStorage.getItem("registered-account") || "{}");
    account.name = name;
    localStorage.setItem("registered-account", JSON.stringify(account));
    alert("Username saved.");
});
