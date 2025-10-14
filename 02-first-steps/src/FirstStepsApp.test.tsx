import { afterEach, describe, expect, test, vi } from "vitest";
import { FirstStepsApp } from "./FirstStepsApp";
import { render, screen } from "@testing-library/react";

const mockItemCounter = vi.fn((_props: unknown) => {
  return <div data-testid="ItemCounter" />;
});

vi.mock("./shopping-cart/ItemCounter", () => ({
  ItemCounter: (props: unknown) => mockItemCounter(props),
}));

// vi.mock("./shopping-cart/ItemCounter", () => ({
//   ItemCounter: (props: unknown) => (
//   <div
//   data-testid="ItemCounter"
//   name={props.name}
//   quantity={props.quantity}
//   />
// ),
// }));

describe("FirstStepsApp", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });
  test("should match snapshot", () => {
    const { container } = render(<FirstStepsApp />);
    expect(container).toMatchSnapshot();
  });

  test("should render the correct number of ItemCounter components", () => {
    render(<FirstStepsApp />);

    const itemCounters = screen.getAllByTestId("ItemCounter");
    expect(itemCounters.length).toBe(4);
  });

  test("should render ItemCounter with correct props", () => {
    render(<FirstStepsApp />);

    expect(mockItemCounter).toHaveBeenCalledTimes(4);
    expect(mockItemCounter).toHaveBeenCalledWith({
      name: "camisetas",
      quantity: 0,
    });

    expect(mockItemCounter).toHaveBeenCalledWith({
      name: "play 5",
      quantity: 0,
    });

    expect(mockItemCounter).toHaveBeenCalledWith({
      name: "zapatos",
      quantity: 0,
    });

    expect(mockItemCounter).toHaveBeenCalledWith({
      name: "super mario",
      quantity: 0,
    });
  });
});
