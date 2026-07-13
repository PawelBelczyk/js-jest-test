 

function caesarCipher(text, shift) {
    shift = shift % 26;

    return text
    .split("")
    .map((char) => {
        const code = char.charCodeAt();

        if(code >= 65 && code <= 90) {
            return String.fromCharCode(
                ((code-65 + shift+26) %26) +65
            );
        }
        if (code >= 97 && code <= 122) {
            return String.fromCharCode(
                ((code - 97 + shift +26) %26) +97
            );
        }
        return char;
    })
    .join("");
}

export default caesarCipher;