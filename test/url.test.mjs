import { test } from "node:test";
import assert from "node:assert/strict";
import { normalizeUrl } from "../dist/commands.js";

test("normalizeUrl: local and private hosts get http, the rest https", () => {
  const cases = {
    "localhost:3000": "http://localhost:3000",
    "app.localhost/x": "http://app.localhost/x",
    "127.0.0.1:8080": "http://127.0.0.1:8080",
    "[::1]:5173": "http://[::1]:5173",
    "0.0.0.0:3000": "http://0.0.0.0:3000",
    "10.0.0.5": "http://10.0.0.5",
    "192.168.1.10:8080/path": "http://192.168.1.10:8080/path",
    "172.16.0.1": "http://172.16.0.1",
    "172.31.255.255:80": "http://172.31.255.255:80",
    "github.com": "https://github.com",
    "172.32.0.1": "https://172.32.0.1",
    "10.example.com": "https://10.example.com",
    "127.example.com": "https://127.example.com",
    "localhost.example.com": "https://localhost.example.com",
    "http://192.168.1.10": "http://192.168.1.10",
    "https://localhost": "https://localhost",
    "about:blank": "about:blank",
  };
  for (const [input, want] of Object.entries(cases)) assert.equal(normalizeUrl(input), want, input);
});
