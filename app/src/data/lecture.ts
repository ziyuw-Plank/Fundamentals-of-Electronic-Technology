import type { ChapterLecture } from './lectureTypes';
import analog1 from './lecture/analog1';
import analog2 from './lecture/analog2';
import analog3 from './lecture/analog3';
import analog4 from './lecture/analog4';
import analog5 from './lecture/analog5';
import analog6 from './lecture/analog6';
import analog7 from './lecture/analog7';
import analog8 from './lecture/analog8';
import analog9 from './lecture/analog9';
import analog10 from './lecture/analog10';
import analog11 from './lecture/analog11';
import digital1 from './lecture/digital1';
import digital2 from './lecture/digital2';
import digital3 from './lecture/digital3';
import digital4 from './lecture/digital4';
import digital5 from './lecture/digital5';
import digital6 from './lecture/digital6';
import digital7 from './lecture/digital7';
import digital8 from './lecture/digital8';
import digital9 from './lecture/digital9';
import digital10 from './lecture/digital10';

export const lectureByChapter: Record<string, ChapterLecture> = {
  'analog-1': analog1,
  'analog-2': analog2,
  'analog-3': analog3,
  'analog-4': analog4,
  'analog-5': analog5,
  'analog-6': analog6,
  'analog-7': analog7,
  'analog-8': analog8,
  'analog-9': analog9,
  'analog-10': analog10,
  'analog-11': analog11,
  'digital-1': digital1,
  'digital-2': digital2,
  'digital-3': digital3,
  'digital-4': digital4,
  'digital-5': digital5,
  'digital-6': digital6,
  'digital-7': digital7,
  'digital-8': digital8,
  'digital-9': digital9,
  'digital-10': digital10,
};
