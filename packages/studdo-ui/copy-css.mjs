import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

mkdirSync("dist", { recursive: true });

const tokens = readFileSync("src/tokens.css", "utf8");
const styles = readFileSync("src/styles.css", "utf8");

// tokens.css continua existindo sozinho: o exports map oferece "@studdo/ui/tokens.css"
writeFileSync("dist/tokens.css", tokens);

// styles.css sai ACHATADO — sem @import. Consumidores que recebem só este
// arquivo (o runtime do agente de design é um deles) precisam dos tokens dentro.
const flat = styles.replace(/^@import\s+["']\.\/tokens\.css["'];\s*\n?/m, "");
writeFileSync("dist/styles.css", tokens + "\n" + flat);

console.log("css: tokens.css + styles.css (achatado) em dist/");
