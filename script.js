// 主要JavaScript功能

// 等待DOM完全加载后执行
document.addEventListener('DOMContentLoaded', function() {
    // 移动端菜单功能
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function() {
            // 切换移动端菜单的显示状态
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // 添加页面滚动效果
    addScrollAnimations();
    
    // 如果在首页，添加倒计时功能
    if (window.location.pathname === '/' || window.location.pathname.includes('index.html')) {
        initializeCountdown();
    }
});

// 添加滚动动画
function addScrollAnimations() {
    // 获取所有需要添加动画的元素
    const animatedElements = document.querySelectorAll('.hero-section, section');
    
    // 创建IntersectionObserver来监测元素是否进入视口
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // 当元素进入视口时添加动画类
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in');
                // 添加后不再观察，提高性能
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 }); // 只要10%的元素可见就触发
    
    // 开始观察所有动画元素
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// 初始化倒计时功能(用于首页)
function initializeCountdown() {
    // 这里我们假设有一个倒计时元素，但在当前HTML中并未定义
    // 可以在后续迭代中添加倒计时元素
    const countdownElement = document.getElementById('countdown-timer');
    
    if (!countdownElement) {
        return; // 无倒计时元素则退出
    }
    
    // 设置目标日期：下一个庆祝活动或新赛季开始的虚构时间
    // 这里设为从现在开始的1个月
    const targetDate = new Date();
    targetDate.setMonth(targetDate.getMonth() + 1);
    
    // 更新倒计时
    function updateCountdown() {
        const currentDate = new Date();
        const difference = targetDate - currentDate;
        
        // 如果已过期，显示特殊消息
        if (difference < 0) {
            countdownElement.innerHTML = "庆祝活动已开始！";
            return;
        }
        
        // 计算剩余时间
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        
        // 更新显示
        countdownElement.innerHTML = `
            <div class="flex justify-center space-x-4">
                <div class="text-center">
                    <div class="text-3xl font-bold text-golden">${days}</div>
                    <div class="text-sm text-ivory-white">天</div>
                </div>
                <div class="text-center">
                    <div class="text-3xl font-bold text-golden">${hours}</div>
                    <div class="text-sm text-ivory-white">时</div>
                </div>
                <div class="text-center">
                    <div class="text-3xl font-bold text-golden">${minutes}</div>
                    <div class="text-sm text-ivory-white">分</div>
                </div>
                <div class="text-center">
                    <div class="text-3xl font-bold text-golden">${seconds}</div>
                    <div class="text-sm text-ivory-white">秒</div>
                </div>
            </div>
            <div class="mt-2 text-center text-ivory-white">距离全国庆祝活动</div>
        `;
    }
    
    // 立即更新一次
    updateCountdown();
    
    // 每秒更新一次
    setInterval(updateCountdown, 1000);
}
