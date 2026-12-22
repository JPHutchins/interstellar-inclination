export const activateTabs = (): void => {
	document.querySelectorAll(".tabbed-code-container").forEach((container) => {
		const buttons = [...container.querySelectorAll(".tab-button")];
		const panes = [...container.querySelectorAll(".tab-pane")];
		buttons.forEach((button, index) => {
			button.addEventListener("click", () => {
				select(buttons, index);
				select(panes, index);
			});
		});
	});
};

const select = (elements: readonly Element[], selected: number): void => {
	elements.forEach((element, index) => {
		element.classList.toggle("active", index === selected);
	});
};
