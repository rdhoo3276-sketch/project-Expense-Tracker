// DATA
let transaksi = [];
let filterAktif = "semua";
let idTransaksiEdit = null;

// TAMBAH TRANSAKSI
const tambahTransaksi = () => {
    const keterangan = document.getElementById("inputKeterangan").value;
    const jumlah = Number(document.getElementById("inputJumlah").value);
    const tipe = document.getElementById("inputTipe").value;
    const tanggal = document.getElementById("inputTanggal").value;
    const kategori = document.getElementById("inputKategori").value;

    if (keterangan === "") {
        alert("Keterangan tidak boleh kosong!");
        return;
    }
    if (jumlah <= 0 || isNaN(jumlah)) {
        alert("Jumlah harus lebih dari 0!");
        return;
    }

    transaksi.push({
        id: Date.now(),
        keterangan: keterangan,
        jumlah: jumlah,
        tipe: tipe,
        tanggal: tanggal,
        kategori: kategori
    });

    document.getElementById("inputKeterangan").value = "";
    document.getElementById("inputJumlah").value = "";
    simpanData();
    tampilTransaksi();
};

// SIMPAN & MUAT
const simpanData = () => {
    localStorage.setItem("transaksi", JSON.stringify(transaksi));
};

const muatData = () => {
    const data = localStorage.getItem("transaksi");
    if (data !== null) {
        transaksi = JSON.parse(data);
    }
};

// HAPUS TRANSAKSI
const hapusTransaksi = (id) => {
    transaksi = transaksi.filter((t) => t.id !== id);
    simpanData();
    tampilTransaksi();
};

// TOGGLE KATEGORI
document.getElementById("inputTipe").addEventListener("change", (e) => {
    const kategori = document.getElementById("inputKategori");
    if (e.target.value === "pemasukan") {
        kategori.style.display = "none";
    } else {
        kategori.style.display = "block";
    }
});

// FILTER 
const filterTransaksi = (tipe) => {
    filterAktif = tipe;
    tampilTransaksi();
};

// TAMPIL TRANSAKSI 
const tampilTransaksi = () => {
    const list = document.getElementById("listTransaksi");
    const info = document.getElementById("infoKosong");

    // Hitung total
    const pemasukan = transaksi
        .filter((t) => t.tipe === "pemasukan")
        .reduce((total, t) => total + t.jumlah, 0);

    const pengeluaran = transaksi
        .filter((t) => t.tipe === "pengeluaran")
        .reduce((total, t) => total + t.jumlah, 0);

    const saldo = pemasukan - pengeluaran;

    document.getElementById("totalPemasukan").innerText = `Rp ${pemasukan.toLocaleString("id-ID")}`;
    document.getElementById("totalPengeluaran").innerText = `Rp ${pengeluaran.toLocaleString("id-ID")}`;
    document.getElementById("saldo").innerText = `Rp ${saldo.toLocaleString("id-ID")}`;

    // Filter data
    let dataDitampilkan = transaksi;
    if (filterAktif !== "semua") {
        dataDitampilkan = transaksi.filter((item) => item.tipe === filterAktif);
    }

    list.innerHTML = "";

    if (dataDitampilkan.length === 0) {
        info.style.display = "block";
        if (transaksi.length > 0) {
            list.innerHTML = `
            <p style="font-size:12px; color: var(--text-secondary);">
                    Tidak ada transaksi ${filterAktif === "pemasukan" ? "pemasukan" : "pengeluaran"}.
                </p>`;
            info.style.display = "none";
        }
        return;
    }

    info.style.display = "none";

    dataDitampilkan.forEach((item) => {
        const div = document.createElement("div");
        div.className = `transaksi-item ${item.tipe}`;

        div.innerHTML = `
            <div>
                <p style="font-weight:bold;">${item.keterangan}</p>
                <p style="font-size:12px; color:var(--text-secondary);">
                    ${item.tipe} 
                    ${item.tipe === "pengeluaran" && item.kategori ? "• " + item.kategori : ""} 
                    ${item.tanggal ? "• " + item.tanggal : ""}
                </p>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
                <p style="font-weight:bold; color:${item.tipe === "pemasukan" ? "var(--text-pemasukan)" : "var(--pengeluaran)"}">
                    ${item.tipe === "pemasukan" ? "+" : "-"} Rp ${item.jumlah.toLocaleString("id-ID")}
                </p>
              <button onclick="openEdit(${item.id})"
              style="background:#3b82f6; color:white; border:none; border-radius:6px; padding:5px 10px; cursor:pointer; font-size:12px; margin-right:5px;">
              Edit
            </button>
            <button onclick="hapusTransaksi(${item.id})"
            style="background:#ef4444; color:white; border:none; border-radius: 6px; padding:5px 10px; cursor:pointer; font-size:12px;">
            Hapus
        </button
            </div>
        `;
        list.appendChild(div);
    });
};

// ==================== DARK MODE ====================
const darkToggle = document.getElementById("darkModeToggle");

if (darkToggle) {
    darkToggle.addEventListener("click", () => {          
        document.documentElement.classList.toggle("dark");
        localStorage.setItem("darkMode", document.documentElement.classList.contains("dark"));
    });
};

if (localStorage.getItem("darkMode") === "true") {
    document.documentElement.classList.add("dark");
}

muatData();
tampilTransaksi();

// EDIT TRANSAKSI
const openEdit = (id) => {
    idTransaksiEdit = id;
    const item = transaksi.find(t => t.id === id);
    
    document.getElementById("editKeterangan").value = item.keterangan;
    document.getElementById("editJumlah").value = item.jumlah;
    document.getElementById("editTipe").value = item.tipe;
    document.getElementById("editTanggal").value = item.tanggal;
    document.getElementById("editKategori").value = item.kategori;
    
    document.getElementById("modalEdit").style.display = "flex";
};

const tutupModal = () => {
    document.getElementById("modalEdit").style.display = "none";
};

const simpanEdit = () => {
    const item = transaksi.find(t => t.id === idTransaksiEdit);
    
    item.keterangan = document.getElementById("editKeterangan").value;
    item.jumlah = Number(document.getElementById("editJumlah").value);
    item.tipe = document.getElementById("editTipe").value;
    item.tanggal = document.getElementById("editTanggal").value;
    item.kategori = document.getElementById("editKategori").value;
    
    simpanData();
    tampilTransaksi();
    tutupModal();
};