/**
 * Median RMSSD (ms) with the 2nd and 98th percentiles, by age group and sex.
 *
 * Source: Tegegne BS, Man T, van Roon AM, Snieder H, Riese H. Reference values
 * of heart rate variability from 10-second resting electrocardiograms: the
 * Lifelines Cohort Study. European Journal of Preventive Cardiology, 2020,
 * Table 1. https://pmc.ncbi.nlm.nih.gov/articles/PMC7734556/
 *
 * Transcribed on 2026-11-29 from the article XML served by NCBI's E-utilities.
 * Every value is as printed in Table 1; nothing is interpolated. The table also
 * has 13 to 14 and 15 to 19 rows, left out here because the page covers adults.
 */
export interface HrvCell { n: number; median: number; p2: number; p98: number }
export interface HrvAgeGroup { label: string; lo: number; hi: number; women: HrvCell; men: HrvCell }

export const HRV_BY_AGE: HrvAgeGroup[] = [
  {
    "label": "20 to 24",
    "lo": 20,
    "hi": 24,
    "women": {
      "n": 3478,
      "median": 52.1,
      "p2": 11.3,
      "p98": 205.5
    },
    "men": {
      "n": 1653,
      "median": 47.6,
      "p2": 9.6,
      "p98": 174.0
    }
  },
  {
    "label": "25 to 29",
    "lo": 25,
    "hi": 29,
    "women": {
      "n": 5262,
      "median": 47.5,
      "p2": 11.5,
      "p98": 180.7
    },
    "men": {
      "n": 3454,
      "median": 42.3,
      "p2": 10.1,
      "p98": 172.7
    }
  },
  {
    "label": "30 to 34",
    "lo": 30,
    "hi": 34,
    "women": {
      "n": 5307,
      "median": 42.3,
      "p2": 11.5,
      "p98": 161.0
    },
    "men": {
      "n": 4058,
      "median": 36.9,
      "p2": 10.2,
      "p98": 140.8
    }
  },
  {
    "label": "35 to 39",
    "lo": 35,
    "hi": 39,
    "women": {
      "n": 6437,
      "median": 37.9,
      "p2": 10.8,
      "p98": 141.9
    },
    "men": {
      "n": 4456,
      "median": 32.8,
      "p2": 8.6,
      "p98": 123.8
    }
  },
  {
    "label": "40 to 44",
    "lo": 40,
    "hi": 44,
    "women": {
      "n": 8315,
      "median": 33.9,
      "p2": 9.7,
      "p98": 123.7
    },
    "men": {
      "n": 5507,
      "median": 29.0,
      "p2": 8.1,
      "p98": 105.5
    }
  },
  {
    "label": "45 to 49",
    "lo": 45,
    "hi": 49,
    "women": {
      "n": 8643,
      "median": 29.2,
      "p2": 8.3,
      "p98": 109.5
    },
    "men": {
      "n": 5947,
      "median": 26.0,
      "p2": 7.1,
      "p98": 95.5
    }
  },
  {
    "label": "50 to 54",
    "lo": 50,
    "hi": 54,
    "women": {
      "n": 4907,
      "median": 26.6,
      "p2": 7.5,
      "p98": 96.3
    },
    "men": {
      "n": 3396,
      "median": 23.7,
      "p2": 6.7,
      "p98": 87.5
    }
  },
  {
    "label": "55 to 59",
    "lo": 55,
    "hi": 59,
    "women": {
      "n": 2422,
      "median": 22.5,
      "p2": 6.7,
      "p98": 83.6
    },
    "men": {
      "n": 1650,
      "median": 21.0,
      "p2": 5.5,
      "p98": 89.5
    }
  },
  {
    "label": "60 to 64",
    "lo": 60,
    "hi": 64,
    "women": {
      "n": 1968,
      "median": 20.5,
      "p2": 5.5,
      "p98": 79.3
    },
    "men": {
      "n": 1342,
      "median": 19.1,
      "p2": 4.8,
      "p98": 86.6
    }
  },
  {
    "label": "65 to 69",
    "lo": 65,
    "hi": 69,
    "women": {
      "n": 1036,
      "median": 17.8,
      "p2": 5.0,
      "p98": 83.0
    },
    "men": {
      "n": 834,
      "median": 17.7,
      "p2": 4.87,
      "p98": 110.5
    }
  },
  {
    "label": "70 to 74",
    "lo": 70,
    "hi": 74,
    "women": {
      "n": 403,
      "median": 18.3,
      "p2": 5.0,
      "p98": 115.8
    },
    "men": {
      "n": 355,
      "median": 16.0,
      "p2": 4.7,
      "p98": 161.9
    }
  },
  {
    "label": "75 and over",
    "lo": 75,
    "hi": 120,
    "women": {
      "n": 172,
      "median": 16.1,
      "p2": 3.5,
      "p98": 106.2
    },
    "men": {
      "n": 140,
      "median": 14.9,
      "p2": 3.7,
      "p98": 130.3
    }
  }
];
