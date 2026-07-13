import {test, expect} from "@jest/globals";
import capitalize from "./capitalize.js";

test ("capitalize", () => {
    expect(capitalize("hello")).toBe("Hello");
});


