// ==UserScript==
// @name         GeoGuessr Results Select All Players
// @description  Selects all players on the results screen
// @version      1.6
// @author       miraclewhips
// @match        *://*.geoguessr.com/*
// @icon         https://www.google.com/s2/favicons?domain=geoguessr.com
// @grant        GM_addStyle
// @copyright    2024, miraclewhips (https://github.com/miraclewhips)
// @license      MIT
// @downloadURL    https://github.com/miraclewhips/geoguessr-userscripts/raw/master/geoguessr-results-select-all-players.user.js
// @updateURL    https://github.com/miraclewhips/geoguessr-userscripts/raw/master/geoguessr-results-select-all-players.user.js
// ==/UserScript==



/* ############################################################################### */
/* ##### DON'T MODIFY ANYTHING BELOW HERE UNLESS YOU KNOW WHAT YOU ARE DOING ##### */
/* ############################################################################### */

GM_addStyle (`
.mwrsap-button {
	border: 1px solid rgba(255,255,255,0.2);
	display: inline-block;
	padding: 5px 10px;
	border-radius: 0.375rem;
	cursor: pointer;
}
.mwrsap-button:hover,
.mwrsap-button:active {
	border: 1px solid rgba(255,255,255,0.5);
}
`);

function select(enable) {
	const table = document.getElementById('mwrsap');
	if(!table) return;

	const rows1 = table.querySelectorAll(':scope > div[class*="_row"]');
	const rows = rows1.length > 0 ? rows1 : table.querySelectorAll(':scope > div[class^="_leftCol"] > div[class^="_rowItem"]');
	const start = rows1.length > 0 ? 1 : 0;

	if(rows.length <= start) return;

	for(let i = start; i < rows.length; i++) {
		if(rows[i].className.includes('_selected') === enable) continue;
		rows[i].click();
	}
}

function selectAll() {
	select(true);
}

function selectNone() {
	select(false);
}

function init() {
	const observer = new MutationObserver(() => {
		const path = window.location.pathname;
		if(!path.includes('/results/')) return;

		const table = document.querySelector('div[class^="_switch"] + div[class^="_table"]');
		if(!table || table.id === 'mwrsap') return;
		table.id = 'mwrsap';

		const cell = table.querySelector(':scope > div[class*="_headerRow"] > div') || table.querySelector(':scope > div[class^="_leftCol"] > div[class^="_row"]');
		if(!cell) return;

		const btnOuter = document.createElement('div');

		const btnAll = document.createElement('div');
		btnAll.className = 'mwrsap-button';
		btnAll.textContent = 'SELECT ALL';
		btnAll.addEventListener('click', selectAll);
		btnOuter.appendChild(btnAll);

		const btnNone = document.createElement('div');
		btnNone.className = 'mwrsap-button';
		btnNone.textContent = 'DESELECT ALL';
		btnNone.addEventListener('click', selectNone);
		btnOuter.appendChild(btnNone);

		cell.appendChild(btnOuter);
	});

	if(document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', () => {
			observer.observe(document.body, { subtree: true, childList: true });
		});
	}else{
		observer.observe(document.body, { subtree: true, childList: true });
	}
}

init();
