document.addEventListener("DOMContentLoaded", function () {
	const btn = document.getElementById("color-btn");

	btn.addEventListener("click", function () {
		const r = Math.floor(Math.random() * 256);
		const g = Math.floor(Math.random() * 256);
		const b = Math.floor(Math.random() * 256);
		document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
	});
});
