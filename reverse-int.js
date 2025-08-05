function reverse(x) {
    const isNegative = x < 0;
    const reversed = parseInt(Math.abs(x).toString().split('').reverse().join(''));
    
    const result = isNegative ? -reversed : reversed;
    
    // 32-bit signed integer overflow check
    if (result < -(2 ** 31) || result > 2 ** 31 - 1) {
        return 0;
    }

    return result;
}

// Example
console.log(reverse(123));     // 321
console.log(reverse(-456));    // -654
console.log(reverse(1534236469)); // 0 (overflow)
