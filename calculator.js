import { stubString } from "lodash";



const calculator  = {
    add(a,b) {
        return b+a;
    },

    subtract(a,b) {
        return a-b
    },

    multi(a,b) {
        return a*b
    },

    divide(a,b) {
        return a/b
    },
}

export default calculator