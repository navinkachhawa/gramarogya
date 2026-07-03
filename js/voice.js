(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("voiceBtn");
    const input = document.getElementById("searchInput");
    button?.addEventListener("click", () => {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) {
        input.value = "Fever doctor near Indore";
        input.dispatchEvent(new Event("input"));
        return;
      }
      const recognition = new SpeechRecognition();
      recognition.lang = document.documentElement.lang === "hi" ? "hi-IN" : "en-IN";
      recognition.onresult = (event) => {
        input.value = event.results[0][0].transcript;
        input.dispatchEvent(new Event("input"));
      };
      recognition.start();
    });
  });
})();
