document.addEventListener('DOMContentLoaded', () => {

    const STORAGE_KEY = 'MAHASISWA_DATA';

    const isStorageExist = () => typeof(Storage) !== 'undefined';

    const getData = () => {
        if (isStorageExist()) {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        }
        return [];
    };

    const saveData = (data) => {
        if (isStorageExist()) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        }
    };
    
    if (getData().length === 0) {
        const initialData = [
            { nim: '123200108', nama: 'Firmansyah Ramadhana', jenisKelamin: 'Laki-Laki' },
            { nim: '123210101', nama: 'Varcat Azie', jenisKelamin: 'Laki-Laki' },
            { nim: '124220111', nama: 'Puan Maharani', jenisKelamin: 'Perempuan' }
        ];
        saveData(initialData);
    }


    const renderTable = (data) => {
        const tableBody = document.getElementById('studentTableBody');
        if (!tableBody) return;

        tableBody.innerHTML = '';
        data.forEach((student, index) => {
            const row = `
                <tr>
                    <td>${index + 1}</td>
                    <td>${student.nim}</td>
                    <td>${student.nama}</td>
                    <td>${student.jenisKelamin}</td>
                    <td>
                        <button class="btn btn-update">Update</button>
                        <button class="btn btn-delete" data-nim="${student.nim}">Delete</button>
                    </td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });
    };


    const formTambah = document.querySelector('.add-form');
    if (formTambah) {
        formTambah.addEventListener('submit', (event) => {
            event.preventDefault(); 
            
            const nim = document.getElementById('nim').value;
            const nama = document.getElementById('nama').value;
            const jenisKelamin = document.querySelector('input[name="jenis_kelamin"]:checked');

            if (!nim || !nama || !jenisKelamin) {
                alert('Semua field harus diisi!');
                return;
            }

            const currentData = getData();
            
            if (currentData.some(student => student.nim === nim)) {
                alert('NIM sudah terdaftar!');
                return;
            }

            const newStudent = {
                nim: nim,
                nama: nama,
                jenisKelamin: jenisKelamin.value
            };

            currentData.push(newStudent);
            saveData(currentData);

            alert('Data mahasiswa berhasil ditambahkan!');
            window.location.href = 'home.html'; 
        });
    }

    
    const studentTableBody = document.getElementById('studentTableBody');
    if (studentTableBody) {
        renderTable(getData());

        const modal = document.getElementById('deleteModal');
        const confirmDeleteBtn = document.getElementById('confirmDelete');
        const cancelDeleteBtn = document.getElementById('cancelDelete');
        let nimToDelete = null;

        studentTableBody.addEventListener('click', (event) => {
            if (event.target.classList.contains('btn-delete')) {
                nimToDelete = event.target.dataset.nim;
                modal.style.display = 'flex';
            }
        });
        
        cancelDeleteBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        confirmDeleteBtn.addEventListener('click', () => {
            let currentData = getData();
            currentData = currentData.filter(student => student.nim !== nimToDelete);
            saveData(currentData);
            renderTable(currentData); 
            modal.style.display = 'none';
            alert('Data berhasil dihapus!');
        });
        
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('keyup', (event) => {
            const query = event.target.value.toLowerCase();
            const currentData = getData();
            const filteredData = currentData.filter(student => 
                student.nama.toLowerCase().includes(query)
            );
            renderTable(filteredData);
        });
    }
});