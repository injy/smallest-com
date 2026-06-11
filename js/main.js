/**
 * 最小的 .com 域名 — 展示网站脚本
 */

document.addEventListener("DOMContentLoaded", () => {
    // ===== 复制 Punycode 到剪贴板 =====
    const copyBtn = document.getElementById("copyBtn");
    const copyToast = document.getElementById("copyToast");

    if (copyBtn && copyToast) {
        let toastTimer = null;

        copyBtn.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText("་.com");

                // 显示 toast
                copyToast.classList.add("show");

                // 清除之前的定时器
                if (toastTimer) clearTimeout(toastTimer);

                // 2秒后隐藏
                toastTimer = setTimeout(() => {
                    copyToast.classList.remove("show");
                }, 2000);
            } catch {
                // fallback: 传统复制方式
                const textarea = document.createElement("textarea");
                textarea.value = "་.com";
                textarea.style.position = "fixed";
                textarea.style.opacity = "0";
                document.body.appendChild(textarea);
                textarea.select();
                try {
                    document.execCommand("copy");
                    copyToast.classList.add("show");
                    if (toastTimer) clearTimeout(toastTimer);
                    toastTimer = setTimeout(() => {
                        copyToast.classList.remove("show");
                    }, 2000);
                } catch {
                    // 复制失败，静默处理
                }
                document.body.removeChild(textarea);
            }
        });
    }

    // ===== 域名显示字体大小调整 =====
    const domainChar = document.getElementById("domainChar");
    const fontDownBtn = document.getElementById("fontDownBtn");
    const fontUpBtn = document.getElementById("fontUpBtn");
    const fontSlider = document.getElementById("fontSlider");
    const MIN_SIZE = 1;
    const MAX_SIZE = 200;
    const STEP = 2;

    function getCurrentFontSize() {
        if (!domainChar) return 12;
        const size = parseFloat(window.getComputedStyle(domainChar).fontSize);
        return isNaN(size) ? 12 : size;
    }

    function setFontSize(px) {
        if (!domainChar) return;
        const clamped = Math.max(MIN_SIZE, Math.min(MAX_SIZE, px));
        domainChar.style.fontSize = clamped + "px";
        if (fontSlider) fontSlider.value = clamped;
    }

    // 滑块同步
    if (fontSlider && domainChar) {
        fontSlider.addEventListener("input", () => {
            domainChar.style.fontSize = fontSlider.value + "px";
        });
    }

    if (fontDownBtn && domainChar) {
        fontDownBtn.addEventListener("click", () => {
            setFontSize(getCurrentFontSize() - STEP);
        });
    }

    if (fontUpBtn && domainChar) {
        fontUpBtn.addEventListener("click", () => {
            setFontSize(getCurrentFontSize() + STEP);
        });
    }

});
