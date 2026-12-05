export function setFooterYear() {
    document.querySelector("#currentyear").textContent = new Date().getFullYear();
}