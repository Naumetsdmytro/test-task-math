function findMissing(nums, min = 1, max = nums[nums.length - 1]) {
  const missing = [];

  if (nums[0] > min) {
    for (let n = min; n < nums[0]; n++) missing.push(n);
  }

  for (let i = 0; i < nums.length - 1 && missing.length < 2; i++) {
    for (let n = nums[i] + 1; n < nums[i + 1]; n++) missing.push(n);
  }

  if (nums[nums.length - 1] < max) {
    for (let n = nums[nums.length - 1] + 1; n <= max; n++) missing.push(n);
  }

  return missing;
}

console.log(findMissing([1, 4, 5, 6, 7, 8, 9, 10]));
console.log(findMissing([2, 3, 4, 5, 6, 8, 9, 10], 1, 10));
console.log(findMissing([1, 2, 3, 4, 5, 6, 7, 9], 1, 10));