

        (() => {
            const key = "fc_suu_dev_color_theme_v1";
            const root = document.documentElement;
            const media = window.matchMedia("(prefers-color-scheme: light)");
            let manual = null;
            try { const saved = localStorage.getItem(key); if (saved === "light" || saved === "dark") manual = saved; } catch (_) {}
            function apply(theme) {
                root.dataset.theme = theme;
                root.classList.toggle("dark", theme === "dark");
                const meta = document.querySelector('meta[name="theme-color"]');
                if (meta) meta.content = theme === "dark" ? "#0b1525" : "#f4f7fa";
                const light = theme === "light";
                const label = light ? "Бараан горим (Dark)" : "Цайвар горим (Day)";
                for (const id of ["themeToggle", "adminThemeToggle"]) {
                    const btn = document.getElementById(id);
                    if (!btn) continue;
                    btn.title = label;
                    btn.setAttribute("aria-label", label);
                    btn.setAttribute("aria-pressed", String(light));
                    btn.querySelector(".theme-icon").textContent = light ? "☾" : "☀";
                    btn.querySelector(".theme-label").textContent = light ? "Dark" : "Day";
                }
            }
            const preferred = () => manual || (media.matches ? "light" : "dark");
            apply(preferred());
            window.addEventListener("DOMContentLoaded", () => {
                apply(preferred());
                ["themeToggle", "adminThemeToggle"].forEach(id => document.getElementById(id)?.addEventListener("click", () => {
                    manual = root.dataset.theme === "light" ? "dark" : "light";
                    try { localStorage.setItem(key, manual); } catch (_) {}
                    apply(manual);
                    window.dispatchEvent(new CustomEvent("suu-theme-change",{detail:manual}));
                }));
            });
            const onSystem = () => { if (!manual) apply(preferred()); };
            if (media.addEventListener) media.addEventListener("change", onSystem);
            else if (media.addListener) media.addListener(onSystem);
        })();
