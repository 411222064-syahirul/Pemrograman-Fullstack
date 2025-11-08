// KONFIGURASI API & ELEMEN HTML
const API_URL = 'http://localhost:3000/media';
const mediaTableBody = document.getElementById('mediaTableBody');
const mediaModal = new bootstrap.Modal(document.getElementById('mediaModal'));
const mediaForm = document.getElementById('mediaForm');
const idMediaInput = document.getElementById('id_media');
const modalTitle = document.getElementById('mediaModalLabel');
const saveButton = document.getElementById('saveButton');
const alertMessage = document.getElementById('alertMessage');

// 1. READ (GET) - Mengambil Semua Data Media
async function fetchMedia() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Gagal memuat data media');
    const mediaList = await response.json();
    renderMedia(mediaList);
  } catch (error) {
    console.error('Error fetching media:', error);
    mediaTableBody.innerHTML = `
      <tr>
        <td colspan="5" class="text-center text-danger">
          Gagal memuat data: ${error.message}
        </td>
      </tr>`;
  }
}

function renderMedia(mediaList) {
  mediaTableBody.innerHTML = '';

  if (mediaList.length === 0) {
    mediaTableBody.innerHTML = `
      <tr><td colspan="5" class="text-center">Belum ada data media.</td></tr>`;
    return;
  }

  mediaList.forEach(media => {
    const row = mediaTableBody.insertRow();
    row.insertCell().textContent = media.id_media;
    row.insertCell().textContent = media.judul;
    row.insertCell().textContent = media.tahun_rilis;
    row.insertCell().textContent = media.genre;

    const actionsCell = row.insertCell();

    // Tombol Edit
    const editBtn = document.createElement('button');
    editBtn.className = 'btn btn-sm btn-info me-2';
    editBtn.textContent = 'Edit';
    editBtn.onclick = () =>
      prepareEdit(media.id_media, media.judul, media.tahun_rilis, media.genre);
    actionsCell.appendChild(editBtn);

    // Tombol Hapus
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-sm btn-danger';
    deleteBtn.textContent = 'Hapus';
    deleteBtn.onclick = () =>
      deleteMedia(media.id_media, media.judul);
    actionsCell.appendChild(deleteBtn);
  });
}
// 2. CREATE & UPDATE (POST & PUT)
mediaForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const id_media = idMediaInput.value;
  const judul = document.getElementById('judul').value;
  const tahun_rilis = document.getElementById('tahun_rilis').value;
  const genre = document.getElementById('genre').value;

  const method = id_media ? 'PUT' : 'POST';
  const url = id_media ? `${API_URL}/${id_media}` : API_URL;

  try {
    const response = await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ judul, tahun_rilis, genre })
    });

    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData.message || 'Gagal menyimpan data.');
    }

    const action = id_media ? 'diperbarui' : 'ditambahkan';
    showAlert(`Data media berhasil ${action}!`, 'success');
    mediaModal.hide();
    mediaForm.reset();
    fetchMedia();

  } catch (error) {
    console.error('Error menyimpan data:', error);
    showAlert(`Gagal menyimpan data: ${error.message}`, 'danger');
  }
});

// Mode Create
function prepareCreate() {
  modalTitle.textContent = 'Tambah Media Baru';
  saveButton.textContent = 'Tambah';
  idMediaInput.value = '';
  mediaForm.reset();
}

// Mode Edit
function prepareEdit(id_media, judul, tahun_rilis, genre) {
  modalTitle.textContent = 'Edit Data Media';
  saveButton.textContent = 'Perbarui';
  idMediaInput.value = id_media;
  document.getElementById('judul').value = judul;
  document.getElementById('tahun_rilis').value = tahun_rilis;
  document.getElementById('genre').value = genre;
  mediaModal.show();
}

// 3. DELETE
async function deleteMedia(id_media, judul) {
  if (!confirm(`Yakin ingin menghapus "${judul}" (ID: ${id_media})?`)) return;

  try {
    const response = await fetch(`${API_URL}/${id_media}`, { method: 'DELETE' });

    if (response.status === 204) {
      showAlert(`Media "${judul}" berhasil dihapus.`, 'warning');
      fetchMedia();
    } else if (response.status === 404) {
      showAlert(`Media tidak ditemukan.`, 'danger');
    } else {
      const errData = await response.json();
      throw new Error(errData.message || 'Gagal menghapus media.');
    }
  } catch (error) {
    console.error('Error menghapus media:', error);
    showAlert(`Gagal menghapus: ${error.message}`, 'danger');
  }
}

function showAlert(message, type) {
  alertMessage.textContent = message;
  alertMessage.className = `alert alert-${type}`;
  alertMessage.classList.remove('d-none');
  setTimeout(() => alertMessage.classList.add('d-none'), 3000);
}

document.addEventListener('DOMContentLoaded', fetchMedia);
