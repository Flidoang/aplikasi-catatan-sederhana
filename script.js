document.addEventListener('DOMContentLoaded', function() {

    // --- SELEKSI ELEMEN DOM ---
    const formCatatan = document.getElementById('form-catatan');
    const inputId = document.getElementById('input-id-catatan');
    const inputJudul = document.getElementById('input-judul');
    const inputIsi = document.getElementById('input-isi');
    const daftarCatatan = document.getElementById('daftar-catatan'); 

    // --- FUNGSI DASAR UNTUK INTERAKSI DENGAN LOCALSTORAGE ---

    // Fungsi untuk mengambil semua catatan dari localStorage
    const getCatatan = function () {
        const catatan = localStorage.getItem('catatan');
        if (catatan != []) {
            return JSON.parse(catatan);    
        }
    };  

    // Fungsi untuk menyimpan array catatan ke localStorage
    const simpanCatatan = function (catatan) {
        localStorage.setItem('catatan', JSON.stringify(catatan));  
    };

    // --- LOGIKA UTAMA APLIKASI ---

    // READ: Fungsi untuk menampilkan/merender semua catatan ke DOM
    const showCatatan = function () {
        const catatan = getCatatan();
        daftarCatatan.innerHTML = '';

        if (catatan.length === 0) {
            daftarCatatan.innerHTML = '<p>Belum ada catatan.</p>';
            return;
        }

        catatan.map(c => {
            const itemCatatan = document.createElement('div');
            itemCatatan.classList.add('catatan-item');
            itemCatatan.innerHTML = `
            <h3>${c.judul}</h3>
            <p>${c.isi}</p>
                <div class="tombol-aksi">
                    <button class="tombol-edit" data-id="${c.id}">Edit</button>
                    <button class="tombol-hapus" data-id="${c.id}">Hapus</button>
                </div>
            `;
            daftarCatatan.appendChild(itemCatatan);
        });
    }

    formCatatan.addEventListener('submit',  function (e) {
        e.preventDefault();

        const id = inputId.value;
        const judul = inputJudul.value;
        const isi = inputIsi.value;
        let catatan = getCatatan();

        if (id) {
            // UPDATE: Jika ada ID, berarti kita sedang mengedit
            // Gunakan .map untuk membuat array baru dengan catatan yang sudah diubah
            catatan = catatan.map(c => c.id == id ? { id: c.id, judul, isi } : c);
        } else{
            // CREATE: Jika tidak ada ID, berarti membuat catatan baru
            const catatanBaru = {
                id: Date.now(),
                judul,
                isi
            }; catatan = [...catatan, catatanBaru];
        }
        simpanCatatan(catatan);
        formCatatan.reset();
        inputId.value = '';
        showCatatan();
    });

    daftarCatatan.addEventListener('click', function (e) {
        const target = e.target;
        const id = target.dataset.id;
        let catatan = getCatatan();
    
        if (target.classList.contains('tombol-hapus')) {
            const catatanBaru = catatan.filter(c => c.id != id);
            simpanCatatan(catatanBaru);
            showCatatan();
        }

        if (target.classList.contains('tombol-edit')) {
            const catatanEdit = catatan.find(c => c.id == id);
            if (catatanEdit) {
                inputId.value = catatanEdit.id;
                inputJudul.value = catatanEdit.judul;
                inputIsi.value = catatanEdit.isi;
            }
        }
    });

    showCatatan();
});