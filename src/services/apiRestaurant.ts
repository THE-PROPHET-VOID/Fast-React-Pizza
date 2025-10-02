const API_URL = "https://react-fast-pizza-api.jonas.io/api";

export interface MenuItems {
  id: number;
  name: string;
  unitPrice: number;
  imageUrl: string;
  ingredients: string[];
  soldOut: boolean;
}

export interface CartItems {
  id?: string;
  addIngredients?: string[];
  removeIngredients?: string[];
  pizzaId: number;
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface OrderData {
  customer: string;
  phone: string;
  address: string;
  priority: boolean;
  cart: CartItems[];
  position?: string;
}
// API response
export interface OrderResponse extends OrderData {
  status: "delivered" | "pending" | "canceled" | string;
  data: OrderData;
  id: string;
  estimatedDelivery: string; // ISO date string
  orderPrice: number;
  priorityPrice: number;
}

export interface UpdateOrderData {
  priority?: boolean;
  cart?: CartItems[];
}

export async function getMenu(): Promise<MenuItems[]> {
  const res = await fetch(`${API_URL}/menu`);

  // fetch won't throw error on 400 errors (e.g. when URL is wrong),
  // so we need to do it manually. This will then go into the catch block, where the message is set
  if (!res.ok) throw Error("Failed getting menu");

  const { data } = (await res.json()) as { data: MenuItems[] };
  return data;
}

export async function getOrder(id: string | number | undefined) {
  const res = await fetch(`${API_URL}/order/${id}`);
  if (!res.ok) throw Error(`Couldn't find order #${id}`);

  const { data }: { data: OrderResponse } = await res.json();
  return data;
}

export async function createOrder(newOrder: OrderData) {
  try {
    const res = await fetch(`${API_URL}/order`, {
      method: "POST",
      body: JSON.stringify(newOrder),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) throw Error();
    const { data }: { data: OrderResponse } = await res.json();
    return data;
  } catch {
    throw Error("Failed creating your order");
  }
}

export async function updateOrder(id: string, updateObj: UpdateOrderData) {
  try {
    const res = await fetch(`${API_URL}/order/${id}`, {
      method: "PATCH",
      body: JSON.stringify(updateObj),
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) throw Error();
    // We don't need the data, so we don't return anything
  } catch (err) {
    throw Error("Failed updating your order");
  }
}
