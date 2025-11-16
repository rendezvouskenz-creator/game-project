// counter skor
let skor = {
  menang: 0,
  kalah: 0,
  draw: 0,
};

// Flag untuk prevent spam click
let isPlaying = false;

// Pilihan komputer
function computerChoice() {
  const random = Math.random();
  return random < 0.34 ? "gajah" : random < 0.67 ? "orang" : "semut";
}

// Nilai yang dihasilkan dari totalResult
function totalResult(player, comp) {
  if (player === comp) return "DRAW!";

  // definisi Menang
  const whoWin = {
    gajah: "orang", // gajah menang orang
    orang: "semut", // orang menang semut
    semut: "gajah", // semut menang gajah
  };

  return whoWin[player] === comp ? "WIN!" : "LOSE!";
}

function berPutar() {
  const imgKomputer = document.querySelector(".img-komputer");
  const gambar = ["gajah", "semut", "orang"];
  let index = 0;
  const startTime = new Date().getTime();

  const intervalId = setInterval(() => {
    if (new Date().getTime() - startTime > 1000) {
      clearInterval(intervalId);
      return;
    }
    imgKomputer.setAttribute("src", "img/" + gambar[index++] + ".png");
    if (index == gambar.length) index = 0;
  }, 100);
}

// update Skor
function updateSkor(hasil) {
  console.log("updateSkor dipanggil! Hasil:", hasil);

  if (hasil === "WIN!") skor.menang++;
  else if (hasil === "LOSE!") skor.kalah++;
  else if (hasil === "DRAW!") skor.draw++;

  console.log("skor sekarang:", skor);
  displaySkor();
}

// display skor ke skrin
function displaySkor() {
  console.log("displaySkor dipanggil!");
  document.querySelector(".skor-menang").textContent = skor.menang;
  document.querySelector(".skor-kalah").textContent = skor.kalah;
  document.querySelector(".skor-draw").textContent = skor.draw;
}

// reset skor
function resetSkor() {
  skor.menang = 0;
  skor.kalah = 0;
  skor.draw = 0;
  displaySkor();

  // reset info result juga
  const info = document.querySelector(".info");
  info.innterHTML = "";
  info.classList.remove("win", "lose", "draw");

  // reset gambar komputer ke default
  const imgKomputer = document.querySelector(".img-komputer");
  imgKomputer.setAttribute("src", "img/gajah.png");
}

// selection all
const pilSemua = document.querySelectorAll("li img");
pilSemua.forEach((img) => {
  img.addEventListener("click", (event) => {
    // prevent spam click
    if (isPlaying) return;
    isPlaying = true;

    const pilihanKomputer = computerChoice();
    const pilihanPlayer = event.target.className;
    const hasil = totalResult(pilihanPlayer, pilihanKomputer);

    console.log("Player:", pilihanPlayer);
    console.log("Komputer:", pilihanKomputer);
    console.log("Hasil:", hasil);

    // disable semua button sementara
    pilSemua.forEach((img) => img.classList.add("disabled"));

    berPutar();

    setTimeout(() => {
      const imgKomputer = document.querySelector(".img-komputer");
      imgKomputer.setAttribute("src", "img/" + pilihanKomputer + ".png");

      // untuk show result dengan animation
      const info = document.querySelector(".info");
      info.innerHTML = hasil;

      // remove existing classes
      info.classList.remove("win", "lose", "draw");

      // add class based on result untuk animation
      if (hasil === "WIN!") {
        info.classList.add("win");
      } else if (hasil === "LOSE!") {
        info.classList.add("lose");
      } else if (hasil === "DRAW!") {
        info.classList.add("draw");
      }

      // update skor
      updateSkor(hasil);

      setTimeout(() => {
        pilSemua.forEach((img) => img.classList.remove("disabled"));
        isPlaying = false;
      }, 500);
    }, 1000);
  });
});

// Event listener untuk butang reset
const btnReset = document.querySelector(".btn-reset");
if (btnReset) {
  btnReset.addEventListener("click", resetSkor);
}
