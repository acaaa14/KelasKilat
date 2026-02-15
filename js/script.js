let peserta = [
    { id: "AFB-DM05-001", nama: "Andi Susanto", instansi: "CV Maju Jaya", status: "Lunas" },
    { id: "AFB-DM05-002", nama: "Bunga Citra", instansi: "Pribadi", status: "Belum Bayar" },
    { id: "AFB-DM05-003", nama: "Candra Kurniawan", instansi: "PT Sejahtera", status: "Lunas" },
    { id: "AFB-DM05-004", nama: "Dewi Lestari", instansi: "Umum", status: "Lunas" },
    { id: "AFB-DM05-005", nama: "Eko Prasetyo", instansi: "UMKM Bakso Enak", status: "Lunas" }
];

const tableBody = document.getElementById("pesertaTable");
const filterSelect = document.getElementById("filter");
const totalLunas = document.getElementById("totalLunas");

function updateCounter() {
    const count = peserta.filter(p => p.status === "Lunas").length;
    totalLunas.textContent = count;
}

function renderTable(data) {
    tableBody.innerHTML = "";

    data.forEach((p, index) => {
        const row = document.createElement("tr");

        if (p.status === "Belum Bayar") {
            row.classList.add("belum-bayar");
        }

        const badge = p.status === "Lunas"
            ? `<span class="badge bg-success">Lunas</span>`
            : `<span class="badge bg-danger">Belum Bayar</span>`;

        const tombolBayar = p.status === "Belum Bayar"
            ? `<button class="btn btn-sm btn-primary" onclick="bayar(${index})">Bayar</button>`
            : `-`;

        row.innerHTML = `
            <td>${p.id}</td>
            <td>${p.nama}</td>
            <td>${p.instansi}</td>
            <td>${badge}</td>
            <td>${tombolBayar}</td>
        `;

        tableBody.appendChild(row);
    });

    updateCounter();
}

function bayar(index) {
    alert("Simulasi pembayaran berhasil!");
    peserta[index].status = "Lunas";
    renderTable(peserta);
}

filterSelect.addEventListener("change", function () {
    const value = this.value;

    if (value === "all") {
        renderTable(peserta);
    } else {
        const filtered = peserta.filter(p => p.status === value);
        renderTable(filtered);
    }
});

renderTable(peserta);
