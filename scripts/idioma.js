const userLang = navigator.language || navigator.userLanguage;
if (userLang.startsWith("es")) {
    document.getElementById("cv-es").classList.remove("hidden");
} else {
    document.getElementById("cv-en").classList.remove("hidden");
}