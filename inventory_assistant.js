// inventory_assistant.js

// ✅ Step 1: Create and Initialize Variables
let itemName = "USB-C Cable";
let unitCost = 3.25;
let currentStock = 120;
let reorderLevel = 50;         // reorder threshold
let targetStock = 200;         // desired inventory level
let weeklyDemand = 30;         // average sales per week
let supplierLeadTimeWeeks = 3; // delivery lead time in weeks

// ✅ Step 2: Calculate Inventory Metrics
let weeksOfCover = weeklyDemand > 0 ? currentStock / weeklyDemand : Infinity;
let stockDeficit = Math.max(0, targetStock - currentStock);
let reorderQuantity = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks) 
    ? Math.ceil(stockDeficit) 
    : 0;
let estimatedReorderCost = reorderQuantity * unitCost;
let reorderNow = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks);

// ✅ Step 3: Print to Console
console.log("Item Name:", itemName);
console.log("Weeks of Cover:", weeksOfCover.toFixed(2));
console.log("Reorder Now?:", reorderNow);
console.log("Recommended Reorder Quantity:", reorderQuantity);
console.log("Estimated Cost: $" + estimatedReorderCost.toFixed(2));
