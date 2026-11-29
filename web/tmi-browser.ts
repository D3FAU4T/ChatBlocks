import tmi from "tmi.js";

(globalThis as { tmi?: typeof tmi }).tmi = tmi;
