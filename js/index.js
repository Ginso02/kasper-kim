document.addEventListener('DOMContentLoaded', () => {
    const banner = document.querySelector('.banner-background');
    const bannerContent = document.querySelector('.banner-content');
    
    function handleScroll() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * 0.5; // 调整滚动速率
        
        // 背景上移和淡出效果
        banner.style.transform = `scale(1.1) translate3d(0, ${rate}px, 0)`;
        banner.style.opacity = Math.max(0.6 - (scrolled / 700), 0);
        
        // 内容上移和淡出效果
        bannerContent.style.transform = `translate3d(0, ${rate * 0.8}px, 0)`;
        bannerContent.style.opacity = Math.max(1 - (scrolled / 500), 0);
    }

    // 添加平滑滚动效果
    window.addEventListener('scroll', () => {
        requestAnimationFrame(handleScroll);
    });
});