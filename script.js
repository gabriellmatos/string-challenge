const strArr = ['1,000,000,000.12', '100,000.12', '100.12', '100.1', '100,99.12'];

console.log(stringChallenge(strArr));

function stringChallenge(strArr) {
	const newArray = [];

	strArr.forEach((item) => {
		const re = new RegExp('^(?:\\d{1,3}(?:,\\d{3})+|\\d+)\\.\\d{2,6}$');
		newArray.push(re.test(item));
	});

	return newArray;
}
