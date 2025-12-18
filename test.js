// 测试智慧城市大屏的核心 JavaScript 功能

// 模拟数据结构测试
const testData = {
    population: 1256,
    vehicles: 389,
    environment: 87,
    energy: 5432
};

console.log('测试数据结构:', testData);

// 数字动画函数测试
function animateNumberTest(start, end, duration) {
    const startTime = Date.now();
    const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.floor(start + (end - start) * progress);
        console.log(`动画进度: ${Math.round(progress * 100)}%, 当前值: ${current}`);
        if (progress >= 1) {
            clearInterval(interval);
            console.log('动画完成');
        }
    }, 100);
}

console.log('开始数字动画测试:');
animateNumberTest(0, 1000, 2000);

// 数据刷新函数测试
function refreshDataTest() {
    const newData = {
        population: Math.floor(testData.population * (0.995 + Math.random() * 0.01)),
        vehicles: Math.floor(testData.vehicles * (0.995 + Math.random() * 0.01)),
        environment: Math.floor(testData.environment * (0.98 + Math.random() * 0.04)),
        energy: Math.floor(testData.energy * (0.99 + Math.random() * 0.02))
    };
    console.log('数据刷新测试:', newData);
    return newData;
}

// 3秒后测试数据刷新
setTimeout(() => {
    testData = refreshDataTest();
}, 3000);

console.log('所有测试已启动，请查看控制台输出...');
