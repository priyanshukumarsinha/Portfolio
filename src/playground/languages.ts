interface Example {
  name: string
  code: string
  values?: string
}

interface View {
  name: string
  options: string[]
  // these options are followed by the starting values, for example speed=80
  valueOptions?: string[]
}

export interface Language {
  id: string
  name: string
  summary: string
  credit?: string
  valuesHint?: string
  views: View[]
  examples: Example[]
}

export const languages: Language[] = [
  {
    id: 'schedlang',
    name: 'SchedLang',
    summary:
      'Describe tasks with a priority and a deadline. It works out when each one runs, by priority and by earliest deadline, and shows which ones are late.',
    views: [{ name: 'Schedule', options: [] }],
    examples: [
      {
        name: 'A missed deadline',
        code: `# Two repeating tasks on one processor.
# Which method meets every deadline?

task sensor {
    priority = 2;
    duration = 2;
    deadline = 5;
    period = 5;
}

task motor {
    priority = 1;
    duration = 4;
    deadline = 7;
    period = 7;
}
`,
      },
      {
        name: 'Robot',
        code: `# The camera starts a little later than the rest.

task motor {
    priority = 3;
    duration = 5;
    deadline = 20;
    period = 20;
}

task camera {
    priority = 2;
    duration = 10;
    deadline = 40;
    period = 40;
    start = 5;
}

task report {
    priority = 1;
    duration = 12;
    deadline = 80;
}
`,
      },
      {
        name: 'With a mistake',
        code: `task motor {
    priority = 3
    deadline = 20;
}
`,
      },
    ],
  },
  {
    id: 'autolang',
    name: 'AutoLang',
    summary:
      'Describe how a car reacts to its sensors. It checks the types first, then runs the program step by step and shows how each value changes.',
    credit: 'Built with Utkarsh Khare.',
    valuesHint: 'speed=80 brakePressed=true',
    views: [
      { name: 'Steps', options: ['-r'], valueOptions: ['-r'] },
      { name: 'Types', options: ['-t'] },
      { name: 'Syntax tree', options: ['-p'] },
      { name: 'Tokens', options: ['-s'] },
    ],
    examples: [
      {
        name: 'Brake',
        values: 'speed=80 brakePressed=true',
        code: `control brakeControl {
    float speed;
    bool brakePressed;
    bool warning;

    set warning false;
    if (brakePressed == true) {
        set speed (speed - 15.5);
        if (speed > 60) {
            set warning true;
        }
    }
}
`,
      },
      {
        name: 'Gears',
        values: 'speed=72.5 gear=4',
        code: `control gearControl {
    float speed;
    int gear;

    if (speed > 60) {
        set gear (gear + 1);
    }
    if (gear > 5) {
        set gear 5;
    }
}
`,
      },
      {
        name: 'With a mistake',
        code: `control gearControl {
    int gear;
    bool ready;

    set ready true;
    set gear (2 + 1.5);
    set gear ready;
}
`,
      },
    ],
  },
  {
    id: 'signallang',
    name: 'SignalLang',
    summary:
      'Write formulas. It turns them into simple steps, removes the ones that are not needed, and checks that the result stays the same.',
    valuesHint: 'signal1=2 temp=0.5',
    views: [
      { name: 'Before and after', options: [], valueOptions: ['--run'] },
      { name: 'Names', options: ['--symbols'] },
      { name: 'Tokens', options: ['--tokens'] },
    ],
    examples: [
      {
        name: 'Clean-up',
        values: 'signal1=2 temp=0.5',
        code: `result = signal1 * 3.14 + temp;
temp = result / 2.0 - signal1;
output = temp * temp;
deadVar = 1.0 * 2.0;
`,
      },
      {
        name: 'Average',
        values: 'left=1.5 right=2.5',
        code: `# Maths on plain numbers is worked out early
half = 1.0 / (1.0 + 1.0);
output = (left + right) * half;
`,
      },
      {
        name: 'With a mistake',
        code: `output = (signal1 + 2.0;
gain = * 3.0;
`,
      },
    ],
  },
  {
    id: 'sensorlang',
    name: 'SensorLang',
    summary:
      'Read a sensor, write a value, raise an alert. It turns the program into C++ that you can copy and compile.',
    views: [
      { name: 'C++', options: [] },
      { name: 'Tokens', options: ['--tokens'] },
    ],
    examples: [
      {
        name: 'Temperature',
        code: `# Temperature monitoring
read tempSensor
write output, 100
alert "Temperature high!"

# Another sensor
read humiditySensor
write output, 50
alert 2026-01-24T14:30:00
`,
      },
      {
        name: 'With mistakes',
        code: `# All mistakes are reported together
read
write output, high
alert 2026-02-30T10:00:00
alert "no closing quote
`,
      },
    ],
  },
]
