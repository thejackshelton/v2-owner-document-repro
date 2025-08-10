import { component$ } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { Pagination } from "~/components/pagination";

export default component$(() => {
	return (
		<Pagination.Root totalPages={10} currentPage={5}>
			<Pagination.Item>1</Pagination.Item>
			<Pagination.Item>2</Pagination.Item>
			<Pagination.Next>Next</Pagination.Next>
		</Pagination.Root>
	);
});

export const head: DocumentHead = {
	title: "Welcome to Qwik",
	meta: [
		{
			name: "description",
			content: "Qwik site description",
		},
	],
};
