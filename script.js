// ===== المتغيرات العامة =====
let allBooks = [];
let currentFilter = 'all';
let currentSearch = '';

// ===== تحميل الكتب =====
async function loadBooks() {
    try {
        const response = await fetch('data/books.json');
        allBooks = await response.json();
        renderBooks();
    } catch (error) {
        console.error('خطأ في تحميل الكتب:', error);
        // بيانات احتياطية إذا فشل التحميل
        allBooks = [
            { id: 1, title: "كتاب تجريبي", author: "مؤلف", category: "علمي", cover: "📚", content: "محتوى تجريبي" }
        ];
        renderBooks();
    }
}

// ===== عرض الكتب =====
function renderBooks() {
    const grid = document.getElementById('booksGrid');
    
    // تصفية الكتب
    let filtered = allBooks.filter(book => {
        const matchCategory = currentFilter === 'all' || book.category === currentFilter;
        const matchSearch = book.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
                           book.author.toLowerCase().includes(currentSearch.toLowerCase());
        return matchCategory && matchSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = '<p style="text-align:center; grid-column:1/-1; color:var(--text-muted);">لا توجد كتب مطابقة</p>';
        return;
    }

    grid.innerHTML = filtered.map(book => `
        <div class="book-card" data-id="${book.id}">
            <div class="book-cover">${book.cover}</div>
            <div class="book-info">
                <div class="book-title">${book.title}</div>
                <div class="book-author">✍️ ${book.author}</div>
                <span class="book-category">${book.category}</span>
            </div>
        </div>
    `).join('');

    // إضافة حدث النقر
    document.querySelectorAll('.book-card').forEach(card => {
        card.addEventListener('click', () => openBook(parseInt(card.dataset.id)));
    });
}

// ===== فتح كتاب =====
function openBook(id) {
    const book = allBooks.find(b => b.id === id);
    if (!book) return;

    document.getElementById('modalTitle').textContent = book.title + ' - ' + book.author;
    document.getElementById('modalContent').textContent = book.content;
    document.getElementById('readerModal').classList.add('active');
}

// ===== إغلاق النافذة =====
function closeModal() {
    document.getElementById('readerModal').classList.remove('active');
}

// ===== البحث =====
document.getElementById('searchInput').addEventListener('input', (e) => {
    currentSearch = e.target.value;
    renderBooks();
});

// ===== التصفية =====
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.category;
        renderBooks();
    });
});

// ===== الوضع الليلي =====
document.getElementById('themeToggle').addEventListener('click', () => {
    const html = document.documentElement;
    const isDark = html.getAttribute('data-theme') === 'dark';
    html.setAttribute('data-theme', isDark ? 'light' : 'dark');
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
    document.getElementById('themeToggle').textContent = isDark ? '🌙' : '☀️';
});

// ===== حفظ الوضع الليلي =====
function loadTheme() {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        document.getElementById('themeToggle').textContent = '☀️';
    }
}

// ===== أحداث الإغلاق =====
document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('readerModal').addEventListener('click', (e) => {
    if (e.target.id === 'readerModal') closeModal();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// ===== التشغيل =====
loadTheme();
loadBooks();