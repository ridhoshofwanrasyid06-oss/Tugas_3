document.getElementById("btnKirim").addEventListener("click", tampilkanLog);

function tampilkanLog() {
  const namaDepan = document.getElementById("namaDepan").value.trim();
  const namaBelakang = document.getElementById("namaBelakang").value.trim();

  if (!namaDepan || !namaBelakang) {
    alert("Nama depan dan nama belakang harus diisi!");
    return;
  }

  console.log(`Nama Lengkap : ${namaDepan} ${namaBelakang}.`);
}
