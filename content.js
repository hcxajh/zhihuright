// 定义需要隐藏的元素选择器 - 包含更多可能的选择器
const HIDE_SELECTORS = [
    '.SideBar',
    '#sideBar',
    '.Question-sideColumn',
    '.Question-sideColumn > div',
    '.pc-article-answer-big-img',
    '.Question-side',
    '.Question-sideColumnWrapper',
    '.Pc-sideColumn',
    '.Layout-sideColumn',
    '.SideBar-root',
    '.SideBar-container',
    '.Pc-article-side'
];

// 定义需要调整宽度的元素选择器和新宽度 - 包含更多可能的选择器
const RESIZE_SELECTORS = [
    '.Topstory-mainColumn',
    '.Question-mainColumn',
    '.Question-main',
    '.Pc-main',
    '.Question-layout',
    '.Layout-main',
    '.App-main',
    '.Pc-article-main',
    '.Topstory-root',
    '.Question-root'
];

// 注入CSS样式
function injectCSS() {
    // 确保DOM加载完成
    if (!document.head) {
        // 如果head不存在，等待DOMContentLoaded事件
        document.addEventListener('DOMContentLoaded', injectCSS);
        return;
    }
    
    // 创建样式字符串
    const css = `
        /* 隐藏右侧栏相关元素 */
        .SideBar,
        #sideBar,
        .Question-sideColumn,
        .Question-sideColumn > div,
        .pc-article-answer-big-img,
        .pc-article-answer-text-chain,
        .Question-side,
        .Question-sideColumnWrapper,
        .Pc-sideColumn,
        .Layout-sideColumn,
        .SideBar-root,
        .SideBar-container,
        .Pc-article-side,
        [class*="side"][class*="column"],
        [class*="Side"][class*="Bar"],
        [class*="article-answer-text-chain"],
        [data-za-detail-view-path-module="RightSideBar"],
        .Post-Row-Content-right,
        [class*="Post-Row-Content-right"] {
            display: none !important;
            visibility: hidden !important;
            width: 0 !important;
            height: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            opacity: 0 !important;
        }
        
        /* 调整主内容区域宽度 */
        .Pc-main,
        .Question-layout,
        .Layout-main,
        .App-main,
        .Pc-article-main,
        .Topstory-root,
        .Question-root {
            width: 100% !important;
            max-width: 800px !important;
            margin-left: auto !important;
            margin-right: auto !important;
        }
        
        /* 重置Topstory-mainColumn的max-width属性 */
        .Topstory-mainColumn {
            width: 100% !important;
            max-width: initial !important;
            margin-left: auto !important;
            margin-right: auto !important;
        }
        
        /* 重置Question-main的max-width和padding属性 */
        .Question-main {
            width: 100% !important;
            max-width: initial !important;
            padding: initial !important;
            margin-left: auto !important;
            margin-right: auto !important;
        }
        
        /* 重置Question-mainColumn的max-width属性 */
        .Question-mainColumn {
            width: 100% !important;
            max-width: initial !important;
            margin-left: auto !important;
            margin-right: auto !important;
        }
        
        /* 重置QuestionHeader的min-width属性 */
        .QuestionHeader {
            min-width: initial !important;
        }
        
        /* 确保页面布局居中 */
        .Layout-main,
        .App-main,
        .Question-layout,
        .Pc-container {
            justify-content: center !important;
            max-width: 1000px !important;
            margin-left: auto !important;
            margin-right: auto !important;
        }
        
        /* 调整问题详情页布局 */
        .Question-root {
            display: flex !important;
            justify-content: center !important;
        }
        
        /* 调整首页布局 */
        .Topstory-root {
            display: flex !important;
            justify-content: center !important;
        }
        
        /* 确保内容区域占满可用空间 */
        .Question-mainColumn,
        .Topstory-mainColumn {
            flex: 1 1 auto !important;
        }
        
        /* 移除问题标题区域的左侧内边距 */
        .QuestionHeader-content {
            padding-left: 0 !important;
        }
        
        /* 重置问题标题底部区域的padding和width属性 */
        .QuestionHeader-footer-inner {
            padding: initial !important;
            width: initial !important;
        }
    `;
    
    // 创建style标签并注入CSS
    const style = document.createElement('style');
    style.textContent = css;
    style.id = 'zhihu-hide-sidebar-css';
    
    // 移除旧的style标签（如果存在）
    const oldStyle = document.getElementById('zhihu-hide-sidebar-css');
    if (oldStyle) {
        oldStyle.remove();
    }
    
    // 将新的style标签添加到head
    document.head.appendChild(style);
}

// 执行所有样式调整
function applyStyles() {
    injectCSS();
}

// 初始化样式
applyStyles();

// 创建MutationObserver来监听DOM变化
const observer = new MutationObserver((mutations) => {
    mutations.forEach(mutation => {
        // 当节点添加或属性改变时重新应用样式
        if (mutation.type === 'childList' || mutation.type === 'attributes') {
            applyStyles();
        }
    });
});

// 配置观察选项
const observerOptions = {
    childList: true,
    attributes: true,
    subtree: true,
    attributeFilter: ['class', 'style']
};

// 确保DOM加载完成后再开始观察
function startObserving() {
    if (document.body) {
        observer.observe(document.body, observerOptions);
    } else {
        // 如果body不存在，等待DOMContentLoaded事件后再执行
        document.addEventListener('DOMContentLoaded', startObserving);
    }
}

// 开始观察文档
startObserving();

// 页面加载完成后再次应用样式
window.addEventListener('load', applyStyles);

// 监听页面切换（知乎使用SPA路由）
window.addEventListener('popstate', applyStyles);

// 监听可能的动态加载事件
window.addEventListener('scroll', applyStyles);
