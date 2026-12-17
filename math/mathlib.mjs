// Math library
// inspired by https://math4devs.com/
// https://math4devs.com/JavaScript/Matrix.js

export function div(a, b) {
  return a / b;
}

export function add(a, b) {
  return a + b;
}

export function sub(a, b) {
  return a - b;
}

export function mul(a, b) {
  return a * b;
}

export function sqrt(a) {
  return Math.sqrt(a);
}

export function nroot(a, n) {
  return Math.pow(a, 1 / n);
}

export function pow(a, b) {
  return a ** b;
}

export function percent(a, b) {
  return a * b / 100;
}

export function abs(a) {
  return Math.abs(a);
}

export function lt(a, b) {
  return a < b;
}

export function lte(a, b) {
  return a <= b;
}

export function gt(a, b) {
  return a > b;
}

export function gte(a, b) {
  return a >= b;
}

export function eq(a, b) {
  return a == b;
}

export function neq(a, b) {
  return a != b;
}

export function ident(a, b) {
  return a === b;
}

export function prop(a, b, x, y) {
  return a / b == x / y;
}

export function invprop(a, b, x, y) {
  return a / b == y / x;
}

export function sum(a, l, u) {
  let sum = 0;
  for (let i = l; i <= u; i++) {
    sum += a[i];
  }
  return sum;
}

export function prod(a, l, u) {
  let prod = 1;
  for (let i = l; i <= u; i++) {
    prod *= a[i];
  }
  return prod;
}

// TODO: check
export function integral(f, a, b, n) {
  const dx = (b - a) / n;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += f(a + i * dx);
  }
  return dx * sum;
}

export function derivative(f, x, dx) {
  return (f(x + dx) - f(x)) / dx;
}

export function limit(f, x, dx) {
  return f(x + dx);
}

export function factorial(n) {
  if (n == 0) {
    return 1;
  }
  return n * factorial(n - 1);
}

export function fibonacci(n) {
  if (n <= 1) {
    return n;
  }
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// greatest common divisor
export function gcd(a, b) {
  if (b == 0) {
    return a;
  }
  return gcd(b, a % b);
}

// least common multiple
export function lcm(a, b) {
  return a * b / gcd(a, b);
}

export function isprime(n) {
  if (n <= 1) {
    return false;
  }
  for (let i = 2; i <= sqrt(n); i++) {
    if (n % i == 0) {
      return false;
    }
  }
  return true;
}

export function primefactors(n) {
  const _factors = [];
  for (let i = 2; i <= n; i++) {
    while (n % i == 0) {
      _factors.push(i);
      n /= i;
    }
  }
  return _factors;
}

export function factors(n) {
  const _factors = [];
  for (let i = 1; i <= n; i++) {
    if (n % i == 0) {
      _factors.push(i);
    }
  }
  return _factors;
}

export function iseven(n) {
  return n % 2 == 0;
}

export function isodd(n) {
  return n % 2 != 0;
}

export function isint(n) {
  return n % 1 == 0;
}

export function isfloat(n) {
  return n % 1 != 0;
}

// Probability

export function mean(x) {
  return Math.mean(x);
}

export function odds(p) {
  return p / (1 - p);
}

export function log_odds(p) {
  return Math.log(odds(p));
}

export function sigma(p) {
  return Math.sqrt(p * (1 - p));
}

export function variance(p) {
  return sigma(p) ** 2;
}

export function stddev(p) {
  return sigma(p);
}

// Scaler
export function linear_scaler(x, min, max) {
  // when to use:
  // - bounds don't change
  // - few outliers, not too extreme
  // - uniform distribution
  return (x - min) / (max - min);
}

export function z_score(x, mu, stddev) {
  // when to use:
  // - works on normal or lightly skewed distributions
  return (x - mu) / stddev;
}

export function standard_scaler(x, mu, stddev) {
  // same as z_score
  return z_score(x, mu, stddev);
}

export function log_scaler(x) {
  // when to use:
  // - right skewed or power law distribution
  return Math.log(x);
}

export function clip_scaler(x, min, max) {
  // x > max -> max
  // x < min -> min
  return Math.max(min, Math.min(x, max));
}

// Activation functions
export function sigmoid(x) {
  return 1 / (1 + Math.exp(-x));
}

export function tanh(x) {
  return Math.tanh(x);
}

export function relu(x) {
  return Math.max(0, x);
}
