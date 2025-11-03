🧩 SDE Assignment - November 2025
📘 Problem Statement

Implement a Node.js module that merges discontinuous time ranges within a given threshold.

Function Signature
/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */
const mergeTimeRanges = (ranges, threshold) => {
  // Implementation
}

🧠 Approach

Sort all ranges by their start time.

Iterate through the sorted list:

If the next range starts before or within the threshold of the current range’s end, merge them.

Otherwise, push the current merged range to the result and start a new one.

Return the merged list of non-overlapping ranges.

This ensures all time ranges that are close (within threshold milliseconds) are merged efficiently.

🧪 Example

Input:

const ranges = [
  [0, 1000],
  [2000, 3000],
  [3100, 4000],
  [8000, 9000]
];
const threshold = 200;


Output:

[[0, 1000], [2000, 4000], [8000, 9000]]

▶️ How to Run

Open the project folder in VS Code.

Run the following in the terminal:

node index.js


The output will appear in your console.

📁 File Structure
SDE Assignment - Nov 2025/
├── index.js          # Test runner (runs the module with example input)
├── my-module.js      # Implementation of mergeTimeRanges()
├── package.json      # Basic Node.js config (no external libraries)

⚙️ Dependencies

No external libraries are used.
Only built-in Node.js features are required.

👤 Author

Cherry Garg
November 2025
