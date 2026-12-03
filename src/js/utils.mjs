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