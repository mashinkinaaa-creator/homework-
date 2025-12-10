function containsChar(str, char) {
    for (let i = 0; i < str.length; i++) {
        if (str[i] === char) {
            return true;
        }
    }
    return false;
}

function reverse(str) {
    let result = '';
    for (let i = str.length - 1; i >= 0; i--) {
        result += str[i];
    }
    return result;
}



function wordsToRegister(str) {
    let result = '';
    for (let i = 0; i < str.length; i++) {
        if (i % 2 === 0) {
            result += str[i].toLowerCase();
        } else {
            result += str[i].toUpperCase();
        }
    }
    return result;
}


function sumOfDigitsInString(str) {
    let sum = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        if (!isNaN(parseInt(char))) {
            sum += parseInt(char);
        }
    }
    return sum;
}

function checkChars(str, targetChar, replacementChar) {
    if (!str.includes(targetChar)) {
        return 'Error';
    }
    
    let result = '';
    for (let i = 0; i < str.length; i++) {
        if (str[i] === targetChar) {
            result += replacementChar;
        } else {
            result += str[i];
        }
    }
    return result;
}