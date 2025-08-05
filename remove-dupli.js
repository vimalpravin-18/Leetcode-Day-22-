function removeDuplicates(nums) {
    if (nums.length === 0) return 0;

    let i = 0; // Slow pointer

    for (let j = 1; j < nums.length; j++) {
        if (nums[j] !== nums[i]) {
            i++;
            nums[i] = nums[j]; // Place the unique element next in line
        }
    }

    return i + 1; // Because i is index (0-based)
}

// ✅ Example
let nums = [0,0,1,1,1,2,2,3,3,4];
let length = removeDuplicates(nums);
console.log(length);           // Output: 5
console.log(nums.slice(0, length)); // Output: [0,1,2,3,4]
