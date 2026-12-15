const form = document.querySelector(".converter__form");
const sourceInput = document.querySelector(".converter__input--source");
const resultInput = document.querySelector(".converter__input--result");
const sourceError = document.querySelector("#source-error");
const generatorForm = document.querySelector(".converter__generator-form");
const bitCountInput = document.querySelector(".converter__input--bit-count");
const bitCountError = document.querySelector("#bit-count-error");
const generatorResult = document.querySelector(".converter__generator-result");
const generatorSummary = document.querySelector(
  ".converter__generator-summary",
);
const graySequence = document.querySelector(".converter__sequence");
const MAX_GRAY_BITS = 10;

if (
  !(form instanceof HTMLFormElement) ||
  !(sourceInput instanceof HTMLInputElement) ||
  !(resultInput instanceof HTMLInputElement) ||
  !(sourceError instanceof HTMLParagraphElement) ||
  !(generatorForm instanceof HTMLFormElement) ||
  !(bitCountInput instanceof HTMLInputElement) ||
  !(bitCountError instanceof HTMLParagraphElement) ||
  !(generatorResult instanceof HTMLDivElement) ||
  !(generatorSummary instanceof HTMLParagraphElement) ||
  !(graySequence instanceof HTMLOListElement)
) {
  throw new Error(
    "Не вдалося знайти елементи форми перетворення або генератора.",
  );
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

function clearGeneratorError() {
  bitCountError.hidden = true;
  bitCountError.textContent = "";
  bitCountInput.setAttribute("aria-invalid", "false");
}

function showGeneratorError(message) {
  bitCountError.textContent = message;
  bitCountError.hidden = false;
  bitCountInput.setAttribute("aria-invalid", "true");
  bitCountInput.focus();
}

function generateGraySequence(bitCount) {
  const sequence = document.createDocumentFragment();
  const codeCount = 2 ** bitCount;

  for (let index = 0; index < codeCount; index += 1) {
    const grayValue = index ^ (index >> 1);
    const item = document.createElement("li");
    const code = document.createElement("code");

    code.textContent = grayValue.toString(2).padStart(bitCount, "0");
    item.append(code);
    sequence.append(item);
  }

  return sequence;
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

generatorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  graySequence.replaceChildren();
  generatorSummary.textContent = "";
  generatorResult.hidden = true;
  clearGeneratorError();

  const rawBitCount = bitCountInput.value.trim();

  if (rawBitCount.length === 0) {
    showGeneratorError("Вкажи кількість бітів для генерації.");
    return;
  }

  const bitCount = Number(rawBitCount);

  if (!Number.isInteger(bitCount)) {
    showGeneratorError("Кількість бітів має бути цілим числом.");
    return;
  }

  if (bitCount < 1 || bitCount > MAX_GRAY_BITS) {
    showGeneratorError(
      `Вкажи ціле число від 1 до ${MAX_GRAY_BITS}, щоб список залишався зручним.`,
    );
    return;
  }

  graySequence.append(generateGraySequence(bitCount));
  generatorSummary.textContent = `Для ${bitCount} біт згенеровано ${
    2 ** bitCount
  } кодів.`;
  generatorResult.hidden = false;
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

bitCountInput.addEventListener("input", () => {
  clearGeneratorError();
  generatorResult.hidden = true;
});
