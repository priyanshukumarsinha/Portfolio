// What the C++ program printed for each of them. Made by a script, not by hand
const OUTPUT = {
  missed: `2 task(s)
  sensor: priority 2, deadline 5, duration 2, every 5
  motor: priority 1, deadline 7, duration 4, every 7
The repeating tasks need 97.1% of the processor.

Highest priority first
  0-2  sensor #1
  2-5  motor #1
  5-7  sensor #2
  7-8  motor #1
  8-10  motor #2
  10-12  sensor #3
  12-14  motor #2
  14-15  motor #3
  15-17  sensor #4
  17-20  motor #3
  20-22  sensor #5
  22-25  motor #4
  25-27  sensor #6
  27-28  motor #4
  28-30  motor #5
  30-32  sensor #7
  32-34  motor #5
  sensor |##...##...##...##...##...##...##..|
  motor  |..###..###..###..###..###..###..##|
          0 to 34, each mark is 1
  LATE: motor #1 was due at 7 and finished at 8
  1 of 12 run(s) are late.

Earliest deadline first
  0-2  sensor #1
  2-6  motor #1
  6-8  sensor #2
  8-12  motor #2
  12-14  sensor #3
  14-15  motor #3
  15-17  sensor #4
  17-20  motor #3
  20-22  sensor #5
  22-26  motor #4
  26-28  sensor #6
  28-30  motor #5
  30-32  sensor #7
  32-34  motor #5
  sensor |##....##....##.##...##....##..##..|
  motor  |..####..####..#..###..####..##..##|
          0 to 34, each mark is 1
  Every deadline is met.
`,
  robot: `3 task(s)
  motor: priority 3, deadline 20, duration 5, every 20
  camera: priority 2, deadline 40, duration 10, every 40, from 5
  report: priority 1, deadline 80, duration 12
The repeating tasks need 50.0% of the processor.

Highest priority first
  0-5  motor #1
  5-15  camera #1
  15-20  report
  20-25  motor #2
  25-32  report
  40-45  motor #3
  45-55  camera #2
  60-65  motor #4
  80-85  motor #5
  motor  |###.......###.......###.......###.......###|
  camera |..######..............######...............|
  report |.......###..####...........................|
          0 to 85, each mark is 2
  Every deadline is met.

Earliest deadline first
  0-5  motor #1
  5-15  camera #1
  15-20  report
  20-25  motor #2
  25-32  report
  40-45  motor #3
  45-55  camera #2
  60-65  motor #4
  80-85  motor #5
  motor  |###.......###.......###.......###.......###|
  camera |..######..............######...............|
  report |.......###..####...........................|
          0 to 85, each mark is 2
  Every deadline is met.
`,
  gap: `3 task(s)
  a: priority 1, deadline 10, duration 3
  b: priority 2, deadline 4, duration 1, from 1
  c: priority 1, deadline 5, duration 1, from 8

Highest priority first
  0-1  a
  1-2  b
  2-4  a
  8-9  c
  a |#.##.....|
  b |.#.......|
  c |........#|
     0 to 9, each mark is 1
  Every deadline is met.

Earliest deadline first
  0-1  a
  1-2  b
  2-4  a
  8-9  c
  a |#.##.....|
  b |.#.......|
  c |........#|
     0 to 9, each mark is 1
  Every deadline is met.
`,
  much: `2 task(s)
  a: priority 2, deadline 4, duration 3, every 4
  b: priority 1, deadline 6, duration 3, every 6
The repeating tasks need 125.0% of the processor, which is more than there is.

Highest priority first
  0-3  a #1
  3-4  b #1
  4-7  a #2
  7-8  b #1
  8-11  a #3
  11-12  b #1
  12-15  b #2
  a |###.###.###....|
  b |...#...#...####|
     0 to 15, each mark is 1
  LATE: b #1 was due at 6 and finished at 12
  LATE: b #2 was due at 12 and finished at 15
  2 of 5 run(s) are late.

Earliest deadline first
  0-3  a #1
  3-6  b #1
  6-9  a #2
  9-12  a #3
  12-15  b #2
  a |###...######...|
  b |...###......###|
     0 to 15, each mark is 1
  LATE: a #2 was due at 8 and finished at 9
  LATE: b #2 was due at 12 and finished at 15
  2 of 5 run(s) are late.
`,
  mistake: `ERROR: Syntax error at line 3:5, expected ';' after property, got 'deadline'
`,
  videoFirst: `3 task(s)
  video: priority 3, deadline 20, duration 8, every 20
  sensors: priority 2, deadline 10, duration 2, every 10
  steering: priority 1, deadline 5, duration 2, every 10
The repeating tasks need 80.0% of the processor.

Highest priority first
  0-8  video #1
  8-10  sensors #1
  10-12  sensors #2
  12-14  steering #1
  14-16  steering #2
  video    |########........|
  sensors  |........####....|
  steering |............####|
            0 to 16, each mark is 1
  LATE: steering #1 was due at 5 and finished at 14
  LATE: steering #2 was due at 15 and finished at 16
  2 of 5 run(s) are late.

Earliest deadline first
  0-2  steering #1
  2-4  sensors #1
  4-10  video #1
  10-12  steering #2
  12-14  video #1
  14-16  sensors #2
  video    |....######..##..|
  sensors  |..##..........##|
  steering |##........##....|
            0 to 16, each mark is 1
  Every deadline is met.
`,
  steeringFirst: `3 task(s)
  video: priority 1, deadline 20, duration 8, every 20
  sensors: priority 2, deadline 10, duration 2, every 10
  steering: priority 3, deadline 5, duration 2, every 10
The repeating tasks need 80.0% of the processor.

Highest priority first
  0-2  steering #1
  2-4  sensors #1
  4-10  video #1
  10-12  steering #2
  12-14  sensors #2
  14-16  video #1
  video    |....######....##|
  sensors  |..##........##..|
  steering |##........##....|
            0 to 16, each mark is 1
  Every deadline is met.

Earliest deadline first
  0-2  steering #1
  2-4  sensors #1
  4-10  video #1
  10-12  steering #2
  12-14  sensors #2
  14-16  video #1
  video    |....######....##|
  sensors  |..##........##..|
  steering |##........##....|
            0 to 16, each mark is 1
  Every deadline is met.
`,
  watchToday: `3 task(s)
  heart: priority 4, deadline 5, duration 1, every 5
  screen: priority 3, deadline 10, duration 4, every 10
  gps: priority 1, deadline 20, duration 6, every 20
The repeating tasks need 90.0% of the processor.

Highest priority first
  0-1  heart #1
  1-5  screen #1
  5-6  heart #2
  6-10  gps #1
  10-11  heart #3
  11-15  screen #2
  15-16  heart #4
  16-18  gps #1
  heart  |#....#....#....#..|
  screen |.####......####...|
  gps    |......####......##|
          0 to 18, each mark is 1
  Every deadline is met.

Earliest deadline first
  0-1  heart #1
  1-5  screen #1
  5-6  heart #2
  6-10  gps #1
  10-11  heart #3
  11-15  screen #2
  15-16  heart #4
  16-18  gps #1
  heart  |#....#....#....#..|
  screen |.####......####...|
  gps    |......####......##|
          0 to 18, each mark is 1
  Every deadline is met.
`,
  watchMusic: `4 task(s)
  heart: priority 4, deadline 5, duration 1, every 5
  screen: priority 3, deadline 10, duration 4, every 10
  gps: priority 1, deadline 20, duration 6, every 20
  music: priority 2, deadline 10, duration 3, every 10
The repeating tasks need 120.0% of the processor, which is more than there is.

Highest priority first
  0-1  heart #1
  1-5  screen #1
  5-6  heart #2
  6-9  music #1
  9-10  gps #1
  10-11  heart #3
  11-15  screen #2
  15-16  heart #4
  16-19  music #2
  19-24  gps #1
  heart  |#....#....#....#........|
  screen |.####......####.........|
  gps    |.........#.........#####|
  music  |......###.......###.....|
          0 to 24, each mark is 1
  LATE: gps #1 was due at 20 and finished at 24
  1 of 9 run(s) are late.

Earliest deadline first
  0-1  heart #1
  1-5  screen #1
  5-6  heart #2
  6-9  music #1
  9-10  gps #1
  10-11  heart #3
  11-15  screen #2
  15-16  heart #4
  16-19  music #2
  19-24  gps #1
  heart  |#....#....#....#........|
  screen |.####......####.........|
  gps    |.........#.........#####|
  music  |......###.......###.....|
          0 to 24, each mark is 1
  LATE: gps #1 was due at 20 and finished at 24
  1 of 9 run(s) are late.
`,
  fastChip: `2 task(s)
  sensor: priority 2, deadline 5, duration 1, every 5
  motor: priority 1, deadline 7, duration 2, every 7
The repeating tasks need 48.6% of the processor.

Highest priority first
  0-1  sensor #1
  1-3  motor #1
  5-6  sensor #2
  7-9  motor #2
  10-11  sensor #3
  14-15  motor #3
  15-16  sensor #4
  16-17  motor #3
  20-21  sensor #5
  21-23  motor #4
  25-26  sensor #6
  28-30  motor #5
  30-31  sensor #7
  sensor |#....#....#....#....#....#....#|
  motor  |.##....##.....#.#....##.....##.|
          0 to 31, each mark is 1
  Every deadline is met.

Earliest deadline first
  0-1  sensor #1
  1-3  motor #1
  5-6  sensor #2
  7-9  motor #2
  10-11  sensor #3
  14-15  motor #3
  15-16  sensor #4
  16-17  motor #3
  20-21  sensor #5
  21-23  motor #4
  25-26  sensor #6
  28-30  motor #5
  30-31  sensor #7
  sensor |#....#....#....#....#....#....#|
  motor  |.##....##.....#.#....##.....##.|
          0 to 31, each mark is 1
  Every deadline is met.
`,
  slowChip: `2 task(s)
  sensor: priority 2, deadline 5, duration 2, every 5
  motor: priority 1, deadline 7, duration 4, every 7
The repeating tasks need 97.1% of the processor.

Highest priority first
  0-2  sensor #1
  2-5  motor #1
  5-7  sensor #2
  7-8  motor #1
  8-10  motor #2
  10-12  sensor #3
  12-14  motor #2
  14-15  motor #3
  15-17  sensor #4
  17-20  motor #3
  20-22  sensor #5
  22-25  motor #4
  25-27  sensor #6
  27-28  motor #4
  28-30  motor #5
  30-32  sensor #7
  32-34  motor #5
  sensor |##...##...##...##...##...##...##..|
  motor  |..###..###..###..###..###..###..##|
          0 to 34, each mark is 1
  LATE: motor #1 was due at 7 and finished at 8
  1 of 12 run(s) are late.

Earliest deadline first
  0-2  sensor #1
  2-6  motor #1
  6-8  sensor #2
  8-12  motor #2
  12-14  sensor #3
  14-15  motor #3
  15-17  sensor #4
  17-20  motor #3
  20-22  sensor #5
  22-26  motor #4
  26-28  sensor #6
  28-30  motor #5
  30-32  sensor #7
  32-34  motor #5
  sensor |##....##....##.##...##....##..##..|
  motor  |..####..####..#..###..####..##..##|
          0 to 34, each mark is 1
  Every deadline is met.
`,
  pattern: `2 task(s)
  x: priority 1, deadline 2, duration 1, every 2
  y: priority 1, deadline 3, duration 1, every 3
The repeating tasks need 83.3% of the processor.

Highest priority first
  0-1  x #1
  1-2  y #1
  2-3  x #2
  3-4  y #2
  4-5  x #3
  x |#.#.#|
  y |.#.#.|
     0 to 5, each mark is 1
  Every deadline is met.

Earliest deadline first
  0-1  x #1
  1-2  y #1
  2-3  x #2
  3-4  y #2
  4-5  x #3
  x |#.#.#|
  y |.#.#.|
     0 to 5, each mark is 1
  Every deadline is met.
`,
};
