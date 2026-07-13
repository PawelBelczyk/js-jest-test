import {test, expect} from "@jest/globals";

import calculator from "./calculator.js";
import { subtract } from "lodash";





test("adds two numbers",() => {
    expect(calculator.add(2,2)).toBe(4);
});


test("minus two numbers",() => {
    expect(calculator.subtract(3,1)).toBe(2);
});


test("multi 2",() => {
    expect(calculator.multi(2,3)).toBe(6);
});

test("divide2",() => {
    expect(calculator.divide(10,5)).toBe(2);
});
