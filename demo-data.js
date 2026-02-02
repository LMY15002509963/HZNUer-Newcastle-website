/**
 * 演示数据生成器
 * 用于快速生成测试数据，演示网站功能
 */

// 生成演示数据的脚本
function generateDemoData() {
    console.log('开始生成演示数据...');

    // 清空现有数据
    localStorage.removeItem('hangzhou_normal_photos');
    localStorage.removeItem('hangzhou_normal_creators');
    localStorage.removeItem('hangzhou_normal_user_actions');

    // 演示创作者数据
    const demoCreators = [
        {
            name: '张三',
            avatarStyle: 'student',
            likes: 15,
            dislikes: 2,
            createdAt: Date.now() - 86400000 * 7
        },
        {
            name: '李四',
            avatarStyle: 'explorer',
            likes: 23,
            dislikes: 1,
            createdAt: Date.now() - 86400000 * 5
        },
        {
            name: '王五',
            avatarStyle: 'artist',
            likes: 31,
            dislikes: 3,
            createdAt: Date.now() - 86400000 * 3
        },
        {
            name: '赵六',
            avatarStyle: 'adventurer',
            likes: 18,
            dislikes: 5,
            createdAt: Date.now() - 86400000 * 2
        },
        {
            name: '钱七',
            avatarStyle: 'student',
            likes: 12,
            dislikes: 0,
            createdAt: Date.now() - 86400000
        }
    ];

    // 保存创作者数据
    const creatorsData = {};
    demoCreators.forEach(creator => {
        creatorsData[creator.name] = creator;
    });
    localStorage.setItem('hangzhou_normal_creators', JSON.stringify(creatorsData));

    // 生成演示照片（使用占位图）
    const demoPhotos = [
        {
            id: 'photo_1',
            creatorName: '张三',
            description: '纽卡斯尔大学校园风景，今天天气真好！',
            image: generatePlaceholderImage(600, 450, '纽卡斯尔校园', '#4a90e2'),
            likes: 15,
            dislikes: 2,
            createdAt: Date.now() - 86400000 * 7
        },
        {
            id: 'photo_2',
            creatorName: '李四',
            description: '图书馆学习的一天，准备明天的presentation',
            image: generatePlaceholderImage(600, 450, '图书馆学习', '#52c41a'),
            likes: 23,
            dislikes: 1,
            createdAt: Date.now() - 86400000 * 6
        },
        {
            id: 'photo_3',
            creatorName: '王五',
            description: '和英国同学一起做手工课，很有趣！',
            image: generatePlaceholderImage(600, 450, '手工课', '#faad14'),
            likes: 31,
            dislikes: 3,
            createdAt: Date.now() - 86400000 * 5
        },
        {
            id: 'photo_4',
            creatorName: '赵六',
            description: '周末去海边看日落，太美了',
            image: generatePlaceholderImage(600, 450, '海边日落', '#ff4d4f'),
            likes: 18,
            dislikes: 5,
            createdAt: Date.now() - 86400000 * 4
        },
        {
            id: 'photo_5',
            creatorName: '钱七',
            description: '第一次尝试做英国传统下午茶',
            image: generatePlaceholderImage(600, 450, '下午茶', '#722ed1'),
            likes: 12,
            dislikes: 0,
            createdAt: Date.now() - 86400000 * 3
        },
        {
            id: 'photo_6',
            creatorName: '张三',
            description: '参观当地博物馆，学到了很多历史文化',
            image: generatePlaceholderImage(600, 450, '博物馆参观', '#13c2c2'),
            likes: 20,
            dislikes: 1,
            createdAt: Date.now() - 86400000 * 2
        },
        {
            id: 'photo_7',
            creatorName: '李四',
            description: '小组讨论环节，大家都很认真',
            image: generatePlaceholderImage(600, 450, '小组讨论', '#eb2f96'),
            likes: 25,
            dislikes: 2,
            createdAt: Date.now() - 86400000
        },
        {
            id: 'photo_8',
            creatorName: '王五',
            description: '在纽卡斯尔市中心的街拍',
            image: generatePlaceholderImage(600, 450, '市中心街拍', '#fa8c16'),
            likes: 16,
            dislikes: 0,
            createdAt: Date.now() - 43200000
        }
    ];

    // 保存照片数据
    localStorage.setItem('hangzhou_normal_photos', JSON.stringify(demoPhotos));

    // 生成用户操作记录（模拟其他用户的点赞和打锤）
    const demoUserActions = {
        'user_demo_1': {
            'photo_1': 'like',
            'photo_2': 'like',
            '张三': 'like',
            '李四': 'like'
        },
        'user_demo_2': {
            'photo_3': 'like',
            'photo_4': 'like',
            '王五': 'like',
            '赵六': 'like'
        },
        'user_demo_3': {
            'photo_1': 'dislike',
            'photo_5': 'like',
            '张三': 'dislike',
            '钱七': 'like'
        }
    };
    localStorage.setItem('hangzhou_normal_user_actions', JSON.stringify(demoUserActions));

    console.log('✅ 演示数据生成完成！');
    console.log('📊 统计信息：');
    console.log(`   - 创作者数量: ${demoCreators.length}`);
    console.log(`   - 照片数量: ${demoPhotos.length}`);
    console.log(`   - 模拟用户数量: ${Object.keys(demoUserActions).length}`);

    alert('✅ 演示数据生成成功！\n\n' +
          '📊 统计信息：\n' +
          '   - 创作者数量: ' + demoCreators.length + '\n' +
          '   - 照片数量: ' + demoPhotos.length + '\n' +
          '   - 模拟用户数量: ' + Object.keys(demoUserActions).length + '\n\n' +
          '刷新页面即可看到演示数据。');

    // 刷新页面
    setTimeout(() => {
        window.location.reload();
    }, 2000);
}

