document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#login-form");
  const usernameInput = document.querySelector("#username");
  const passwordInput = document.querySelector("#password");
  const message = document.querySelector("#login-message");
  const togglePassword = document.querySelector("#toggle-password");

  // Jika sesi login masih aktif, langsung buka halaman utama.
  if (sessionStorage.getItem("labcare_logged_in") === "true") {
    window.location.replace("index.html");
    return;
  }

  togglePassword.addEventListener("click", () => {
    const showing = passwordInput.type === "text";
    passwordInput.type = showing ? "password" : "text";
    togglePassword.textContent = showing ? "Lihat" : "Sembunyikan";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value;

    // Username dan password khusus untuk simulasi tugas.
    if (username === "admin" && password === "labcare123") {
      sessionStorage.setItem("labcare_logged_in", "true");
      message.style.color = "#29966c";
      message.textContent = "Login berhasil. Mengarahkan ke halaman utama...";
      window.location.href = "index.html";
    } else {
      message.style.color = "#d84d5d";
      message.textContent = "Username atau password salah. Silakan coba lagi.";
      passwordInput.value = "";
      passwordInput.focus();
    }

    if (username === "siswa" && password === "swlabcare123") {
      sessionStorage.setItem("labcare_logged_in", "true");
      message.style.color = "#29966c";
      message.textContent = "Login berhasil. Mengarahkan ke halaman utama...";
      window.location.href = "index.html";
    } else {
      message.style.color = "#d84d5d";
      message.textContent = "Username atau password salah. Silakan coba lagi.";
      passwordInput.value = "";
      passwordInput.focus();
    }
  });
});
