function jawab(benar) {
  const hasil = document.getElementById("hasil");

  if (benar) {
    hasil.innerHTML = "✅ Jawaban benar!";
    hasil.style.color = "green";
  } else {
    hasil.innerHTML = "❌ Jawaban salah, coba lagi.";
    hasil.style.color = "red";
  }
}

function scrollMateri() {
  document.getElementById("materi").scrollIntoView({
    behavior: "smooth"
  });
}
