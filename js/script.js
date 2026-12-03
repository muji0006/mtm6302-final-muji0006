/* Beat Tracker - working JavaScript features */

const STORAGE_KEY = 'mtm6302-beat-tracker';
const STATUSES = ['Idea', 'In Progress', 'Recorded', 'Finished'];

const form = document.querySelector('#beat-form');
const nameInput = document.querySelector('#beat-name');
const bpmInput = document.querySelector('#beat-bpm');
const keyInput = document.querySelector('#musical-key');
const genreInput = document.querySelector('#beat-genre');
const notesInput = document.querySelector('#beat-notes');
const submitButton = document.querySelector('#submit-button');
const beatList = document.querySelector('#beat-list');
const beatCount = document.querySelector('#beat-count');
const searchInput = document.querySelector('#beat-search');
const genreFilter = document.querySelector('#genre-filter');
const statusFilter = document.querySelector('#status-filter');
const emptyState = document.querySelector('#empty-state');
const noResultsState = document.querySelector('#no-results-state');
const template = document.querySelector('#beat-card-template');
const formSuccess = document.querySelector('#form-success');
const formError = document.querySelector('#form-error');
const collectionSuccess = document.querySelector('#collection-success');
const collectionError = document.querySelector('#collection-error');
const nameError = document.querySelector('#name-error');
const bpmError = document.querySelector('#bpm-error');
const clearFiltersButton = document.querySelector('#clear-filters');
const clearAllButton = document.querySelector('#clear-all');

let beats = loadBeats();
let editingBeatId = null;

function loadBeats() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new Error('Saved data is not a list.');
    return parsed;
  } catch (error) {
    showMessage(collectionError);
    return [];
  }
}

function saveBeats() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(beats));
    return true;
  } catch (error) {
    showMessage(formError);
    return false;
  }
}

function showMessage(element) {
  [formSuccess, formError, collectionSuccess, collectionError].forEach((item) => {
    if (item) item.hidden = true;
  });
  if (element) element.hidden = false;
}

function hideMessages() {
  [formSuccess, formError, collectionSuccess, collectionError].forEach((item) => {
    if (item) item.hidden = true;
  });
}

function validateForm() {
  const name = nameInput.value.trim();
  const bpmText = bpmInput.value.trim();
  const bpm = bpmText === '' ? '' : Number(bpmText);
  const bpmValid = bpmText === '' || (Number.isInteger(bpm) && bpm >= 30 && bpm <= 300);
  nameError.hidden = name.length > 0;
  bpmError.hidden = bpmValid;
  return name.length > 0 && bpmValid;
}

function getFormValues() {
  const bpmText = bpmInput.value.trim();
  return {
    name: nameInput.value.trim(),
    bpm: bpmText === '' ? '' : Number(bpmText),
    musicalKey: keyInput.value,
    genre: genreInput.value,
    notes: notesInput.value.trim()
  };
}

function resetForm() {
  form.reset();
  editingBeatId = null;
  submitButton.textContent = '+ ADD BEAT';
  nameError.hidden = true;
  bpmError.hidden = true;
}

function handleFormSubmit(event) {
  event.preventDefault();
  hideMessages();
  if (!validateForm()) return;

  const values = getFormValues();
  if (editingBeatId) {
    const beat = beats.find((item) => item.id === editingBeatId);
    if (!beat) {
      resetForm();
      showMessage(formError);
      return;
    }
    Object.assign(beat, values);
    if (!saveBeats()) return;
    resetForm();
    renderBeats();
    showMessage(formSuccess);
    formSuccess.textContent = 'Beat updated successfully!';
  } else {
    beats.unshift({ id: createId(), ...values, status: 'Idea' });
    if (!saveBeats()) return;
    resetForm();
    renderBeats();
    formSuccess.textContent = 'Beat added successfully!';
    showMessage(formSuccess);
  }
}

function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function getFilteredBeats() {
  const search = searchInput.value.trim().toLowerCase();
  const genre = genreFilter.value;
  const status = statusFilter.value;
  return beats.filter((beat) => {
    const matchesSearch = beat.name.toLowerCase().includes(search);
    const matchesGenre = genre === 'all' || beat.genre === genre;
    const matchesStatus = status === 'all' || beat.status === status;
    return matchesSearch && matchesGenre && matchesStatus;
  });
}

