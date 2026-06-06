function findMissingLetter() {
  let str = document.getElementById("letterInput").value.trim();
  if (!str) {
    document.getElementById("result").textContent =
      "Please enter a string of letters.";
    return;
  }
  for (let i = 0; i < str.length - 1; i++) {
    let currentCharCode = str.charCodeAt(i);
    let nextCharCode = str.charCodeAt(i + 1);
    if (nextCharCode - currentCharCode != 1) {
      let message = String.fromCharCode(currentCharCode + 1);
      document.getElementById("result").textContent =
        "missing letter is " + message;
      return;
    }
  }
  document.getElementById("result").textContent = "No missing letter found";
}
