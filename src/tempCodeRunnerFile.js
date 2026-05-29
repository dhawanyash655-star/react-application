let state = "hello     My       real     World";
let newText= state.split(/[ ]+/);
let finalText = newText.join(" ");
console.log(finalText)