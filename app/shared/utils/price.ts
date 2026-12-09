export function calculatePrice(price: number, discount: number) {
  return price - (price * discount) / 100
}
