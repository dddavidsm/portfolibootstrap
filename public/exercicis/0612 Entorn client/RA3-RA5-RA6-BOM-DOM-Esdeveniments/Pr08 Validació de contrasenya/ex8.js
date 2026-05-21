"use strict";
const rules = [
    { key: "length", test: (pwd) => pwd.length > 8 },
    { key: "number", test: (pwd) => /\d/.test(pwd) },
    { key: "special", test: (pwd) => /[^\w\s]/.test(pwd) },
    { key: "case", test: (pwd) => /[a-z]/.test(pwd) && /[A-Z]/.test(pwd) }
];
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.trim());
}
function updateRules(pwd) {
    rules.forEach(({ key, test }) => {
        const item = document.querySelector(`[data-rule="${key}"]`);
        if (!item)
            return;
        const icon = item.querySelector(".icon");
        const ok = test(pwd);
        item.classList.toggle("valid", ok);
        item.classList.toggle("invalid", !ok);
        if (icon)
            icon.textContent = ok ? "✓" : "✕";
    });
}
function allRulesPass(pwd) {
    return rules.every((r) => r.test(pwd));
}
function syncButton(email, pwd) {
    const btn = document.getElementById("submit");
    if (!btn)
        return;
    const emailOk = validateEmail(email);
    const pwdOk = allRulesPass(pwd);
    btn.disabled = !(emailOk && pwdOk);
}
document.addEventListener("DOMContentLoaded", () => {
    const emailInput = document.getElementById("email");
    const pwdInput = document.getElementById("password");
    const form = document.getElementById("signup-form");
    const emailHint = document.getElementById("email-hint");
    if (!emailInput || !pwdInput || !form)
        return;
    const refresh = () => {
        updateRules(pwdInput.value);
        const emailOk = validateEmail(emailInput.value);
        if (emailHint) {
            emailHint.textContent = emailOk || !emailInput.value
                ? ""
                : "Introduce un correo válido.";
        }
        syncButton(emailInput.value, pwdInput.value);
    };
    emailInput.addEventListener("input", refresh);
    pwdInput.addEventListener("input", refresh);
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        refresh();
        if (validateEmail(emailInput.value) && allRulesPass(pwdInput.value)) {
            alert("Cuenta creada correctamente.");
        }
    });
    refresh();
});
