recurse = i =>
(
	base2[i] -= b,
	base2[i + 1]++
);

nodeclick = i =>
(
	nodes[i + 1]
	&& (
		nodes[i + 1].title.innerHTML = names[i + 1],
		nodes[i + 1].button.classList.remove("locked")
	),
	i != unlocked && mode >= 1
	? (
		[base2[i + 2], nodes[i].n] =
		[
			base2[i + 2] - (mode == 1 ? 1
				: Math.min(base2[i + 2], 60 - nodes[i].n)),
			Math.min(nodes[i].n + (mode == 1 ? 1 : base2[i + 2]), 60)
		]
	)
	: (
		i == unlocked
		? (
			unlocked++,
			make.innerHTML = `Compute ${unlocked - 3} bytes of data`,
			machines.forEach((machine, i) =>
				machine.rate.innerHTML = format(persec(i))),
			machines.forEach((machine, i) =>
				machine.persec.innerHTML = format(persec(i) * machine.n)),
			b > 4
			&& (
				b--,
				progress = progress.map(() => 0),
				nodes.forEach(x => x.n = 0),
				base2.fill(0),
				completed = 0, base = 0, reset()
			)
		) : recurse(i),
		lgoogol = 0
	)
);

gain2 = d =>
(
	base2[0] += machines.map((x, i) => persec(i) * x.n)
		.reduce((x, y) => x + y, 0) * d,
	progress = progress.map((x, i) => Math.min(x + nodes[i].n * d, 2)),
	nodes.forEach((x, i) =>
	(
		i < completed ? (base2[i + 1] +=
			Math.floor(base2[i] / b), base2[i] = base2[i] % b)
		: base2[i] >= b && progress[i] >= 1
		&& (recurse(i), progress[i]--)
	))
);

ngu.onclick = () =>
(
	base += unlocked - 3, base2[0] += unlocked - 3, gain(0.1), left = 1
);

display2 = d =>
(
	(
		lgoogol -= d,
		lgoogol <= -(base2.filter((x, i) =>
			(!i || nodes[i - 1].n) && !x).length) / 10
	)
	&& (
		lgoogol = 1.5,
		googol.innerHTML = base2.some((x, i) => i >= 11 && x)
			? complex() : simple()
	)
);

updtree = () =>
(
	nodepre.innerHTML = Math.floor(base2[0]),
	nodes.forEach((node, i) =>
	(
		node.info.innerHTML =
			i > unlocked || node.title.innerHTML == "" ? ``
			: i == unlocked ? b == 4 ? `` : `prestige`
			: i + 1 <= completed ? mode == 0 ? base2[i + 1] : `instant`
			: `${base2[i + 1]}`
			+ (mode == 0 && node.n == 0 ? "" : `, ${node.n}/s`)
	))
);

enable2 = () =>
(
	nodes.forEach((node, i) =>
	(
		i < completed
			? node.button.classList.add("completed")
			: node.button.classList.remove("completed"),
		i <= unlocked && i + 1 > completed &&
			(i == unlocked || mode == 0 ? base2[i] >= b
				: i + 1 < names.length && base2[i + 2] >= 1)
			? node.button.removeAttribute("disabled")
			: node.button.setAttribute("disabled", true)
	))
);

complete = () =>
	nodes.forEach((node, i) =>
		node.n == 60 && completed == i && completed++);

nodes = names.map((x, i) => ({n: 0, locked: i > 0}));
(saved =>
	saved && JSON.parse(saved).forEach((x, i) => nodes[i] = x)
)(localStorage.getItem("nodes"));

tree.innerHTML =
	structure.map(x =>
	(
		`<div class="inner xcenter"><div class="inner horizontal">`
		+ x.map(i =>
		(
			i == null ? `<div></div>`
			: i == -1
			? `<button id="nodepre" class="node empty" disabled></button>`
			: `<button id="node${i}" class="node${nodes[i].locked
			? " locked" : ""}"onclick="nodeclick(${i})" disabled>`
			+ `<span id="name">${nodes[i].locked ? "" : names[i]}</span>`
			+ `<br><span id="info" class="small">0/s</span></button>`
		)
		).join("") + `</div></div>`
	)
	).join("");

nodes =
	nodes.map((x, i) =>
	({
		n: x.n, name: names[i], button: document.querySelector(`#node${i}`)
	}))
	.map((x, i) =>
	({
		...x, info: x.button.querySelector(`#info`),
		title: x.button.querySelector(`#name`)
	}));

(buttons =>
(
	buttons.forEach((button, i) =>
	(
		button.onclick = () =>
		(
			mode = i,
			buttons.forEach(button =>
			(
				button.removeAttribute("disabled"),
				button.setAttribute("class", "unselected")
			)),
			button.setAttribute("disabled", ""),
			button.setAttribute("class", "selected")
		)
	))
)
)([manual, auto, mauto]);

(menus =>
(
	menus.forEach(menu =>
	(
		document.querySelector(`#${menu}button`).onclick = () =>
		(
			menus.forEach(menu =>
			(
				document.querySelector(`#${menu}div`).classList.add("hidden"),
				document.querySelector(`#${menu}button`)
					.removeAttribute("disabled"),
				document.querySelector(`#${menu}button`)
					.setAttribute("class", "unselected")
			)),
			document.querySelector(`#${menu}div`).classList.remove("hidden"),
			document.querySelector(`#${menu}button`)
				.setAttribute("disabled", ""),
			document.querySelector(`#${menu}button`)
				.setAttribute("class", "selected")
		)
	))
)
)(["tree", "hall"]);

(l => l && (gain2((new Date().getTime() - JSON.parse(l)) / 1000)))(
	localStorage.getItem("time"));

(f => f(f)(0)(0)(0))(f => b => l => t =>
	(gain2(b / 1000), complete(), display2(b / 1000), updtree(), enable2(),
		requestAnimationFrame(f(f)(t - l)(t))));
