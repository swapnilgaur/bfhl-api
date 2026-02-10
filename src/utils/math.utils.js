/**
 * Math utilities for BFHL API: fibonacci, prime filter, LCM, HCF
 */

/**
 * Check if a number is prime
 * @param {number} n - Integer to check
 * @returns {boolean}
 */
function isPrime(n) {
  if (n < 2) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

/**
 * Generate Fibonacci series up to n terms (1-based count)
 * @param {number} n - Positive integer (number of terms)
 * @returns {number[]} - Fibonacci array [0, 1, 1, 2, 3, ...]
 */
function fibonacci(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];
  const arr = [0, 1];
  for (let i = 2; i < n; i++) {
    arr.push(arr[i - 1] + arr[i - 2]);
  }
  return arr;
}

/**
 * Filter array to only prime numbers
 * @param {number[]} arr - Array of integers
 * @returns {number[]} - Array containing only primes from input
 */
function primesFromArray(arr) {
  return arr.filter((x) => Number.isInteger(x) && isPrime(x));
}

/**
 * GCD (Euclidean algorithm)
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

/**
 * LCM of two numbers
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function lcmTwo(a, b) {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a * b) / gcd(a, b);
}

/**
 * LCM of an array of integers
 * @param {number[]} arr - Non-empty array of integers
 * @returns {number}
 */
function lcm(arr) {
  if (arr.length === 0) return 0;
  let result = Math.abs(arr[0]);
  for (let i = 1; i < arr.length; i++) {
    result = lcmTwo(result, Math.abs(arr[i]));
  }
  return result;
}

/**
 * HCF (GCD) of an array of integers
 * @param {number[]} arr - Non-empty array of integers
 * @returns {number}
 */
function hcf(arr) {
  if (arr.length === 0) return 0;
  let result = Math.abs(arr[0]);
  for (let i = 1; i < arr.length; i++) {
    result = gcd(result, Math.abs(arr[i]));
  }
  return result;
}

module.exports = {
  isPrime,
  fibonacci,
  primesFromArray,
  lcm,
  hcf,
  gcd,
};
