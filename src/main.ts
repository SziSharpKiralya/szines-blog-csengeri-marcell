import { Bejegyzes } from "./Bejegyzes";

let bejegyzesek: Bejegyzes[] = [];
const bejegyzesTeszt01 = new Bejegyzes("Első", "Ez a weblap első bejegyzése!", "#123456");
const bejegyzesTeszt02 = new Bejegyzes("Második", "Ezzel a posztal teszteltem le a hibákat.", "#321456");

bejegyzesek.push(bejegyzesTeszt01);
bejegyzesek.push(bejegyzesTeszt02);

console.log(bejegyzesek);