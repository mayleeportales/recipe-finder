export function setFooterDates() {
    const year = document.getElementById("current-year");
    const modified = document.getElementById("last-modified");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    if (modified) {
        modified.textContent = document.lastModified;
    }
}

export function getParam(param) {
    const params = new URLSearchParams(window.location.search);
    
    return params.get(param);
}

export function getLocalStorage(key) {
    return JSON.parse(localStorage.getItem(key));
}

export function setLocalStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Opens and closes the hamburger menu on small screens
export function setupMenu() {
    const button = document.getElementById("menu-ham");
    const nav = document.getElementById("main-nav");

    if (!button || !nav) {
        return
    } 

    button.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        button.textContent = isOpen ? "✕" : "☰";
        button.setAttribute("aria-expanded", isOpen);
        button.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });
}