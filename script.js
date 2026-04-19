let current = '0';
let prev = '';
let op = null;
let memory = 0;

const display = document.getElementById('display-value');
const prevDisplay = document.getElementById('prev-op');

// 1. Fungsi Utama: Memperbarui Tampilan Layar
function updateDisplay() {
    display.innerText = current;
    // Menampilkan riwayat angka dan operator di baris atas jika ada
    prevDisplay.innerText = op ? `${prev} ${op}` : '';
}

// 2. Fungsi Navigasi: Pindah Tab (Kalkulator vs Soal Cerita)
function switchMode(mode) {
    const calcGrid = document.getElementById('calc-grid');
    const storyArea = document.getElementById('story-area');
    
    // Toggle class active pada tombol tab
    document.getElementById('tab-calc').classList.toggle('active', mode === 'calc');
    document.getElementById('tab-story').classList.toggle('active', mode === 'story');
    
    if (mode === 'calc') {
        calcGrid.classList.remove('hidden');
        storyArea.classList.add('hidden');
    } else {
        calcGrid.classList.add('hidden');
        storyArea.classList.remove('hidden');
    }
}

// 3. Logika Kalkulator Standar
function press(num) {
    if (current === '0') current = num;
    else current += num;
    updateDisplay();
}

function setOperator(operator) {
    if (current === '0' && prev === '') return;
    op = operator;
    prev = current;
    current = '0';
    updateDisplay();
}

function calculate() {
    if (!op || prev === '') return;
    let n1 = parseFloat(prev);
    let n2 = parseFloat(current);
    let result;

    switch (op) {
        case '+': result = n1 + n2; break;
        case '-': result = n1 - n2; break;
        case '*': result = n1 * n2; break;
        case '/': result = n2 !== 0 ? n1 / n2 : "Error"; break;
        default: return;
    }
    
    current = result.toString();
    op = null;
    prev = '';
    updateDisplay();
}

// 4. Logika SOAL CERITA & PERKENALAN (NLP Sederhana)
function processStory() {
    const inputField = document.getElementById('story-input');
    const text = inputField.value.toLowerCase();
    
    // Fitur: Menjawab pertanyaan Nama
    if (text.includes("siapa namamu") || text.includes("siapa nama mu")) {
        current = "Hai, aku Kalkulator Pintar Yulda!";
        prevDisplay.innerText = "Perkenalan:";
        updateDisplay();
        return; // Keluar dari fungsi agar tidak menghitung angka
    }

    // Fitur: Mencari dan menjumlahkan angka dari soal cerita
    const numbers = text.match(/\d+/g); 
    if (numbers && numbers.length >= 2) {
        const result = numbers.reduce((a, b) => parseInt(a) + parseInt(b));
        current = result.toString();
        prevDisplay.innerText = "Hasil Soal Cerita:";
        updateDisplay();
    } else {
        alert("Ketik soal (misal: 4 apel + 3) atau tanya 'siapa namamu'!");
    }
}

// 5. Fungsi Pendukung: Reset, Hapus, & Memori
function reset() {
    current = '0';
    prev = '';
    op = null;
    updateDisplay();
}

function backspace() {
    current = current.length > 1 ? current.slice(0, -1) : '0';
    updateDisplay();
}

function toggleSign() {
    current = (parseFloat(current) * -1).toString();
    updateDisplay();
}

function clearMemory() { memory = 0; alert("Memori Nol"); }
function memAdd() { memory += parseFloat(current); }
function memSub() { memory -= parseFloat(current); }
function memRec() { current = memory.toString(); updateDisplay(); }

// Inisialisasi awal saat halaman dimuat
updateDisplay();