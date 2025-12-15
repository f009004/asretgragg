// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 平滑滚动效果：点击导航链接时平滑滚动到对应区域
    const navLinks = document.querySelectorAll('.nav-list a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // 阻止默认跳转行为
            const targetId = this.getAttribute('href'); // 获取目标区域ID
            const targetElement = document.querySelector(targetId); // 获取目标元素
            // 平滑滚动到目标元素
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    // 相册图片点击放大效果（简单实现）
    const albumImages = document.querySelectorAll('.album-item img');
    albumImages.forEach(img => {
        img.addEventListener('click', function() {
            // 创建弹窗元素
            const modal = document.createElement('div');
            modal.style.position = 'fixed';
            modal.style.top = '0';
            modal.style.left = '0';
            modal.style.width = '100%';
            modal.style.height = '100%';
            modal.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
            modal.style.display = 'flex';
            modal.style.justifyContent = 'center';
            modal.style.alignItems = 'center';
            modal.style.zIndex = '9999';
            modal.style.cursor = 'pointer';

            // 创建放大的图片元素
            const largeImg = document.createElement('img');
            largeImg.src = this.src;
            largeImg.style.maxWidth = '90%';
            largeImg.style.maxHeight = '90%';
            largeImg.style.objectFit = 'contain';

            // 添加到弹窗
            modal.appendChild(largeImg);
            document.body.appendChild(modal);

            // 点击弹窗关闭
            modal.addEventListener('click', function() {
                document.body.removeChild(modal);
            });
        });
    });

    // 页面滚动时添加导航栏阴影效果（增强视觉体验）
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
        }
    });
});