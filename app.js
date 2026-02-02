// 数据存储键名
const STORAGE_KEYS = {
    PHOTOS: 'hangzhou_normal_photos',
    CREATORS: 'hangzhou_normal_creators',
    USER_ACTIONS: 'hangzhou_normal_user_actions'
};

// 虚拟小人风格配置
const AVATAR_STYLES = {
    student: { emoji: '🎓', name: '学者型' },
    explorer: { emoji: '🧭', name: '探索型' },
    artist: { emoji: '🎨', name: '艺术型' },
    adventurer: { emoji: '🚀', name: '冒险型' }
};

// 全局数据
let photos = [];
let creators = {};
let userActions = {}; // 记录用户对照片的操作 {userId: {photoId: 'like'|'dislike'}}
let currentSort = 'newest';
let currentUser = generateUserId();

// 生成用户ID
function generateUserId() {
    let userId = localStorage.getItem('user_id');
    if (!userId) {
        userId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('user_id', userId);
    }
    return userId;
}

// 初始化应用
function init() {
    loadData();
    setupEventListeners();
    renderGallery();
    renderCreators();
    updateStats();
}

// 加载数据
function loadData() {
    try {
        const savedPhotos = localStorage.getItem(STORAGE_KEYS.PHOTOS);
        const savedCreators = localStorage.getItem(STORAGE_KEYS.CREATORS);
        const savedUserActions = localStorage.getItem(STORAGE_KEYS.USER_ACTIONS);

        photos = savedPhotos ? JSON.parse(savedPhotos) : [];
        creators = savedCreators ? JSON.parse(savedCreators) : {};
        userActions = savedUserActions ? JSON.parse(savedUserActions) : {};
    } catch (error) {
        console.error('加载数据失败:', error);
        photos = [];
        creators = {};
        userActions = {};
    }
}

// 保存数据
function saveData() {
    try {
        localStorage.setItem(STORAGE_KEYS.PHOTOS, JSON.stringify(photos));
        localStorage.setItem(STORAGE_KEYS.CREATORS, JSON.stringify(creators));
        localStorage.setItem(STORAGE_KEYS.USER_ACTIONS, JSON.stringify(userActions));
    } catch (error) {
        console.error('保存数据失败:', error);
    }
}

// 设置事件监听器
function setupEventListeners() {
    // 表单提交
    const uploadForm = document.getElementById('uploadForm');
    uploadForm.addEventListener('submit', handleUpload);

    // 图片选择预览
    const photoFile = document.getElementById('photoFile');
    photoFile.addEventListener('change', handleImagePreview);

    // 虚拟小人风格选择
    document.querySelectorAll('.avatar-option').forEach(option => {
        option.addEventListener('click', () => {
            const style = option.dataset.style;
            selectAvatarStyle(style);
        });
    });

    // 排序按钮
    document.querySelectorAll('.sort-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const sortType = btn.dataset.sort;
            currentSort = sortType;
            document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderGallery();
        });
    });

    // 同步数据（使用 localStorage 事件监听实现跨标签页同步）
    window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_KEYS.PHOTOS ||
            e.key === STORAGE_KEYS.CREATORS ||
            e.key === STORAGE_KEYS.USER_ACTIONS) {
            loadData();
            renderGallery();
            renderCreators();
            updateStats();
        }
    });

    // 轮询同步（确保数据的实时性）
    setInterval(syncData, 3000);
}

// 同步数据
function syncData() {
    loadData();
    const photoGallery = document.getElementById('photoGallery');
    if (photoGallery.innerHTML === '') {
        renderGallery();
        renderCreators();
        updateStats();
    }
}

// 选择虚拟小人风格
function selectAvatarStyle(style) {
    document.querySelectorAll('.avatar-option').forEach(option => {
        option.classList.remove('selected');
        if (option.dataset.style === style) {
            option.classList.add('selected');
        }
    });
    document.getElementById('selectedAvatarStyle').value = style;
}

// 图片预览处理
function handleImagePreview(e) {
    const file = e.target.files[0];
    const preview = document.getElementById('imagePreview');

    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            preview.innerHTML = `<img src="${e.target.result}" alt="预览">`;
            preview.classList.add('show');
        };
        reader.readAsDataURL(file);
    } else {
        preview.innerHTML = '';
        preview.classList.remove('show');
    }
}

