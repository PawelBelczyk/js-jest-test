
import {test, expect} from "@jest/globals";



import analyzeArray from "./analyzeArray.js";

test ("returns average, max, min and length of the array", () => {
    const result = analyzeArray([1, 8, 3, 4, 2, 6]);

    expect(result).toEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6,
    });
});