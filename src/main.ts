import { Bejegyzes } from "./Bejegyzes";

let bejegyzesek: Bejegyzes[] = [];
const bejegyzesTeszt01 = new Bejegyzes("Első", "Ez a weblap első bejegyzése!", "#123456");
const bejegyzesTeszt02 = new Bejegyzes("Második", "Ezzel a posztal teszteltem le a hibákat.", "#321456");

bejegyzesek.push(bejegyzesTeszt01);
bejegyzesek.push(bejegyzesTeszt02);

console.log(bejegyzesek);

const BUTTON = document.getElementById("BUTTON") as HTMLElement;
BUTTON?.addEventListener("click", function(e){
  e.preventDefault();
  const CIM = document.getElementById("CIM") as HTMLElement;
  const TARTALOM = document.getElementById("TARTALOM") as HTMLElement;
  const SZIN = document.getElementById("SZIN") as HTMLElement;

  const newBejegyzes = new Bejegyzes("", "", "");
  bejegyzesek.push(newBejegyzes);
});

function ujBlog(title: string, content: string, color: string) {
    
    const BLOGOK = document.getElementById("BLOGOK") as HTMLElement;
    const ARTICLE = document.createElement("article") as HTMLElement;
    ARTICLE.style.background = color;
    const H2 = document.createElement("h2") as HTMLElement;
    H2.textContent = title;
    const P = document.createElement("p") as HTMLElement;
    P.textContent = content;

    ARTICLE.appendChild(H2);
    ARTICLE.appendChild(P);
    BLOGOK.appendChild(ARTICLE);
}

function megjelenit() {
    bejegyzesek.forEach(element => {
        ujBlog(
            element.title,
            element.content,
            element.color
        );
    });
}

megjelenit();