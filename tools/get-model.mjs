import { installModel } from "../app/model-library.mjs";
import { fileURLToPath } from "node:url";

const ids = process.argv.slice(2);
if (!ids.length) throw new Error("Name the character to install, e.g. npm run model -- eve");
const root = fileURLToPath(new URL("../", import.meta.url));
for (const id of ids) console.log(await installModel(id, root, { preserve: true }));
