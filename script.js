// Data siswa (100 siswa)
const studentsData = [];
const classNames = ["X RPL 1", "X RPL 2", "X RPL 3", "X TKJ 1", "X TKJ 2", "X MM 1", 
                   "XI RPL 1", "XI RPL 2", "XI RPL 3", "XI TKJ 1", "XI TKJ 2", "XI MM 1",
                   "XII RPL 1", "XII RPL 2", "XII TKJ 1", "XII TKJ 2", "XII MM 1"];

// Generate 100 students
const firstNames = ["Ahmad", "Siti", "Budi", "Diana", "Eko", "Fitri", "Galih", "Hani", "Indra", "Julia",
                   "Kevin", "Lina", "Mario", "Nita", "Omar", "Putri", "Qori", "Rendi", "Sarah", "Taufik",
                   "Agus", "Bayu", "Citra", "Dedi", "Fajar", "Gina", "Heru", "Ika", "Joko", "Karina"];

const lastNames = ["Pratama", "Sari", "Putra", "Dewi", "Santoso", "Wati", "Ramadhan", "Lestari", "Wijaya", "Anggraini",
                  "Hakim", "Rahman", "Kusuma", "Safitri", "Gunawan", "Maharani", "Hidayat", "Rahayu", "Setiawan", "Handayani"];

for (let i = 1; i <= 100; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const className = classNames[Math.floor(Math.random() * classNames.length)];
    
    studentsData.push({
        no: i,
        nama: `${firstName} ${lastName}`,
        kelas: className
    });
}

// Data kelas
const classesData = [
    { no: 1, namaKelas: "X RPL 1", jumlahSiswa: 6, waliKelas: "Budi Hartono, S.Kom" },
    { no: 2, namaKelas: "X RPL 2", jumlahSiswa: 5, waliKelas: "Sari Indah, S.T" },
    { no: 3, namaKelas: "X RPL 3", jumlahSiswa: 7, waliKelas: "Ahmad Fauzi, S.Kom" },
    { no: 4, namaKelas: "X TKJ 1", jumlahSiswa: 6, waliKelas: "Linda Sari, S.T" },
    { no: 5, namaKelas: "X TKJ 2", jumlahSiswa: 8, waliKelas: "Rini Handayani, S.Kom" },
    { no: 6, namaKelas: "X MM 1", jumlahSiswa: 5, waliKelas: "Dedi Kurniawan, S.Pd" },
    { no: 7, namaKelas: "XI RPL 1", jumlahSiswa: 7, waliKelas: "Maya Sari, S.Kom" },
    { no: 8, namaKelas: "XI RPL 2", jumlahSiswa: 6, waliKelas: "Eko Prasetyo, S.T" },
    { no: 9, namaKelas: "XI RPL 3", jumlahSiswa: 5, waliKelas: "Fitri Rahayu, S.Kom" },
    { no: 10, namaKelas: "XI TKJ 1", jumlahSiswa: 8, waliKelas: "Rizki Pratama, S.T" },
    { no: 11, namaKelas: "XI TKJ 2", jumlahSiswa: 6, waliKelas: "Diana Putri, S.Kom" },
    { no: 12, namaKelas: "XI MM 1", jumlahSiswa: 4, waliKelas: "Heri Santoso, S.Pd" },
    { no: 13, namaKelas: "XII RPL 1", jumlahSiswa: 7, waliKelas: "Indira Sari, S.Kom" },
    { no: 14, namaKelas: "XII RPL 2", jumlahSiswa: 8, waliKelas: "Galih Wibowo, S.T" },
    { no: 15, namaKelas: "XII TKJ 1", jumlahSiswa: 6, waliKelas: "Nita Anggraini, S.Kom" },
    { no: 16, namaKelas: "XII TKJ 2", jumlahSiswa: 5, waliKelas: "Omar Bakhtiar, S.T" },
    { no: 17, namaKelas: "XII MM 1", jumlahSiswa: 5, waliKelas: "Putri Maharani, S.Sn" }
];

