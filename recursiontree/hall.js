googolisms =
[
	"One", "Two", "Three",
	"Ten", "Hundred", "Thousand",
	"Dialogue", "Googol", "Googolchime",
	"Trialogue", "Googolplex", "Googolplexichime",
	"Tetralogue", "Googolduplex", "Googolduplexichime",
	"Decker", "Tria-taxis", "Tetra-taxis",
	`<img src="https://static.wikia.nocookie.net/googology/images`
		+ `/4/43/FancyK.png" style="filter: invert(0.95) brightness(2);">`,
		"Super K", "Tetra-petaxis",
	"Deka-petaxis", "Tria-exaxis", "Tetra-exaxis",
	"Tridecal", "Grand tridecal", "Great tridecal",
	"General", "Grand tetradecal", "Great tetradecal",
	"Pentadecal", "Grand pentadecal", "Great pentadecal",
	"Omexomar", "Tritetromar", "Quadritetromar",
	"Dekatetromar", "Uninepar", "Binepar"
];
numbers =
[
	"1", "2", "3",
	"10", "100", "1000",
	"10<sup>10</sup>", "10<sup>100</sup>", "10<sup>1000</sup>",
	"10<sup>10<sup>10</sup></sup>", "10<sup>10<sup>100</sup></sup>",
		"10<sup>10<sup>1000</sup></sup>",
	"10<sup>10<sup>10<sup>10</sup></sup></sup>",
		"10<sup>10<sup>10<sup>100</sup></sup></sup>",
		"10<sup>10<sup>10<sup>1000</sup></sup></sup>",
	"10↑↑10", "(10↑↑)<sup>2</sup>10", "(10↑↑)<sup>3</sup>10",
	"10↑↑↑10", "(10↑↑↑)<sup>2</sup>10", "(10↑↑↑)<sup>3</sup>10",
	"10↑↑↑↑10", "(10↑↑↑↑)<sup>2</sup>10", "(10↑↑↑↑)<sup>3</sup>10",
	"10↑<sup>ω</sup>10", "10↑<sup>ω2</sup>10", "10↑<sup>ω3</sup>10",
	"10↑<sup>ω<sup>2</sup></sup>10", "10↑<sup>ω<sup>2</sup>2</sup>10",
		"10↑<sup>ω<sup>2</sup>3</sup>10",
	"10↑<sup>ω<sup>3</sup></sup>10", "10↑<sup>ω<sup>3</sup>2</sup>10",
		"10↑<sup>ω<sup>3</sup>3</sup>10",
	"10↑<sup>ω<sup>ω</sup></sup>10", "10↑<sup>(ω↑)<sup>2</sup>ω</sup>10",
		"10↑<sup>(ω↑)<sup>3</sup>ω</sup>10",
	"10↑<sup>ε<sub>0</sub></sup>10", "10↑<sup>(ω↑↑)<sup>2</sup>ω</sup>10",
		"10↑<sup>(ω↑↑)<sup>3</sup>ω</sup>10"
];

hall.innerHTML =
	googolisms.map((name, i) =>
	(
		`<div id="googolism${i}"`
		+ ` class="inner horizontal${i < achieved ? "" : " hidden"}">`
		+ `<span class="right number">${numbers[i]}</span>`
		+ `<span class="left">${name}</span></div>`
	)
	).join("");

check = () =>
(
	achieved < googolisms.length
	&& base2[Math.floor(achieved / 3)] >= achieved % 3 + 1
	&& (
		document.querySelector(`#googolism${achieved}`)
			.classList.remove("hidden"),
		achieved++
	)
);

(f => f(f)())(f => () => (check(), requestAnimationFrame(f(f))));