// 处理上传
function handleUpload(e) {
    e.preventDefault();

    const creatorName = document.getElementById('creatorName').value.trim();
    const description = document.getElementById('photoDescription').value.trim();
    const avatarStyle = document.getElementById('selectedAvatarStyle').value;
    const photoFile = document.getElementById('photoFile').files[0];

    if (!creatorName || !photoFile) {
        alert('请填写名字并选择照片');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        const imageData = e.target.result;

        // 创建或更新创作者信息
        if (!creators[creatorName]) {
            creators[creatorName] = {
                name: creatorName,
                avatarStyle: avatarStyle,
                likes: 0,
                dislikes: 0,
                createdAt: Date.now()
            };
        } else {
            // 更新创作者的虚拟小人风格
            creators[creatorName].avatarStyle = avatarStyle;
        }

        // 创建照片记录
        const photo = {
            id: 'photo_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
            creatorName: creatorName,
            description: description,
            image: imageData,
            likes: 0,
            dislikes: 0,
            createdAt: Date.now()
        };

        photos.unshift(photo); // 添加到数组开头
        saveData();

        // 重置表单
        document.getElementById('uploadForm').reset();
        document.getElementById('imagePreview').innerHTML = '';
        document.getElementById('imagePreview').classList.remove('show');
        document.querySelectorAll('.avatar-option').forEach(option => {
            option.classList.remove('selected');
        });
        document.getElementById('selectedAvatarStyle').value = 'student';

        // 更新界面
        renderGallery();
        renderCreators();
        updateStats();

        alert('照片上传成功！');
    };
    reader.readAsDataURL(photoFile);
}