// Pagination variables
let currentPage = 1;
const itemsPerPage = 10;
let filteredData = [...studentsData];

// Pagination variables for classes
let currentPageKelas = 1;
const itemsPerPageKelas = 10;
let filteredDataKelas = [...classesData];

// Function to render students table with pagination
function renderStudentsTable() {
    const tbody = document.getElementById('studentsTableBody');
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentData = filteredData.slice(startIndex, endIndex);
    
    tbody.innerHTML = currentData.map(student => `
        <tr>
            <td>${student.no}</td>
            <td>${student.nama}</td>
            <td>${student.kelas}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editStudent(${student.no})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-delete" onclick="deleteStudent(${student.no})">
                        <i class="fas fa-trash"></i> Hapus
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
    
    renderPagination();
    renderTableInfo();
}

// Function to render pagination
function renderPagination() {
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const pagination = document.getElementById('pagination');
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `<button onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
        <i class="fas fa-chevron-left"></i>
    </button>`;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
            paginationHTML += `<button onclick="changePage(${i})" ${i === currentPage ? 'class="active"' : ''}>${i}</button>`;
        } else if (i === currentPage - 3 || i === currentPage + 3) {
            paginationHTML += '<span style="color: white; padding: 0.6rem;">...</span>';
        }
    }
    
    // Next button
    paginationHTML += `<button onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>
        <i class="fas fa-chevron-right"></i>
    </button>`;
    
    pagination.innerHTML = paginationHTML;
}

// Function to render table info
function renderTableInfo() {
    const startIndex = (currentPage - 1) * itemsPerPage + 1;
    const endIndex = Math.min(currentPage * itemsPerPage, filteredData.length);
    const tableInfo = document.getElementById('tableInfo');
    
    tableInfo.innerHTML = `Menampilkan ${startIndex}-${endIndex} dari ${filteredData.length} siswa`;
}

// Function to change page
function changePage(page) {
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        renderStudentsTable();
    }
}

// Function to search students
function searchStudents() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    filteredData = studentsData.filter(student => 
        student.nama.toLowerCase().includes(searchTerm) ||
        student.kelas.toLowerCase().includes(searchTerm)
    );
    currentPage = 1;
    renderStudentsTable();
}

// CRUD Functions for Students
function addStudent() {
    alert('Fitur Tambah Siswa akan segera tersedia!');
}

function editStudent(id) {
    const student = studentsData.find(s => s.no === id);
    if (student) {
        alert(`Edit siswa: ${student.nama} (${student.kelas})`);
    }
}

function deleteStudent(id) {
    const student = studentsData.find(s => s.no === id);
    if (student && confirm(`Apakah Anda yakin ingin menghapus siswa ${student.nama}?`)) {
        const index = studentsData.findIndex(s => s.no === id);
        studentsData.splice(index, 1);
        
        // Update filtered data if search is active
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        if (searchTerm) {
            filteredData = studentsData.filter(student => 
                student.nama.toLowerCase().includes(searchTerm) ||
                student.kelas.toLowerCase().includes(searchTerm)
            );
        } else {
            filteredData = [...studentsData];
        }
        
        // Adjust current page if necessary
        const totalPages = Math.ceil(filteredData.length / itemsPerPage);
        if (currentPage > totalPages && totalPages > 0) {
            currentPage = totalPages;
        }
        
        renderStudentsTable();
        alert('Siswa berhasil dihapus!');
    }
}

// ============ FUNCTIONS FOR CLASSES PAGE ============

// Function to render classes table with pagination
function renderClassesTable() {
    const tbody = document.getElementById('classesTableBody');
    const startIndex = (currentPageKelas - 1) * itemsPerPageKelas;
    const endIndex = startIndex + itemsPerPageKelas;
    const currentData = filteredDataKelas.slice(startIndex, endIndex);
    
    tbody.innerHTML = currentData.map(kelas => `
        <tr>
            <td>${kelas.no}</td>
            <td><strong>${kelas.namaKelas}</strong></td>
            <td><span style="background: rgba(116, 185, 255, 0.2); color: #74b9ff; padding: 4px 8px; border-radius: 6px; font-weight: 600;">${kelas.jumlahSiswa} siswa</span></td>
            <td>${kelas.waliKelas}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn-edit" onclick="editClass(${kelas.no})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn-delete" onclick="deleteClass(${kelas.no})">
                        <i class="fas fa-trash"></i> Hapus
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
    
    renderPaginationKelas();
    renderTableInfoKelas();
}

// Function to render pagination for classes
function renderPaginationKelas() {
    const totalPages = Math.ceil(filteredDataKelas.length / itemsPerPageKelas);
    const pagination = document.getElementById('paginationKelas');
    
    let paginationHTML = '';
    
    // Previous button
    paginationHTML += `<button onclick="changePageKelas(${currentPageKelas - 1})" ${currentPageKelas === 1 ? 'disabled' : ''}>
        <i class="fas fa-chevron-left"></i>
    </button>`;
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPageKelas - 2 && i <= currentPageKelas + 2)) {
            paginationHTML += `<button onclick="changePageKelas(${i})" ${i === currentPageKelas ? 'class="active"' : ''}>${i}</button>`;
        } else if (i === currentPageKelas - 3 || i === currentPageKelas + 3) {
            paginationHTML += '<span style="color: white; padding: 0.6rem;">...</span>';
        }
    }
    
    // Next button
    paginationHTML += `<button onclick="changePageKelas(${currentPageKelas + 1})" ${currentPageKelas === totalPages ? 'disabled' : ''}>
        <i class="fas fa-chevron-right"></i>
    </button>`;
    
    pagination.innerHTML = paginationHTML;
}