// 生成占位图片的 Canvas
function generatePlaceholderImage(width, height, text, bgColor) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');

    // 填充背景色
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);

    // 绘制渐变
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.2)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0.1)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // 绘制边框
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, width - 20, height - 20);

    // 绘制文字
    ctx.fillStyle = 'white';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('📷 演示照片', width / 2, height / 2 - 30);
    ctx.font = '18px Arial';
    ctx.fillText(text, width / 2, height / 2 + 10);

    // 添加水印
    ctx.font = '12px Arial';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.fillText('杭州师范大学访学团', width / 2, height / 2 + 50);

    return canvas.toDataURL('image/jpeg', 0.8);
}

// 清空所有数据
function clearAllData() {
    if (confirm('确定要清空所有数据吗？此操作不可恢复！')) {
        localStorage.removeItem('hangzhou_normal_photos');
        localStorage.removeItem('hangzhou_normal_creators');
        localStorage.removeItem('hangzhou_normal_user_actions');
        localStorage.removeItem('user_id');

        alert('✅ 所有数据已清空！\n\n刷新页面即可看到空白状态。');
        setTimeout(() => {
            window.location.reload();
        }, 1000);
    }
}

// 导出数据到 JSON 文件
function exportData() {
    const data = {
        photos: JSON.parse(localStorage.getItem('hangzhou_normal_photos') || '[]'),
        creators: JSON.parse(localStorage.getItem('hangzhou_normal_creators') || '{}'),
        userActions: JSON.parse(localStorage.getItem('hangzhou_normal_user_actions') || '{}'),
        exportTime: new Date().toISOString()
    };

    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `hangzhou-uni-photos-${Date.now()}.json`;
    link.click();

    URL.revokeObjectURL(url);

    alert('✅ 数据已导出！\n\n文件名: hangzhou-uni-photos-' + Date.now() + '.json');
}

// 从 JSON 文件导入数据
function importData(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);

            if (data.photos) {
                localStorage.setItem('hangzhou_normal_photos', JSON.stringify(data.photos));
            }
            if (data.creators) {
                localStorage.setItem('hangzhou_normal_creators', JSON.stringify(data.creators));
            }
            if (data.userActions) {
                localStorage.setItem('hangzhou_normal_user_actions', JSON.stringify(data.userActions));
            }

            alert('✅ 数据导入成功！\n\n' +
                  '   - 照片数量: ' + (data.photos?.length || 0) + '\n' +
                  '   - 创作者数量: ' + Object.keys(data.creators || {}).length);

            setTimeout(() => {
                window.location.reload();
            }, 1000);

        } catch (error) {
            alert('❌ 导入失败：\n' + error.message);
        }
    };
    reader.readAsText(file);
}

// 显示调试信息
function showDebugInfo() {
    const photos = JSON.parse(localStorage.getItem('hangzhou_normal_photos') || '[]');
    const creators = JSON.parse(localStorage.getItem('hangzhou_normal_creators') || '{}');
    const userActions = JSON.parse(localStorage.getItem('hangzhou_normal_user_actions') || '{}');
    const userId = localStorage.getItem('user_id');

    console.log('📊 调试信息：');
    console.log('当前用户 ID:', userId);
    console.log('照片数量:', photos.length);
    console.log('创作者数量:', Object.keys(creators).length);
    console.log('用户操作记录:', Object.keys(userActions).length);
    console.log('详细数据:', {
        photos: photos.map(p => ({id: p.id, creator: p.creatorName, likes: p.likes})),
        creators: creators,
        userActions: userActions
    });

    alert('📊 调试信息已输出到浏览器控制台\n\n' +
          '请按 F12 打开开发者工具，查看 Console 面板');
}

// 在浏览器控制台中可以直接调用这些函数
window.generateDemoData = generateDemoData;
window.clearAllData = clearAllData;
window.exportData = exportData;
window.showDebugInfo = showDebugInfo;

console.log('🎮 演示数据工具已加载！');
console.log('💡 可用命令：');
console.log('   - generateDemoData()  生成演示数据');
console.log('   - clearAllData()      清空所有数据');
console.log('   - exportData()        导出数据到文件');
console.log('   - showDebugInfo()     显示调试信息');
console.log('');
console.log('💡 提示：在浏览器控制台（F12）中输入上述命令即可使用');
