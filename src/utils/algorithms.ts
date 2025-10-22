export type Algorithm = 'FIFO' | 'LRU' | 'Optimal';

export interface SimulationStep {
  page: number;
  frames: (number | null)[];
  isPageFault: boolean;
  replacedIndex?: number;
}

export interface SimulationResult {
  algorithm: Algorithm;
  steps: SimulationStep[];
  pageFaults: number;
  pageHits: number;
  hitRatio: number;
}

export function simulateFIFO(referenceString: number[], frameCount: number): SimulationResult {
  const frames: (number | null)[] = Array(frameCount).fill(null);
  const steps: SimulationStep[] = [];
  let pageFaults = 0;
  let pageHits = 0;
  let nextReplaceIndex = 0;

  referenceString.forEach((page) => {
    const pageExists = frames.includes(page);

    if (pageExists) {
      pageHits++;
      steps.push({
        page,
        frames: [...frames],
        isPageFault: false,
      });
    } else {
      pageFaults++;
      const emptyIndex = frames.indexOf(null);

      if (emptyIndex !== -1) {
        frames[emptyIndex] = page;
        steps.push({
          page,
          frames: [...frames],
          isPageFault: true,
          replacedIndex: emptyIndex,
        });
      } else {
        const replacedIndex = nextReplaceIndex;
        frames[replacedIndex] = page;
        nextReplaceIndex = (nextReplaceIndex + 1) % frameCount;
        steps.push({
          page,
          frames: [...frames],
          isPageFault: true,
          replacedIndex,
        });
      }
    }
  });

  return {
    algorithm: 'FIFO',
    steps,
    pageFaults,
    pageHits,
    hitRatio: pageHits / referenceString.length,
  };
}

export function simulateLRU(referenceString: number[], frameCount: number): SimulationResult {
  const frames: (number | null)[] = Array(frameCount).fill(null);
  const lastUsed: Map<number, number> = new Map();
  const steps: SimulationStep[] = [];
  let pageFaults = 0;
  let pageHits = 0;

  referenceString.forEach((page, time) => {
    const pageExists = frames.includes(page);

    if (pageExists) {
      pageHits++;
      lastUsed.set(page, time);
      steps.push({
        page,
        frames: [...frames],
        isPageFault: false,
      });
    } else {
      pageFaults++;
      const emptyIndex = frames.indexOf(null);

      if (emptyIndex !== -1) {
        frames[emptyIndex] = page;
        lastUsed.set(page, time);
        steps.push({
          page,
          frames: [...frames],
          isPageFault: true,
          replacedIndex: emptyIndex,
        });
      } else {
        let lruIndex = 0;
        let lruTime = Infinity;

        frames.forEach((frame, index) => {
          if (frame !== null) {
            const useTime = lastUsed.get(frame) ?? -1;
            if (useTime < lruTime) {
              lruTime = useTime;
              lruIndex = index;
            }
          }
        });

        frames[lruIndex] = page;
        lastUsed.set(page, time);
        steps.push({
          page,
          frames: [...frames],
          isPageFault: true,
          replacedIndex: lruIndex,
        });
      }
    }
  });

  return {
    algorithm: 'LRU',
    steps,
    pageFaults,
    pageHits,
    hitRatio: pageHits / referenceString.length,
  };
}

export function simulateOptimal(referenceString: number[], frameCount: number): SimulationResult {
  const frames: (number | null)[] = Array(frameCount).fill(null);
  const steps: SimulationStep[] = [];
  let pageFaults = 0;
  let pageHits = 0;

  referenceString.forEach((page, currentIndex) => {
    const pageExists = frames.includes(page);

    if (pageExists) {
      pageHits++;
      steps.push({
        page,
        frames: [...frames],
        isPageFault: false,
      });
    } else {
      pageFaults++;
      const emptyIndex = frames.indexOf(null);

      if (emptyIndex !== -1) {
        frames[emptyIndex] = page;
        steps.push({
          page,
          frames: [...frames],
          isPageFault: true,
          replacedIndex: emptyIndex,
        });
      } else {
        let farthestIndex = 0;
        let farthestDistance = -1;

        frames.forEach((frame, index) => {
          if (frame !== null) {
            const nextUse = referenceString.slice(currentIndex + 1).indexOf(frame);
            const distance = nextUse === -1 ? Infinity : nextUse;

            if (distance > farthestDistance) {
              farthestDistance = distance;
              farthestIndex = index;
            }
          }
        });

        frames[farthestIndex] = page;
        steps.push({
          page,
          frames: [...frames],
          isPageFault: true,
          replacedIndex: farthestIndex,
        });
      }
    }
  });

  return {
    algorithm: 'Optimal',
    steps,
    pageFaults,
    pageHits,
    hitRatio: pageHits / referenceString.length,
  };
}

export function runSimulation(
  algorithm: Algorithm,
  referenceString: number[],
  frameCount: number
): SimulationResult {
  switch (algorithm) {
    case 'FIFO':
      return simulateFIFO(referenceString, frameCount);
    case 'LRU':
      return simulateLRU(referenceString, frameCount);
    case 'Optimal':
      return simulateOptimal(referenceString, frameCount);
  }
}
