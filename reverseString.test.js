import {test, expect} from "@jest/globals";


import reverseString from  "./reverseString.js";


test ("reverse", () => {
    expect(reverseString("hello")).toBe("olleh")
})