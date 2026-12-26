// توليد مفاتيح إشعارات الخلفية (VAPID) — شغّله مرة واحدة على جهازك:
//   node generate-vapid.js
// ثم الصق القيم الثلاث في متغيرات Render فقط، ولا تحطها في GitHub أبداً.
import { generateKeyPairSync } from "node:crypto";

const { publicKey, privateKey } = generateKeyPairSync("ec", { namedCurve: "prime256v1" });
const jwk = publicKey.export({ format: "jwk" });
const x = Buffer.from(jwk.x, "base64url");
const y = Buffer.from(jwk.y, "base64url");
const publicRaw = Buffer.concat([Buffer.from([0x04]), x, y]);
const b64url = (buf) => buf.toString("base64").replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
const privateDer = privateKey.export({ format: "der", type: "pkcs8" });

console.log("الصق هذي في Render ← Environment:");
console.log("VAPID_PUBLIC_KEY=" + b64url(publicRaw));
console.log("VAPID_PRIVATE_KEY=" + b64url(privateDer));
console.log("VAPID_SUBJECT=mailto:your-email@example.com");
console.log("");
console.log("تنبيه: VAPID_PRIVATE_KEY سر — لا يروح GitHub ولا ينتشر. غيّر الإيميل لإيميلك.");
