//your JS code here. If required.
function secondHighest(arr) {
  if (arr.length < 2) return -Infinity;

  // Remove duplicates
  let unique = [...new Set(arr)];

  if (unique.length < 2) return -Infinity;

  // Sort in descending order
  unique.sort((a, b) => b - a);

  return unique[1]; // second highest
}

// Examples
console.log(secondHighest([5, 1, 2, 3, 4]));    // 4
console.log(secondHighest([-1, -2, -3, -4]));   // -2
console.log(secondHighest([]));                 // -Infinity
console.log(secondHighest([1]));                // -Infinity
console.log(secondHighest([1, 1, 1]));          // -Infinity