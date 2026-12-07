import moment from "moment";
// import readline from "node:readline";
import { createInterface } from "node:readline";
import { stdin, stdout } from "node:process";
import { getDefaultAutoSelectFamily } from "node:net";
const rl = createInterface({
  input: stdin,
  output: stdout,
});

function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

async function showMenu() {
  let open = true;
  while (open) {
    console.log("===== Konversi Tanggal =====");
    const question1 = await askQuestion("Masukkan tanggal: ");

    if (moment(question1, "DD-MM-YYYY").isValid()) {
      const result = moment(question1, "DD-MM-YYYY").format("DD/MM/YYYY");
      console.log();
      console.log("Hasil Convert: " + result);
      console.log();

      const question2 = await askQuestion(
        "Apakah anda masih ingin melakukan konversi? (y/n) ",
      );
      if (question2 === "y") {
        console.log();
        continue;
      } else if (question2 === "n") {
        continue;
      } else {
        console.log("Inputan salah!");
      }
    } else {
      console.log("Format tanggal salah");
    }
  }
}

export default showMenu;
