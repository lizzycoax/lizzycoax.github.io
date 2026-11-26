ord = (num, seq) =>
(
	(arr =>
	(
		(x =>
		(
			base2.some((x, i) => i >= 11 && x)
			? seq && !x ? num : `ω<sup>${x}</sup>${!seq ? `` : `[${num}]`}`
			: (
				!seq ? x : arr.every(x => !x) ? `${x}${num}`
				: !base2[8] ? `${x} × ${num}` : `${x} + ${num}`
			)
		)
		)(arr.map((x, i) =>
		(
			x && ("ω" + (i == 0 ? "" : `<sup>${i + 1}</sup>`)
				+ (x == 1 ? "" : x))
		)
		).filter(x => x).reverse().join(" + ")
		+ (
			seq || !num ? `` : arr.every(x => !x) ? num == 1 ? "" : num
			: ` + ${num}`
		))
	)
	)(Array(3).fill(0).map((x, i) => base2[8 + i]).map((x, i) =>
	(
		base2.some((x, i) => i >= 12 && x) ? x
		: base2[11] ? !base2.some((x, i) => i >= 9 && i <= 10 && x)
			&& i == 0 ? x + 1 : x
		: !seq || base2.some((x, j) => j >= 8 && j < i + 8 && x) ? x
		: x ? x - 1 : i <= 1 && !x && base2[9 + i] ? 1 : 0
	)
	))
);

tower = () =>
(
	(x =>
	(
		base2[0] < 1 ? "0"
		: base2.some((x, i) => i >= 11 && x)
			? ord(x + Math.floor(base2[0]), true)
		: base2.some((x, i) => i >= 8 && x)
			? `${b}↑<sup>${ord(x + Math.floor(base2[0]), true)}</sup>${b}`
			: Math.floor(base2[0]) + x
	)
	)(Array(4).fill(0).reduceRight((x, y, i) =>
	(
		base2[i + 1] == 0 ? ""
		: base2.some((x, i) => i >= 8 && x)
		? `${b}↑<sup>${ord(x + base2[i + 1], true)}</sup>`
		: unlocked >= 5 || base2[i + 1] >= 30 || i < 3 && base2[i + 2]
		? `×${b}<sup>${base2[i + 1] + x}</sup>`
		: "0".repeat(base2[i + 1]) + x
	),
	""))
);

simple = () =>
(
	Array(3).fill(0).reduce((x, y, i) =>
	(
		(base2[i + 5] == 0 ? ""
			: (base2[i + 5] == 1 ? "" : "(") + b
			+ (base2.some((x, i) => i >= 8 && x)
			? `↑<sup>${ord(i + 1)}</sup>` : "↑".repeat(i + 2))
			+ (base2[i + 5] == 1 ? "" : ")"
			+ "<sup>" + base2[i + 5] + "</sup>")
		+ "(") + x + (base2[i + 5] == 0 ? "" : ")")
	),
	tower())
);

complex = () =>
(
	`${b}↑<sup>` + Array(2).fill(0).map((x, i) => base2[i + 11])
	.map((x, i) => i == 0 && !base2.some((x, i) => i >= 12 && x) ? x - 1 : x)
	.reduce((x, y, i) =>
	(
		(!y ? `` : (y == 1 ? `` : `(`)
		+ `ω${"↑".repeat(i + 1)}${y == 1 ? `` : `)<sup>${y}</sup>`}(`)
		+ x + (!y ? `` : `)`)
	),
	Array(4).fill(0).map((x, i) =>
	(
		i == 0 ? tower() : !base2[i + 4] ? ``
		: ord(base2.some((x, i) => i >= 12 && x)
			&& !base2.some((x, i) => i >= 8 && i <= 10 && x) ? i : i - 1)
		+ (base2[i + 4] == 1 ? `` : base2[i + 4])
	)
	).filter(x => x).reverse().join(" + ")) + `</sup>${b}`
);
