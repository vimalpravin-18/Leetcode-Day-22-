function myAtoi(s) {
    s = s.trim(); // 1. Remove leading/trailing spaces
    if (!s) return 0;

    let i = 0;
    let sign = 1;
    let result = 0;

    if (s[i] === '-' || s[i] === '+') {
        sign = s[i] === '-' ? -1 : 1;
        i++;
    }

    while (i < s.length && s[i] >= '0' && s[i] <= '9') {
        result = result * 10 + (s[i].charCodeAt(0) - '0'.charCodeAt(0));
        
        // Clamp to 32-bit signed int range
        if (sign * result < -(2 ** 31)) return -(2 ** 31);
        if (sign * result > 2 ** 31 - 1) return 2 ** 31 - 1;

        i++;
    }

    return sign * result;
}

// Example Usage:
console.log(myAtoi("42"));             // 42
console.log(myAtoi("   -42"));         // -42
console.log(myAtoi("4193 with words"));// 4193
console.log(myAtoi("words and 987"));  // 0
console.log(myAtoi("-91283472332"));   // -2147483648 (clamped)
