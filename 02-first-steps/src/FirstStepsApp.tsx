import { ItemCounter } from "./shopping-cart/ItemCounter";

interface ItemInCart {
  productName: string;
  quantity: number;
}

const ItemInCart: ItemInCart[] = [
  { productName: "camisetas", quantity: 0 },
  { productName: "play 5", quantity: 0 },
  { productName: "zapatos", quantity: 0 },
  { productName: "super mario", quantity: 0 },
];

export function FirstStepsApp() {
  return (
    <>
      <h1 data-testid="h1">Carrito de compras</h1>

      {ItemInCart.map(({ productName, quantity }) => (
        <ItemCounter key={productName} name={productName} quantity={quantity} />
      ))}
      {/*<ItemCounter name="camisetas" quantity={1} />
      <ItemCounter name="play 5" quantity={2} />
      <ItemCounter name="zapatos" quantity={3} />
      <ItemCounter name="super mario" quantity={3} />*/}
    </>
  );
}
