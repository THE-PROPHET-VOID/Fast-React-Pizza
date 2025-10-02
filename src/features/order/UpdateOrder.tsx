import { useFetcher, type ActionFunctionArgs } from "react-router-dom";
import {
  updateOrder,
  type OrderResponse,
  type UpdateOrderData,
} from "../../services/apiRestaurant";
import Button from "../../ui/Button";
import { useEffect } from "react";

function UpdateOrder({ order }: { order: OrderResponse }) {
  const fetcher = useFetcher();
  useEffect(
    function () {
      if (!fetcher.data && fetcher.state === "idle")
        fetcher.load(`/order/${order.id}`);
    },
    [fetcher],
  );
  return (
    <fetcher.Form method="PATCH" className="text-right">
      <Button type="primary">Make priority</Button>
    </fetcher.Form>
  );
}

export default UpdateOrder;

export async function action({ params }: ActionFunctionArgs) {
  const data: UpdateOrderData = { priority: true };
  const orderId = params.orderId as string;
  await updateOrder(orderId, data);
  return null;
}
