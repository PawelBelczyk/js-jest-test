import {test, expect} from "@jest/globals";


import caesarCipher from  "./caesarCipher.js";
import { ceil } from "lodash";



test("return caesarCipher code", () => {
    expect(caesarCipher("abc", 1)).toBe("bcd");
});

test("wrap around the alphabet", () => {
    expect(caesarCipher("xyz",3)).toBe("abc");
});

test("preserves upper case letters", () => {
    expect(caesarCipher("Hello",3)).toBe("Khoor");
});



test("preserves punctuation", () => {
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

test("handles negative shifts", () => {
    expect(caesarCipher("abc",-3)).toBe("xyz");
});

test("handles large shifts", () => {
    expect(caesarCipher("abc",29)).toBe("def");
});