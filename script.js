function hitungNilai() {
    const tugas = document.getElementById("tugas").value;
    const uts = document.getElementById("uts").value;
    const uas = document.getElementById("uas").value;

    const nilaiAkhir =
        (tugas * 0.3) + (uts * 0.3) + (uas * 0.4);

    document.getElementById("hasil").innerHTML =
        "Nilai Akhir: " + nilaiAkhir.toFixed(2);

    document.getElementById("status").innerHTML =
        nilaiAkhir >= 75 ? "Status: LULUS ✅" : "Status: TIDAK LULUS ❌";
}
