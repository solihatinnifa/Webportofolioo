
// ============================
// DARK MODE
// ============================

const darkModeButton = document.getElementById("darkMode");

darkModeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const icon = darkModeButton.querySelector("i");

    if (document.body.classList.contains("dark-mode")) {
        icon.classList.remove("bi-moon-stars-fill");
        icon.classList.add("bi-sun-fill");
    } else {
        icon.classList.remove("bi-sun-fill");
        icon.classList.add("bi-moon-stars-fill");
    }

});


// ============================
// TAHUN OTOMATIS FOOTER
// ============================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ============================
// NAVIGASI MOBILE
// ============================

const navLinks = document.querySelectorAll(".nav-link");

const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbarMenu.classList.contains("show")) {

            const collapse = bootstrap.Collapse.getOrCreateInstance(
                navbarMenu
            );

            collapse.hide();
        }

    });

});


// ============================
// FORM KONTAK
// ============================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const nama = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const pesan = document.getElementById("message").value.trim();

    const formStatus = document.getElementById("formStatus");

    if (nama === "" || email === "" || pesan === "") {

        formStatus.textContent = "Semua kolom wajib diisi.";

        formStatus.style.color = "red";

        return;
    }

    const alamatEmail = "email@gmail.com";

    const subjek = encodeURIComponent(
        "Pesan dari Website Portfolio - " + nama
    );

    const isiPesan = encodeURIComponent(
        "Nama: " + nama +
        "\nEmail: " + email +
        "\nPesan: " + pesan
    );

    formStatus.textContent = "Membuka aplikasi email Anda...";

    formStatus.style.color = "green";

    window.location.href =
        "mailto:" + alamatEmail +
        "?subject=" + subjek +
        "&body=" + isiPesan;

});
