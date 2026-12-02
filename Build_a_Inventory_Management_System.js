/*
In this lab, you will build an inventory management program that will allow you to add, update, find and remove products from the inventory. 
You will use an array of objects to represent your inventory, where each object will have name and quantity as the keys.
*/

let inventory = [];

function findProductIndex(productName) {
  const targetName = productName.toLowerCase();
  const productNames = [];

  for (const product of inventory) {
    productNames.push(product.name);
  }

  let idx = -1;
  if (productNames.includes(targetName)) {
    idx = productNames.indexOf(targetName);
  }

  return idx;
}

function addProduct(product) {
  const normalizedName = product.name.toLowerCase();
  const idx = findProductIndex(normalizedName);

  if (idx !== -1) {
    inventory[idx].quantity += product.quantity;
    console.log(`${normalizedName} quantity updated`);
  } else {
    inventory.push({
      name: normalizedName,
      quantity: product.quantity,
    });
    console.log(`${normalizedName} added to inventory`);
  }
}

function removeProduct(name, quantity) {
  const targetName = name.toLowerCase();
  const idx = findProductIndex(targetName);

  if (idx === -1) {
    console.log(`${targetName} not found`);
    return;
  }

  const item = inventory[idx];

  if (item.quantity < quantity) {
    console.log(`Not enough ${targetName} available, remaining pieces: ${item.quantity}`);
    return;
  }

  item.quantity -= quantity;

  if (item.quantity === 0) {
    inventory.splice(idx, 1);
  } else {
    console.log(`Remaining ${item.name} pieces: ${item.quantity}`);
  }
}
