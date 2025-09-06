document.addEventListener("DOMContentLoaded", () => {
  const textInput = document.getElementById("textInput");
  const wordCountDisplay = document.getElementById("wordCount");
  const charCountDisplay = document.getElementById("charCount");
  const maxChars = 200;

  function updateCounts() {
    const text = textInput.value.trim();

    const words = text
      ? text.split(/\s+/).filter((word) => word.length > 0).length
      : 0;
    wordCountDisplay.textContent = `Số từ: ${words}`;

    const remainingChars = maxChars - text.length;
    charCountDisplay.textContent = `Số ký tự còn lại: ${remainingChars}`;

    charCountDisplay.classList.toggle("warning", remainingChars <= 20);
  }

  textInput.addEventListener("input", updateCounts);

  updateCounts();
});
