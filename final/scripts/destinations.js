import { setupMenu } from "./navigation.mjs";
import { setFooterYear } from "./date.mjs";
import { loadDestinations, setupEvents } from "./destinations.mjs";

setupMenu();
setFooterYear();
setupEvents();
loadDestinations();