// Function to render table info for classes
function renderTableInfoKelas() {
    const startIndex = (currentPageKelas - 1) * itemsPerPageKelas + 1;
    const endIndex = Math.min(currentPageKelas * itemsPerPageKelas, filteredDataKelas.length);
    const tableInfo = document.getElementById('tableInfoKelas');
    
    tableInfo.innerHTML = `Menampilkan ${startIndex}-${endIndex} dari ${filteredDataKelas.length} kelas`;
}

// Function to change page for classes
function changePageKelas(page) {
    const totalPages = Math.ceil(filteredDataKelas.length / itemsPerPageKelas);
    if (page >= 1 && page <= totalPages) {
        currentPageKelas = page;
        renderClassesTable();
    }
}

// Function to search classes
function searchClasses() {
    const searchTerm = document.getElementById('searchInputKelas').value.toLowerCase();
    filteredDataKelas = classesData.filter(kelas => 
        kelas.namaKelas.toLowerCase().includes(searchTerm) ||
        kelas.waliKelas.toLowerCase().includes(searchTerm)
    );
    currentPageKelas = 1;
    renderClassesTable();
}

// CRUD Functions for Classes
function addClass() {
    alert('Fitur Tambah Kelas akan segera tersedia!');
}

function editClass(id) {
    const kelas = classesData.find(k => k.no === id);
    if (kelas) {
        alert(`Edit kelas: ${kelas.namaKelas}\nWali Kelas: ${kelas.waliKelas}`);
    }
}

function deleteClass(id) {
    const kelas = classesData.find(k => k.no === id);
    if (kelas && confirm(`Apakah Anda yakin ingin menghapus kelas ${kelas.namaKelas}?`)) {
        const index = classesData.findIndex(k => k.no === id);
        classesData.splice(index, 1);
        
        // Update filtered data if search is active
        const searchTerm = document.getElementById('searchInputKelas').value.toLowerCase();
        if (searchTerm) {
            filteredDataKelas = classesData.filter(kelas => 
                kelas.namaKelas.toLowerCase().includes(searchTerm) ||
                kelas.waliKelas.toLowerCase().includes(searchTerm)
            );
        } else {
            filteredDataKelas = [...classesData];
        }
        
        // Adjust current page if necessary
        const totalPages = Math.ceil(filteredDataKelas.length / itemsPerPageKelas);
        if (currentPageKelas > totalPages && totalPages > 0) {
            currentPageKelas = totalPages;
        }
        
        renderClassesTable();
        alert('Kelas berhasil dihapus!');
    }
}

