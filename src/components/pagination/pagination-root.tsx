import {
  type JSXChildren,
  type PropsOf,
  type QRL,
  type Signal,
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
  /** Reactive value that can be controlled via signal. Sets the current active page number */
  "bind:page"?: Signal<number | 1>;
  /** Event handler for page change events */
  onPageChange$?: QRL<(page: number) => void>;
  /** Whether the pagination component is disabled */
  disabled?: boolean;
  /** Array of page numbers to display */
  pages: number[];
  /** Custom element to display for ellipsis */
  ellipsis?: JSXChildren;
  /** Number of siblings to show on each side of current page */
  siblingCount?: number;
};

/** Root pagination container component that provides context and handles page management */
export const PaginationRoot = component$((props: PublicPaginationRootProps) => {
  const { totalPages, currentPage, siblingCount } = props;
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
