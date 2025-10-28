// Task 1
console.log("Task 1")
const dailyOrders = ["Pepperoni", "Margherita", "Hawaiian", "Pepperoni", "BBQ Chicken", "Pepperoni", "Hawaiian"];

function mostPopularPizza(orders) {
    const counts = {};
    let topPizza = null;
    let topCount = 0;

    for (let i = 0; i < orders.length; i++) {
        const pizza = orders[i];
        const newCount = (counts[pizza] || 0) + 1;
        counts[pizza] = newCount;

        if (newCount > topCount) {
            topCount = newCount;
            topPizza = pizza;
        }
    }
    return { pizza: topPizza, count: topCount };
}

const pop = mostPopularPizza(dailyOrders);
console.log(`Most popular Pizza: ${pop.pizza} (${pop.count} orders)`);

// Task 2
console.log("\nTask 2")
let groupA = ["Liam", "Sofia", "Noah"];
let groupB = ["Emma", "Lucas", "Olivia"];

function interleaveGroups(groupA, groupB) {
    const out = [];
    const maxLength = groupA.length > groupB.length ? groupA : groupB.length;

    for (let i = 0; i < maxLength; i++) {
        if (i < groupA.length) {
            out.push(groupA[i]);
        }
        if (i < groupB.length) {
            out.push(groupA[i]);
        }
        return out;
    }
}

console.log("Workshop interleaved:", interleaveGroups(groupA, groupB));

// Task 3
console.log("\nTask 3")
let temperatures = [14, 17, 21, 19, 22, 18, 20];

function dailyChanges(temps) {
    const diffs = [];
    for (let i = 1; i < temps.length; i++) {
        diffs.push(temps[i] - temps[i - 1]);
    }
    return diffs;
}

console.log(" Daily weather changes:", dailyChanges(temperatures));

// Task 4
console.log("\nTask 4")
let gear = [
  { name: "Longsword", weight: 12 },
  { name: "Steel Shield", weight: 5 },
  { name: "Healing Potion", weight: 3 },
  { name: "Candle", weight: 1 },
  { name: "Rope Coil", weight: 5 },
  { name: "Crossbow", weight: 9 },
  { name: "Spell Tome", weight: 8 },
  { name: "Traveller's Cloak", weight: 4 },
  { name: "Mana Crystal", weight: 6 },
  { name: "Rations Pack", weight: 10 },
  { name: "Compass of True North", weight: 2 },
  { name: "Golden Chalice", weight: 7 },
  { name: "Dragon Scale Fragment", weight: 11 },
  { name: "Lantern", weight: 5 },
  { name: "Bag of Coins", weight: 8 },
];

function bestItems(items, capacity) {
  const numberOfItems = items.length;
  let bestMask = 0;
  let bestWeight = 0;
  let bestCount = 0;

  const totalMasks = 1 << numberOfItems;
  for (let mask = 0; mask < totalMasks; mask++) {
    let weight = 0;
    let count = 0;

    for (let i = 0; i < numberOfItems; i++) {
      if ((mask & (1 << i)) !== 0) {
        weight += items[i].weight;
        count += 1;
      }
    }

    if (weight <= capacity) {
      
      const better = (weight > bestWeight) || (weight === bestWeight && count > bestCount);
      if (better) {
        bestWeight = weight;
        bestCount = count;
        bestMask = mask;
      }
    }
  }


  const chosen = [];
  for (let i = 0; i < numberOfItems; i++) {
    if ((bestMask & (1 << i)) !== 0) chosen.push(items[i]);
  }

  return { items: chosen, totalWeight: bestWeight };
}


const result = bestItems(gear, 40);
console.log("Total weight:", result.totalWeight);
console.log("Items:");
for (let i = 0; i < result.items.length; i++) {
  console.log("-", result.items[i].name, `(${result.items[i].weight}kg)`);
}
