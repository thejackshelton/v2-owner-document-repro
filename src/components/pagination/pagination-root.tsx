import {
  type PropsOf,
  Slot,
  component$,
  useComputed$,
  useContextProvider,
  useSignal
} from "@qwik.dev/core";
import { type PaginationContext, paginationContextId } from "./pagination-context";
import { getPaginationItems } from "./utils";
export type PublicPaginationRootProps = PropsOf<"div"> & {
  /** The total number of pages to display */
  totalPages: number;
  /** The initial page number to display when component loads */
  currentPage?: number;
};

/** Root pagination container component that provides context and handles page management */
export const PaginationRoot = component$((props: PublicPaginationRootProps) => {
  const { totalPages, currentPage } = props;
  const selectedPageSig = useSignal(currentPage ?? 1);
  const ellipsisSig = useComputed$(() =>
    getPaginationItems(totalPages, selectedPageSig.value, 1)
  );
  const currItemIndex = 0;

  const context: PaginationContext = {
    selectedPageSig,
    ellipsisSig,
    currItemIndex
  };

  useContextProvider(paginationContextId, context);
  return (
    <div>
      <Slot />
    </div>
  );
});
