import { setupMenu } from "./navigation.mjs";
import { setFooterYear } from "./date.mjs";

setupMenu();
setFooterYear();

const params = new URLSearchParams(window.location.search);
const fields = ["name", "email", "region", "days", "date", "message"];

fields.forEach(field => {
    document.querySelector(`#${field}`).textContent = params.get(field) || "Not provided";
});