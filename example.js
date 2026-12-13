const user = await getUser(1);
const orders = await getOrders(user.id);
const items = await getItems(orders[0].id);
console.log(items);