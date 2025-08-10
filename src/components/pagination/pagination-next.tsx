import { $,  Slot, component$, useContext } from "@qwik.dev/core";
import { paginationContextId } from "./pagination-context";

/** Next page navigation button component */
export const PaginationNext = component$(
  () => {
    const context = useContext(paginationContextId);

    const handleClick = $(() => {
      console.log("click handler executed");
      context.selectedPageSig.value = 2;
    });

    return (
      <button type="button" onClick$={handleClick}>
        <Slot />
      </button>
    );
  }
);
