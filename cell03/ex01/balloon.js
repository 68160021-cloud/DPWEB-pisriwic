document.addEventListener("DOMContentLoaded", function () {
	const balloon = document.getElementById("balloon");
	const colors = ["red", "green", "blue"];
	const minSize = 200;
	const maxSize = 420;

	let size = minSize;
	let colorIndex = 0;

	function render() {
		balloon.style.width = size + "px";
		balloon.style.height = size + "px";
		balloon.style.backgroundColor = colors[colorIndex];
	}

	balloon.addEventListener("click", function () {
		size += 10;
		colorIndex = (colorIndex + 1) % colors.length;
		if (size > maxSize) {
			size = minSize;
		}
		render();
	});

	balloon.addEventListener("mouseleave", function () {
		size = Math.max(minSize, size - 5);
		colorIndex = (colorIndex - 1 + colors.length) % colors.length;
		render();
	});

	render();
});