function renderBeats() {
  beatList.querySelectorAll('.beat-card').forEach((card) => card.remove());
  beatCount.textContent = `${beats.length} ${beats.length === 1 ? 'beat' : 'beats'}`;
  emptyState.hidden = beats.length !== 0;

  const filteredBeats = getFilteredBeats();
  noResultsState.hidden = beats.length === 0 || filteredBeats.length !== 0;

  filteredBeats.forEach((beat) => {
    const card = template.content.firstElementChild.cloneNode(true);
    const title = card.querySelector('.beat-name');
    const details = card.querySelector('.beat-details');
    const notes = card.querySelector('.beat-notes');
    const statusSelect = card.querySelector('.beat-status');
    const editButton = card.querySelector('.edit-button');
    const deleteButton = card.querySelector('.delete-button');

    title.textContent = beat.name;
    const detailParts = [];
    if (beat.bpm !== '') detailParts.push(`${beat.bpm} BPM`);
    if (beat.musicalKey) detailParts.push(beat.musicalKey);
    if (beat.genre) detailParts.push(beat.genre);
    details.textContent = detailParts.length ? detailParts.join(' · ') : 'No extra details added';
    notes.textContent = beat.notes;
    notes.hidden = !beat.notes;
    statusSelect.value = STATUSES.includes(beat.status) ? beat.status : 'Idea';

    statusSelect.addEventListener('change', () => updateStatus(beat.id, statusSelect.value));
    editButton.addEventListener('click', () => editBeat(beat.id));
    deleteButton.addEventListener('click', () => deleteBeat(beat.id));
    beatList.appendChild(card);
  });
}

function updateStatus(id, newStatus) {
  if (!STATUSES.includes(newStatus)) return;
  const beat = beats.find((item) => item.id === id);
  if (!beat) return;
  beat.status = newStatus;
  if (saveBeats()) {
    renderBeats();
    showMessage(collectionSuccess);
    collectionSuccess.textContent = 'Status updated.';
  }
}

function editBeat(id) {
  const beat = beats.find((item) => item.id === id);
  if (!beat) return;
  nameInput.value = beat.name;
  bpmInput.value = beat.bpm;
  keyInput.value = beat.musicalKey;
  genreInput.value = beat.genre;
  notesInput.value = beat.notes;
  editingBeatId = id;
  submitButton.textContent = 'SAVE CHANGES';
  hideMessages();
  nameInput.focus();
  form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function deleteBeat(id) {
  const beat = beats.find((item) => item.id === id);
  if (!beat || !window.confirm(`Delete "${beat.name}"?`)) return;
  beats = beats.filter((item) => item.id !== id);
  if (editingBeatId === id) resetForm();
  if (saveBeats()) {
    renderBeats();
    showMessage(collectionSuccess);
    collectionSuccess.textContent = 'Beat deleted successfully.';
  }
}

function clearFilters() {
  searchInput.value = '';
  genreFilter.value = 'all';
  statusFilter.value = 'all';
  renderBeats();
}

function clearAllBeats() {
  if (beats.length === 0) return;
  if (!window.confirm('Are you sure you want to delete all beats?')) return;
  beats = [];
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    showMessage(collectionError);
  }
  resetForm();
  clearFilters();
  showMessage(collectionSuccess);
  collectionSuccess.textContent = 'All beats cleared.';
}

form.addEventListener('submit', handleFormSubmit);
searchInput.addEventListener('input', renderBeats);
genreFilter.addEventListener('change', renderBeats);
statusFilter.addEventListener('change', renderBeats);
clearFiltersButton.addEventListener('click', clearFilters);
clearAllButton.addEventListener('click', clearAllBeats);

// Start with saved beats, or an empty collection for a first-time visitor.
[formSuccess, formError, collectionSuccess, collectionError, nameError, bpmError, noResultsState].forEach((item) => {
  if (item) item.hidden = true;
});
renderBeats();
