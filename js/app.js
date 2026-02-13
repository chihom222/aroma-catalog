// ========================================
// グローバル変数
// ========================================
let aromasData = [];
let currentFilter = 'all';
let currentFilterType = 'type'; // 'type' or 'effect'

// ========================================
// 初期化
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    loadAromasData();
    setupEventListeners();
});

// ========================================
// データ読み込み
// ========================================
async function loadAromasData() {
    try {
        const response = await fetch('data/aromas.json');
        aromasData = await response.json();
        renderAromaCards(aromasData);
    } catch (error) {
        console.error('データの読み込みに失敗しました:', error);
        document.getElementById('aromaGallery').innerHTML =
            '<p style="text-align: center; color: #6E6E6E;">データの読み込みに失敗しました。</p>';
    }
}

// ========================================
// イベントリスナー設定
// ========================================
function setupEventListeners() {
    // 検索入力
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', handleSearch);

    // タブボタン
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', handleTabSwitch);
    });

    // フィルターボタン
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });

    // モーダル閉じる
    const modalClose = document.getElementById('modalClose');
    const modalOverlay = document.getElementById('modalOverlay');
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    // ESCキーでモーダルを閉じる
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// ========================================
// カード描画
// ========================================
function renderAromaCards(aromas) {
    const gallery = document.getElementById('aromaGallery');
    gallery.innerHTML = '';

    if (aromas.length === 0) {
        gallery.innerHTML = '<p style="text-align: center; color: #6E6E6E; grid-column: 1/-1;">該当するアロマが見つかりませんでした。</p>';
        return;
    }

    aromas.forEach(aroma => {
        const card = createAromaCard(aroma);
        gallery.appendChild(card);
    });
}

function createAromaCard(aroma) {
    const card = document.createElement('div');
    card.className = 'aroma-card';
    card.dataset.id = aroma.id;

    // カテゴリータグの生成
    const categoriesHTML = aroma.category
        .map(cat => `<span class="card-category">${cat}</span>`)
        .join('');

    card.innerHTML = `
        <div class="card-image-container">
            <div class="card-color-overlay" style="background-color: ${aroma.color};"></div>
            <img src="${aroma.image}" alt="${aroma.name}" class="card-image" onerror="this.style.display='none'">
        </div>
        <div class="card-body">
            <h3 class="card-name">${aroma.name}</h3>
            <p class="card-latin">${aroma.latin_name}</p>
            <div class="card-categories">
                ${categoriesHTML}
            </div>
            <p class="card-message-preview">${aroma.message}</p>
        </div>
    `;

    card.addEventListener('click', () => openModal(aroma));

    return card;
}

// ========================================
// 検索機能
// ========================================
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase().trim();
    const cards = document.querySelectorAll('.aroma-card');

    cards.forEach(card => {
        const aromaId = parseInt(card.dataset.id);
        const aroma = aromasData.find(a => a.id === aromaId);

        const matchesSearch =
            aroma.name.toLowerCase().includes(searchTerm) ||
            aroma.latin_name.toLowerCase().includes(searchTerm);

        let matchesFilter;
        if (currentFilter === 'all') {
            matchesFilter = true;
        } else if (currentFilterType === 'type') {
            matchesFilter = aroma.aroma_type === currentFilter;
        } else {
            matchesFilter = aroma.category && aroma.category.includes(currentFilter);
        }

        if (matchesSearch && matchesFilter) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

// ========================================
// タブ切り替え機能
// ========================================
function handleTabSwitch(e) {
    const tabType = e.target.dataset.tab;
    currentFilterType = tabType;

    // タブボタンのアクティブ切り替え
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');

    // フィルターボックスの表示切り替え
    if (tabType === 'type') {
        document.getElementById('filterType').style.display = 'flex';
        document.getElementById('filterEffect').style.display = 'none';
    } else {
        document.getElementById('filterType').style.display = 'none';
        document.getElementById('filterEffect').style.display = 'flex';
    }

    // フィルターをリセット
    currentFilter = 'all';
    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.dataset.filter === 'all' && btn.dataset.filterType === tabType) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // 検索をリセット
    const searchInput = document.getElementById('searchInput');
    searchInput.value = '';

    // 全カード表示
    document.querySelectorAll('.aroma-card').forEach(card => {
        card.classList.remove('hidden');
    });
}

// ========================================
// フィルター機能
// ========================================
function handleFilter(e) {
    const filterValue = e.target.dataset.filter;
    const filterType = e.target.dataset.filterType;
    currentFilter = filterValue;

    // 同じタイプのボタンのみアクティブ切り替え
    document.querySelectorAll(`.filter-btn[data-filter-type="${filterType}"]`).forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');

    // フィルタリング実行
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.toLowerCase().trim();
    const cards = document.querySelectorAll('.aroma-card');

    cards.forEach(card => {
        const aromaId = parseInt(card.dataset.id);
        const aroma = aromasData.find(a => a.id === aromaId);

        const matchesSearch =
            searchTerm === '' ||
            aroma.name.toLowerCase().includes(searchTerm) ||
            aroma.latin_name.toLowerCase().includes(searchTerm);

        let matchesFilter;
        if (filterValue === 'all') {
            matchesFilter = true;
        } else if (filterType === 'type') {
            matchesFilter = aroma.aroma_type === filterValue;
        } else {
            matchesFilter = aroma.category && aroma.category.includes(filterValue);
        }

        if (matchesSearch && matchesFilter) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

// ========================================
// モーダル機能
// ========================================
function openModal(aroma) {
    const modal = document.getElementById('aromaModal');

    // データを挿入
    document.getElementById('modalImage').src = aroma.image;
    document.getElementById('modalImage').alt = aroma.name;
    document.getElementById('modalName').textContent = aroma.name;

    // 学名と香りの系統
    let latinText = aroma.latin_name;
    if (aroma.aroma_type) {
        latinText += ` / ${aroma.aroma_type}`;
    }
    document.getElementById('modalLatin').textContent = latinText;

    document.getElementById('modalProperties').textContent = aroma.properties;
    document.getElementById('modalMessage').textContent = aroma.message;

    // カテゴリータグの生成
    const categoriesHTML = aroma.category
        .map(cat => `<span class="modal-category">${cat}</span>`)
        .join('');
    document.getElementById('modalCategories').innerHTML = categoriesHTML;

    // モーダル表示
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // スクロール防止
}

function closeModal() {
    const modal = document.getElementById('aromaModal');
    modal.classList.remove('active');
    document.body.style.overflow = ''; // スクロール復元
}
