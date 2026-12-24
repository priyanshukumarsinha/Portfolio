// Reads a sum one symbol at a time. Each function below handles one level, from the
// weakest link (+ and −) to the strongest (a number or a bracket), so × is done before +.

const inDegrees = (work) => (angle) => {
  const answer = work((angle * Math.PI) / 180);
  return Math.abs(answer) < 1e-15 ? 0 : answer; // sin 180 is 0, not 0.000000000000000122
};

const FUNCTIONS = {
  sin: inDegrees(Math.sin),
  cos: inDegrees(Math.cos),
  tan: (angle) => {
    if (Math.abs(angle % 180) === 90) throw new Error("tan has no value at this angle");
    return inDegrees(Math.tan)(angle);
  },
  log: Math.log10,
  ln: Math.log,
  "√": Math.sqrt,
};

const split = (text) => {
  const plain = text.replace(/[×x]/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/\s+/g, " ").trim();
  const symbols = plain.match(/\d+(?:\.\d*)?(?:e[+-]?\d+)?|\.\d+|[a-z]+|[-+*/^%()√π]/gi) ?? [];
  if (symbols.join("") !== plain.replace(/ /g, "")) throw new Error("This sum has a symbol I do not know");
  return symbols;
};

export const calculate = (text) => {
  const symbols = split(text);
  let at = 0;
  const next = () => symbols[at];
  const take = (symbol) => next() === symbol && ++at > 0;

  const sum = () => {
    let value = product();
    while (true) {
      if (take("+")) value += product();
      else if (take("-")) value -= product();
      else return value;
    }
  };

  const product = () => {
    let value = signed();
    while (true) {
      if (take("*")) value *= signed();
      else if (take("/")) {
        const by = signed();
        if (by === 0) throw new Error("Cannot divide by zero");
        value /= by;
      } else if (next() !== undefined && /^[(√πa-z]/i.test(next())) value *= power(); // 2(3) and 2π
      else return value;
    }
  };

  // The minus in −3^2 belongs to the result, so it is −9
  const signed = () => (take("-") ? -signed() : take("+") ? signed() : power());

  const power = () => {
    let value = single();
    while (take("%")) value /= 100;
    return take("^") ? value ** signed() : value; // 2^3^2 is 2^(3^2)
  };

  const single = () => {
    const symbol = symbols[at++];
    if (symbol === undefined) throw new Error("The sum is not finished");
    if (symbol === "(") {
      const value = sum();
      if (!take(")") && next() !== undefined) throw new Error("A bracket is missing"); // one at the very end may be left out
      return value;
    }
    if (symbol === "π" || symbol === "pi") return Math.PI;
    if (Object.hasOwn(FUNCTIONS, symbol)) return FUNCTIONS[symbol](single());
    if (/^[\d.]/.test(symbol)) return Number(symbol);
    throw new Error("The sum is not finished");
  };

  const answer = sum();
  if (at < symbols.length) throw new Error("Something is missing between two numbers");
  if (!Number.isFinite(answer)) throw new Error("This has no answer I can show");
  return answer;
};

// 0.1 + 0.2 shows as 0.3
export const showNumber = (number) => String(Number(number.toPrecision(12)));
