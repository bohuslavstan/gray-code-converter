const form = document.querySelector(".converter__form");
const sourceInput = document.querySelector(".converter__input--source");
const resultInput = document.querySelector(".converter__input--result");
const sourceError = document.querySelector("#source-error");

if (
  !(form instanceof HTMLFormElement) ||
  !(sourceInput instanceof HTMLInputElement) ||
  !(resultInput instanceof HTMLInputElement) ||
  !(sourceError instanceof HTMLParagraphElement)
) {
  throw new Error("Не вдалося знайти елементи форми перетворення.");
}

function convertBinaryToGray(binary) {
  let gray = binary[0];

  for (let index = 1; index < binary.length; index += 1) {
    gray += binary[index] === binary[index - 1] ? "0" : "1";
  }

  return gray;
}

function convertGrayToBinary(gray) {
  let binary = gray[0];

  for (let index = 1; index < gray.length; index += 1) {
    binary += binary[index - 1] === gray[index] ? "0" : "1";
  }

  return binary;
}

function clearError() {
  sourceError.hidden = true;
  sourceError.textContent = "";
  sourceInput.setAttribute("aria-invalid", "false");
}

function showError(message) {
  sourceError.textContent = message;
  sourceError.hidden = false;
  sourceInput.setAttribute("aria-invalid", "true");
  sourceInput.focus();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  resultInput.value = "";

  const code = sourceInput.value.trim();

  if (code.length === 0) {
    showError("Введи код перед перетворенням.");
    return;
  }

  if (!/^[01]+$/.test(code)) {
    showError("Допустимі лише цифри 0 та 1.");
    return;
  }

  clearError();

  const direction = form.querySelector(
    ".converter__direction-radio:checked",
  ).value;

  resultInput.value =
    direction === "binary-to-gray"
      ? convertBinaryToGray(code)
      : convertGrayToBinary(code);
});

sourceInput.addEventListener("input", () => {
  clearError();
  resultInput.value = "";
});

form.querySelectorAll(".converter__direction-radio").forEach((radio) => {
  radio.addEventListener("change", () => {
    clearError();
    resultInput.value = "";
  });
});
