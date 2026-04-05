// 1-masala
// function isPalindrom(word){
//   let start = 0
//   let end = word.length - 1

//   while (start < end) {
//     if (word[start] !== word[end]) {
//       return false
//     }
//     start++
//     end--
//   }
//   return true
// }

// console.log(isPalindrom("level"));
// console.log(isPalindrom("apple"));

// 2-masala
// function myNums(num){
//   if (num === 0) return "0"
//     let nums = ""
//     while (num > 0) {
//       let remainder = num % 2
//       nums = remainder + nums
//       num = Math.floor(num/2)
//     }
//     return nums
//   }

//   console.log(myNums(7));

// 3-masala
// function swapElements(arr, index1, index2){
//   let temp = arr[index1]
//   arr[index1] = arr[index2]
//   arr[index2] = temp

//   return arr
// }

// console.log(swapElements([1, 22, 13, 4], 1, 2));

// 4-masala
// function letterFrecuency(str){
// let counts = {}

// for (let i = 0; i < str.length; i++) {
//   let char = str[i]

//   if (counts[char]) {
//     counts[char] += 1

//   }else {
//     counts[char] = 1
//   }
// }
// return counts
// }

// console.log(letterFrecuency("javascript"));

// 5-masala
// function isAnagram(str1, str2) {
//   if (str1.length !== str2.length) return false;

//   let counts = {};

//   for (let char of str1) {
//     counts[char] = (counts[char] || 0) + 1;
//   }

//   for (let char of str2) {
//     if (!counts[char]) return false;
//     counts[char] -= 1;
//   }

//   return true;
// }

// console.log(isAnagram("listen", "silent"));
// console.log(isAnagram("hello", "world"));

// 6-masala
// function longestUniqueSubstring(str){
//   let maxLen = 0
//   let start = 0
//   let charMap = {}

//   for (let end = 0; end < str.length; end++){
//     let char = str[end]

//     if (charMap[char] >= start) {
//       start = charMap[char] + 1
//     }
//     charMap[char] = end
//     let currentLen = end - start + 1

//     if (currentLen > maxLen) {
//       maxLen = currentLen
//     }
//   }
//   return maxLen
// }
// console.log(longestUniqueSubstring('abcabcbb'));
// console.log(longestUniqueSubstring('bbbbb'));

// 7-masala
// function maxSubArraySum(arr){
//   let currentMax = arr[0]
//   let globalMax = arr[0]

//   for (let i = 0; i < arr.length; i++) {
//    if (arr[i] > currentMax + arr[i]) {
//     currentMax = arr[i]
//    } else {
//     currentMax = currentMax + arr[i]
//    }
//     if (currentMax > globalMax) {
//       globalMax = currentMax
//     }
//   }
//   return globalMax
// }

// console.log(maxSubArraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]));

// 8-masala
// function findTwoSum(arr, target) {
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] + arr[j] === target) {
//         return [arr[i], arr[j]];
//       }
//     }
//   }
//   return null
// }

// console.log(findTwoSum([2, 7, 11, 15], 9));

// 9-masala
// function longestConsecutive(arr) {
//   let result = [];

//   for (let i = 0; i < 3; i++) {
//     if (arr[i] !== undefined) {
//       result[i] = arr[i];
//     }
//   }

//   return result.length + " (" + result + ")";
// }

// console.log(longestConsecutive([1, 4, 200, 2, 3]));

// 10-masala
// function sumPositivesAndNegatives(arr) {
//   let result = {
//     positiveSum: 0,
//     negativeSum: 0,
//   };
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i > 0]) {
//       result.positiveSum += arr[i];
//     } else if (arr[i] < 0) {
//       result.negativeSum += arr[i];
//     }
//   }
//   return result
// }
// console.log(sumPositivesAndNegatives([1, -2, 3, -4, 5]));

