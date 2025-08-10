import { $, type PropsOf, Slot, component$, useContext } from "@qwik.dev/core";
import { paginationContextId } from "./pagination-context";

/** Next page navigation button component */
export const PaginationNext = component$(
  ({ type, ...props }: PropsOf<"button"> & { isLast?: boolean }) => {
    const context = useContext(paginationContextId);

    const handleClick = $(() => {
      console.log("handleClick");
      // if (props.isLast) {
      //   selectedPageSig.value = totalPages;
      //   return;
      // }
      context.selectedPageSig.value = 2;
    });

    return (
      <button type="button" onClick$={handleClick}>
        <Slot />
      </button>
    );
  }
);
