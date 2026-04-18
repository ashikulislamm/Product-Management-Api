import crypto from "crypto";

export const hashName = (name) => {
  return crypto.createHash("md5").update(name).digest("hex").slice(0, 6);
};