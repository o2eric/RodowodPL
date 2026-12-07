// node test.js — spójność danych i odnośników
const assert = require("assert");
const data = require("./public/rodowod.json");
const map = require("./public/biblia_map.json");

const names = list => list.map(p => p.n);
const all = [...data.pien, ...data.mateusz, ...data.lukasz];

for (const p of all) {
    assert(p.n && (p.mt || p.lk), `${p.n}: brak odnośnika`);
    for (const [name, role, ref] of p.bok || []) {
        const [, book, chapter] = ref.match(/^(.+) (\d+),\d+$/);
        assert(name && role && map[book]?.[chapter], `${p.n}: zły odnośnik ${ref}`);
    }
}
// Mt 1,17: 14 + 14 + (13 albo 14 z powtórzonym Jechoniaszem); Józef i Jezus dochodzą w aplikacji
const matthew = [...data.pien.filter(p => p.mt), ...data.mateusz];
assert.strictEqual(matthew.findIndex(p => p.n === "Dawid"), 13);
assert.strictEqual(matthew.findIndex(p => p.n === "Jechoniasz"), 27);
assert.strictEqual(matthew.length - 28 + 2, 13);
// Łk 3,23–38: od Adama do Józefa 76 imion (Józef dochodzi w aplikacji)
assert.strictEqual([...data.pien.filter(p => p.lk), ...data.lukasz].length + 1, 76);
assert.deepStrictEqual([names(data.mateusz)[0], names(data.lukasz)[0], names(data.lukasz).at(-1)], ["Salomon", "Natan", "Heli"]);
console.log(`OK: ${all.length} osób w liniach, ${all.reduce((n, p) => n + (p.bok?.length || 0), 0)} w bocznych gałęziach`);
