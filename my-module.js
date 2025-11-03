/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  // We have sorted the ranges by their start time
  const sorted = ranges.sort((a, b) => a[0] - b[0]);

  // Initialized the merged array with the first range
  const merged = [sorted[0]];

  // Loop through remaining ranges and merge if needed
  for (let i = 1; i < sorted.length; i++) {
    const last = merged[merged.length - 1];
    const current = sorted[i];

    // If current range overlaps or is within threshold gap of the last one
    if (current[0] <= last[1] + threshold) {
      // Merge them by extending the end
      last[1] = Math.max(last[1], current[1]);
    } else {
      // Otherwise, push as new separate range
      merged.push(current);
    }
  }

  //Return sorted, merged, non-overlapping ranges
  return merged;
};

module.exports = {
  mergeTimeRanges
};
