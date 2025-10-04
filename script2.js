document.addEventListener('DOMContentLoaded', () => {
    
    // --- SELEKSI ELEMEN DOM ---
    const formCatatan = document.getElementById('form-catatan');
    const inputId = document.getElementById('input-id-catatan');
    const inputJudul = document.getElementById('input-judul');
    const inputIsi = document.getElementById('input-isi');
    const daftarCatatan = document.getElementById('daftar-catatan');

    // --- FUNGSI DASAR UNTUK INTERAKSI DENGAN LOCALSTORAGE ---

    // Fungsi untuk mengambil semua catatan dari localStorage
    const getCatatan = () => {
        const catatan = localStorage.getItem('catatan');
        return catatan ? JSON.parse(catatan) : []; // Jika ada, parse. Jika tidak, kembalikan array kosong.
    };

    // Fungsi untuk menyimpan array catatan ke localStorage
    const simpanCatatan = (catatan) => {
        localStorage.setItem('catatan', JSON.stringify(catatan));
    };

    // --- LOGIKA UTAMA APLIKASI ---

    // READ: Fungsi untuk menampilkan/merender semua catatan ke DOM
    const renderCatatan = () => {
        const catatan = getCatatan();
        daftarCatatan.innerHTML = ''; // Kosongkan dulu

        if (catatan.length === 0) {
            daftarCatatan.innerHTML = '<p>Belum ada catatan.</p>';
            return;
        }

        catatan.map(note => {
            const itemCatatan = document.createElement('div');
            itemCatatan.classList.add('catatan-item');
            itemCatatan.innerHTML = `
                <h3>${note.judul}</h3>
                <p>${note.isi}</p>
                <div class="tombol-aksi">
                    <button class="tombol-edit" data-id="${note.id}">Edit</button>
                    <button class="tombol-hapus" data-id="${note.id}">Hapus</button>
                </div>
            `;
            daftarCatatan.appendChild(itemCatatan);
        });
    };

    // CREATE & UPDATE: Event listener untuk form submit
    formCatatan.addEventListener('submit', (e) => {
        e.preventDefault(); // Mencegah form reload halaman

        const id = inputId.value;
        const judul = inputJudul.value;
        const isi = inputIsi.value;
        let catatan = getCatatan();

        if (id) {
            // UPDATE: Jika ada ID, berarti kita sedang mengedit
            // Gunakan .map untuk membuat array baru dengan catatan yang sudah diubah
            catatan = catatan.map(note => note.id == id ? { id: note.id, judul, isi } : note);
        } else {
            // CREATE: Jika tidak ada ID, berarti membuat catatan baru
            const catatanBaru = {
                id: Date.now(), // Gunakan timestamp sebagai ID unik sederhana
                judul,
                isi
            };
            catatan = [...catatan, catatanBaru]; // Gunakan spread operator untuk menambahkan
        }

        simpanCatatan(catatan); // Simpan array yang sudah diperbarui
        formCatatan.reset(); // Kosongkan form
        inputId.value = ''; // Pastikan ID tersembunyi juga kosong
        renderCatatan(); // Tampilkan ulang semua catatan
    });

    // DELETE & EDIT (Menggunakan Event Delegation)
    daftarCatatan.addEventListener('click', (e) => {
        const target = e.target;
        const id = target.dataset.id;
        let catatan = getCatatan();

        if (target.classList.contains('tombol-hapus')) {
            // DELETE: Buat array baru yang isinya semua catatan KECUALI yang ID-nya cocok
            const catatanBaru = catatan.filter(note => note.id != id);
            simpanCatatan(catatanBaru);
            renderCatatan();
        }

        if (target.classList.contains('tombol-edit')) {
            // EDIT: Cari catatan yang akan diedit
            const catatanUntukEdit = catatan.find(note => note.id == id);
            if (catatanUntukEdit) {
                // Isi form dengan data dari catatan yang akan diedit
                inputId.value = catatanUntukEdit.id;
                inputJudul.value = catatanUntukEdit.judul;
                inputIsi.value = catatanUntukEdit.isi;
            }
        }
    });

    // --- PANGGILAN FUNGSI AWAL ---
    renderCatatan(); // Tampilkan semua catatan saat halaman pertama kali dimuat
});