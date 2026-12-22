document.getElementById("judul-website").textContent="JuraKomik.id";
document.getElementById("mulai-baca").addEventListener("click", function() {
    const koleksiKomik = 
document.getElementById("koleksi-komik-terbaru");

     koleksiKomik.scrollIntoView({
        behavior: "smooth"
     });
});
const inputCari = document.getElementById("cari-komik");

if (inputCari) {
    const daftarKomik = document.querySelectorAll(".komik-card");
    const pesanKosong =
    document.getElementById("pesan-kosong")
    inputCari.addEventListener("input", function() {
        const kataKunci = inputCari.value.toLowerCase();
        let jumlahDitemukan = 0;

        daftarKomik.forEach(function(komik) {
            const judul = komik.querySelector("h3").textContent.toLowerCase();

            if (judul.includes(kataKunci)) {
                komik.style.display = "";
                jumlahDitemukan++;
            } else {
                komik.style.display = "none";
            }
        });
        pesanKosong.style.display = jumlahDitemukan
=== 0 ? "block" : "none";
    });
}