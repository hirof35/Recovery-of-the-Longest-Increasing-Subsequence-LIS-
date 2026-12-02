import * as fs from "fs";

function lowerBound(arr: number[], target: number): number {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (arr[mid] < target) {
      lo = mid + 1;
    } else {
      hi = mid;
    }
  }
  return lo;
}

function solveLIS(a: number[]): { length: number; sequence: number[] } {
  const n = a.length;
  if (n === 0) {
    return { length: 0, sequence: [] };
  }

  const dpTail: number[] = [];
  const tailIdx: number[] = [];
  const prevIdx: number[] = new Array<number>(n).fill(-1);

  for (let i = 0; i < n; i++) {
    const x = a[i];
    const pos = lowerBound(dpTail, x);

    dpTail[pos] = x;
    tailIdx[pos] = i;
    if (pos > 0) {
      prevIdx[i] = tailIdx[pos - 1];
    }
  }

  const length = dpTail.length;
  const sequence: number[] = [];
  let cur = tailIdx[length - 1];
  while (cur !== -1) {
    sequence.push(a[cur]);
    cur = prevIdx[cur];
  }
  sequence.reverse();

  return { length, sequence };
}

function main(): void {
  const input = fs.readFileSync(0, "utf8").trim();
  if (!input) return;

  const tokens = input.split(/\s+/).map(Number);
  const n = tokens[0];
  const a = tokens.slice(1, 1 + n);

  const { length, sequence } = solveLIS(a);
  console.log(length);
  console.log(sequence.join(" "));
}

main();
