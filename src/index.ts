import fs from "node:fs";

fs.readFile("./src/notes.json", "utf8", (err, content) => {
  if (err) {
    console.log(err);
    return;
  }
  console.log(content);
});
