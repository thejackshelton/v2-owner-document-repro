import { type Signal, createContextId } from "@qwik.dev/core";

export const paginationContextId = createContextId<PaginationContext>(
  "qds-pagination-context"
);

export type PaginationContext = {
  selectedPageSig: Signal<number>;
  currItemIndex: number;
  ellipsisSig: Signal<(number | "...")[]>;
};
