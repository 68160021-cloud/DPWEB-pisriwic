document.addEventListener("DOMContentLoaded", function () {
	const form = document.getElementById("calc-form");
	const leftInput = document.getElementById("left");
	const rightInput = document.getElementById("right");
	const operatorSelect = document.getElementById("operator");

	function isPositiveInteger(value) {
		return /^\d+$/.test(value.trim());
	}

	form.addEventListener("submit", function (event) {
		event.preventDefault();

		const leftRaw = leftInput.value;
		const rightRaw = rightInput.value;
		const op = operatorSelect.value;

		if (!isPositiveInteger(leftRaw) || !isPositiveInteger(rightRaw)) {
			alert("Error :(");
			return;
		}

		const a = Number(leftRaw.trim());
		const b = Number(rightRaw.trim());

		if ((op === "/" || op === "%") && b === 0) {
			alert("It's over 9000!");
			return;
		}

		let result;
		switch (op) {
			case "+":
				result = a + b;
				break;
			case "-":
				result = a - b;
				break;
			case "*":
				result = a * b;
				break;
			case "/":
				result = a / b;
				break;
			case "%":
				result = a % b;
				break;
			default:
				alert("Error :(");
				return;
		}

		console.log(result);
		alert(result);
	});

	setInterval(function () {
		alert("Please, use me...");
	}, 30000);
});
