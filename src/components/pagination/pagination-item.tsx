import {
	Slot,
	component$,
	useComputed$,
	useConstant,
	useContext,
} from "@qwik.dev/core";
import { Render } from "../render/render";
import { paginationContextId } from "./pagination-context";

/** Individual page number button component */
export const PaginationItem = component$(() => {
	const context = useContext(paginationContextId);

	const index = useConstant(() => {
		const itemIndex = context.currItemIndex;
		context.currItemIndex++;
		return itemIndex;
	});

	const isVisible = useComputed$(() =>
		context.ellipsisSig.value.includes(index + 1),
	);

	if (!isVisible.value) {
		return;
	}

	return (
		<Render fallback="button">
			<Slot />
		</Render>
	);
});