// 渲染照片集
function renderGallery() {
    const gallery = document.getElementById('photoGallery');

    if (photos.length === 0) {
        gallery.innerHTML = '<p class="empty-message">还没有照片，快来上传第一张吧！</p>';
        return;
    }

    // 排序照片
    let sortedPhotos = [...photos];
    if (currentSort === 'newest') {
        sortedPhotos.sort((a, b) => b.createdAt - a.createdAt);
    } else if (currentSort === 'likes') {
        sortedPhotos.sort((a, b) => (b.likes - b.dislikes) - (a.likes - a.dislikes));
    }

    gallery.innerHTML = sortedPhotos.map(photo => {
        const creator = creators[photo.creatorName] || { avatarStyle: 'student' };
        const avatarInfo = AVATAR_STYLES[creator.avatarStyle] || AVATAR_STYLES.student;
        const userAction = (userActions[currentUser] && userActions[currentUser][photo.id]) || null;
        const date = new Date(photo.createdAt).toLocaleDateString('zh-CN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        return `
            <div class="photo-card" data-id="${photo.id}">
                <div class="photo-card-image">
                    <img src="${photo.image}" alt="${photo.description || '访学照片'}" loading="lazy">
                </div>
                <div class="photo-card-content">
                    <div class="photo-card-header">
                        <div class="creator-avatar">${avatarInfo.emoji}</div>
                        <div class="creator-info">
                            <div class="creator-name">${escapeHtml(photo.creatorName)}</div>
                            <div class="upload-time">${date}</div>
                        </div>
                    </div>
                    <div class="photo-description">${escapeHtml(photo.description || '没有描述')}</div>
                    <div class="photo-actions">
                        <button class="action-btn like ${userAction === 'like' ? 'active' : ''}"
                                onclick="toggleLike('${photo.id}')">
                            <span class="icon">❤️</span>
                            <span class="count">${photo.likes}</span>
                        </button>
                        <button class="action-btn dislike ${userAction === 'dislike' ? 'active' : ''}"
                                onclick="toggleDislike('${photo.id}')">
                            <span class="icon">🔨</span>
                            <span class="count">${photo.dislikes}</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// 渲染创作者排行榜
function renderCreators() {
    const creatorsList = document.getElementById('creatorsList');

    const creatorsArray = Object.values(creators);

    if (creatorsArray.length === 0) {
        creatorsList.innerHTML = '<p class="empty-message">还没有创作者</p>';
        return;
    }

    // 按净赞数排序
    creatorsArray.sort((a, b) => {
        const aScore = (a.likes || 0) - (a.dislikes || 0);
        const bScore = (b.likes || 0) - (b.dislikes || 0);
        return bScore - aScore;
    });

    creatorsList.innerHTML = creatorsArray.map((creator, index) => {
        const avatarInfo = AVATAR_STYLES[creator.avatarStyle] || AVATAR_STYLES.student;
        const userAction = userActions[currentUser] ? userActions[currentUser][creator.name] : null;
        const netLikes = (creator.likes || 0) - (creator.dislikes || 0);

        return `
            <div class="creator-card">
                <div class="creator-rank">${index + 1}</div>
                <div class="creator-avatar">${avatarInfo.emoji}</div>
                <div class="creator-card-info">
                    <div class="creator-card-name">${escapeHtml(creator.name)}</div>
                    <div class="creator-card-stats">
                        <span>❤️ ${creator.likes || 0}</span>
                        <span>🔨 ${creator.dislikes || 0}</span>
                        <span>净赞: ${netLikes}</span>
                    </div>
                </div>
                <div class="creator-card-actions">
                    <button class="creator-action-btn like ${userAction === 'like' ? 'active' : ''}"
                            onclick="toggleCreatorLike('${escapeHtml(creator.name)}')"
                            title="点赞">❤️</button>
                    <button class="creator-action-btn dislike ${userAction === 'dislike' ? 'active' : ''}"
                            onclick="toggleCreatorDislike('${escapeHtml(creator.name)}')"
                            title="打锤">🔨</button>
                </div>
            </div>
        `;
    }).join('');
}

// 更新统计数据
function updateStats() {
    const photoCount = photos.length;
    const creatorCount = Object.keys(creators).length;

    document.getElementById('photoCount').textContent = photoCount;
    document.getElementById('creatorCount').textContent = creatorCount;
}

// 切换照片点赞
function toggleLike(photoId) {
    if (!userActions[currentUser]) {
        userActions[currentUser] = {};
    }

    const currentAction = userActions[currentUser][photoId];
    const photo = photos.find(p => p.id === photoId);

    if (currentAction === 'like') {
        // 取消点赞
        photo.likes = Math.max(0, photo.likes - 1);
        delete userActions[currentUser][photoId];
    } else {
        // 如果之前是打锤，先取消打锤
        if (currentAction === 'dislike') {
            photo.dislikes = Math.max(0, photo.dislikes - 1);
        }
        // 点赞
        photo.likes++;
        userActions[currentUser][photoId] = 'like';

        // 更新创作者数据
        if (creators[photo.creatorName]) {
            creators[photo.creatorName].likes = (creators[photo.creatorName].likes || 0) + 1;
        }
    }

    saveData();
    renderGallery();
    renderCreators();
}

// 切换照片打锤
function toggleDislike(photoId) {
    if (!userActions[currentUser]) {
        userActions[currentUser] = {};
    }

    const currentAction = userActions[currentUser][photoId];
    const photo = photos.find(p => p.id === photoId);

    if (currentAction === 'dislike') {
        // 取消打锤
        photo.dislikes = Math.max(0, photo.dislikes - 1);
        delete userActions[currentUser][photoId];
    } else {
        // 如果之前是点赞，先取消点赞
        if (currentAction === 'like') {
            photo.likes = Math.max(0, photo.likes - 1);
            if (creators[photo.creatorName]) {
                creators[photo.creatorName].likes = Math.max(0, creators[photo.creatorName].likes - 1);
            }
        }
        // 打锤
        photo.dislikes++;
        userActions[currentUser][photoId] = 'dislike';

        // 更新创作者数据
        if (creators[photo.creatorName]) {
            creators[photo.creatorName].dislikes = (creators[photo.creatorName].dislikes || 0) + 1;
        }
    }

    saveData();
    renderGallery();
    renderCreators();
}

// 切换创作者点赞
function toggleCreatorLike(creatorName) {
    if (!userActions[currentUser]) {
        userActions[currentUser] = {};
    }

    const currentAction = userActions[currentUser][creatorName];
    const creator = creators[creatorName];

    if (currentAction === 'like') {
        // 取消点赞
        creator.likes = Math.max(0, creator.likes - 1);
        delete userActions[currentUser][creatorName];
    } else {
        // 如果之前是打锤，先取消打锤
        if (currentAction === 'dislike') {
            creator.dislikes = Math.max(0, creator.dislikes - 1);
        }
        // 点赞
        creator.likes++;
        userActions[currentUser][creatorName] = 'like';
    }

    saveData();
    renderCreators();
}

// 切换创作者打锤
function toggleCreatorDislike(creatorName) {
    if (!userActions[currentUser]) {
        userActions[currentUser] = {};
    }

    const currentAction = userActions[currentUser][creatorName];
    const creator = creators[creatorName];

    if (currentAction === 'dislike') {
        // 取消打锤
        creator.dislikes = Math.max(0, creator.dislikes - 1);
        delete userActions[currentUser][creatorName];
    } else {
        // 如果之前是点赞，先取消点赞
        if (currentAction === 'like') {
            creator.likes = Math.max(0, creator.likes - 1);
        }
        // 打锤
        creator.dislikes++;
        userActions[currentUser][creatorName] = 'dislike';
    }

    saveData();
    renderCreators();
}

// HTML转义（防止XSS攻击）
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);

// 导出函数到全局作用域（用于HTML中的onclick事件）
window.toggleLike = toggleLike;
window.toggleDislike = toggleDislike;
window.toggleCreatorLike = toggleCreatorLike;
window.toggleCreatorDislike = toggleCreatorDislike;
window.selectAvatarStyle = selectAvatarStyle;
