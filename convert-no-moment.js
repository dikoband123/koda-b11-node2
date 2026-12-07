import moment from "moment";
import { createInterface } from "node:readline";
import { stdin, stdout } from "node:process";
const rl = createInterface({
  input: stdin,
  output: stdout,
});

function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

async function showMenuM() {
  let open = true;
  while (open) {
    console.log("===== Konversi Tanggal =====");
    const question1 = await askQuestion("Masukkan tanggal: ");
    const date = new Date(question1);

    if (date !== NaN) {
      console.log(new Date(date).toLocaleString("id-ID").split(",")[0]);
      const result = moment(question1, "DD-MM-YYYY").format("DD/MM/YYYY");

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

export default showMenuM;
