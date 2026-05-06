const ageInput = document.querySelector('#age');
const incomeInput = document.querySelector('#income');
const goalInput = document.querySelector('#goal');
const guardianInput = document.querySelector('#guardian');
const runButton = document.querySelector('#runAgent');

const pathBadge = document.querySelector('#pathBadge');
const confidence = document.querySelector('#confidence');
const resultTitle = document.querySelector('#resultTitle');
const resultCopy = document.querySelector('#resultCopy');
const needsAmt = document.querySelector('#needsAmt');
const wantsAmt = document.querySelector('#wantsAmt');
const saveAmt = document.querySelector('#saveAmt');
const productList = document.querySelector('#productList');
const heroScore = document.querySelector('#heroScore');

const moneyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0
});

const goalCopy = {
  college: 'college move-in costs, books, application fees, and first-semester essentials',
  emergency: 'a starter emergency fund so one surprise expense does not derail your month',
  car: 'your first car fund, including insurance, gas, and maintenance buffer',
  credit: 'credit readiness, score literacy, and responsible borrowing awareness',
  move: 'a future move-out fund for rent deposits, utilities, and starter furniture'
};

function createBullet(text) {
  const li = document.createElement('li');
  li.textContent = text;
  return li;
}

function updatePlan() {
  const age = Number(ageInput.value);
  const income = Math.max(0, Number(incomeInput.value || 0));
  const goal = goalInput.value;
  const hasGuardian = guardianInput.checked;

  const essentials = Math.round(income * 0.5);
  const flexible = Math.round(income * 0.3);
  const savings = Math.round(income * 0.2);

  needsAmt.textContent = moneyFormatter.format(essentials);
  wantsAmt.textContent = moneyFormatter.format(flexible);
  saveAmt.textContent = moneyFormatter.format(savings);

  productList.innerHTML = '';

  let score = 72;

  if (age < 18) {
    pathBadge.textContent = 'Teen Starter Path';
    confidence.textContent = hasGuardian ? 'Smart fit: 94%' : 'Needs guardian: 71%';
    resultTitle.textContent = 'Start safely with parent-supported banking.';
    resultCopy.textContent = `FLEX recommends using every paycheck to build confidence: spend with limits, save ${moneyFormatter.format(savings)} toward ${goalCopy[goal]}, and involve a parent/guardian for account setup.`;

    productList.append(
      createBullet('Chase High School Checking℠ for teen banking with a parent/guardian co-owner.'),
      createBullet('Chase Mobile® for balance checks, debit visibility, and everyday money tracking.'),
      createBullet('Chase Autosave to move a preset amount into savings after income arrives.'),
      createBullet('Credit basics only — FLEX does not push credit products to minors.')
    );
    score = hasGuardian ? 84 : 66;
  } else {
    pathBadge.textContent = 'Young Adult Builder Path';
    confidence.textContent = 'Smart fit: 91%';
    resultTitle.textContent = 'Move from earning money to managing money.';
    resultCopy.textContent = `FLEX recommends a low-friction checking setup, automated savings of ${moneyFormatter.format(savings)}, and credit education to support ${goalCopy[goal]}.`;

    productList.append(
      createBullet('Chase Secure Banking℠ for simple everyday checking and direct deposit.'),
      createBullet('Chase Autosave to make your savings goal automatic.'),
      createBullet('Chase Credit Journey® to understand credit score factors and build readiness.'),
      createBullet('Spending and Budgeting tools in Chase Mobile® to keep lifestyle costs visible.')
    );
    score = goal === 'credit' ? 88 : 81;
  }

  if (income >= 1000) score += 6;
  if (savings >= 150) score += 5;
  heroScore.textContent = Math.min(score, 97);
}

runButton.addEventListener('click', updatePlan);
ageInput.addEventListener('change', updatePlan);
incomeInput.addEventListener('input', updatePlan);
goalInput.addEventListener('change', updatePlan);
guardianInput.addEventListener('change', updatePlan);

updatePlan();