// ============ CRUD FUNCTIONS FOR JURUSAN ============
function addJurusan() {
    alert('Fitur Tambah Jurusan akan segera tersedia!');
}

function editJurusan(id) {
    alert(`Edit jurusan dengan ID: ${id}`);
}

function deleteJurusan(id) {
    if (confirm('Apakah Anda yakin ingin menghapus jurusan ini?')) {
        alert(`Jurusan dengan ID ${id} berhasil dihapus!`);
    }
}

// Navigation Functions
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('active');
}

function toggleDropdown(element) {
    const dropdown = element.parentElement;
    dropdown.classList.toggle('active');
}

function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page-content');
    pages.forEach(page => page.classList.remove('active'));

    // Show selected page
    document.getElementById(pageId).classList.add('active');

    // Render appropriate table based on page
    if (pageId === 'siswa') {
        renderStudentsTable();
    } else if (pageId === 'kelas') {
        renderClassesTable();
    } else if (pageId === 'laporan') {
        updateCurrentDate();
    }

    // Update active menu
    const menuLinks = document.querySelectorAll('.sidebar-menu a');
    menuLinks.forEach(link => link.classList.remove('active'));
    
    // Close sidebar on mobile after selection
    if (window.innerWidth <= 768) {
        document.getElementById('sidebar').classList.remove('active');
    }
}

// Function to update current date in laporan
function updateCurrentDate() {
    const dateElement = document.getElementById('currentDate');
    if (dateElement) {
        const today = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        dateElement.textContent = `Kegiatan Hari Ini - ${today.toLocaleDateString('id-ID', options)}`;
    }
}

// Initialize Charts
function initCharts() {
    // Students per Department Chart
    const ctx1 = document.getElementById('studentsChart').getContext('2d');
    new Chart(ctx1, {
        type: 'bar',
        data: {
            labels: ['RPL', 'TKJ', 'MM', 'TKR', 'AKL'],
            datasets: [{
                label: 'Jumlah Siswa',
                data: [45, 28, 15, 7, 5],
                backgroundColor: [
                    '#4ECDC4',
                    '#74B9FF',
                    '#FDCB6E',
                    '#A29BFE',
                    '#FF7675'
                ],
                borderRadius: 8,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 50,
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.8)',
                        stepSize: 10
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                },
                x: {
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.8)'
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });

    // Class Distribution Chart
    const ctx2 = document.getElementById('classChart').getContext('2d');
    new Chart(ctx2, {
        type: 'doughnut',
        data: {
            labels: ['Kelas X', 'Kelas XI', 'Kelas XII'],
            datasets: [{
                data: [35, 32, 33],
                backgroundColor: [
                    '#4ECDC4',
                    '#74B9FF',
                    '#FDCB6E'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: 'rgba(255, 255, 255, 0.8)',
                        padding: 20,
                        usePointStyle: true,
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

// Event Listeners
document.addEventListener('click', function(event) {
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.querySelector('.menu-toggle');
    
    if (window.innerWidth <= 768 && 
        !sidebar.contains(event.target) && 
        !menuToggle.contains(event.target)) {
        sidebar.classList.remove('active');
    }
});

window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        document.getElementById('sidebar').classList.remove('active');
    }
});

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    renderStudentsTable();
    renderClassesTable();
    updateCurrentDate();
    setTimeout(initCharts, 100); // Small delay to ensure canvas elements are ready
});