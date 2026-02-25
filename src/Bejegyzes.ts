export class Bejegyzes {
    title: string;
    content: string;
    color: string;

    constructor (title: string, content: string, color: string) {
        if (title.trim() === "") {
            throw new Error("A bejegyzésnek kell cím!");
        }
        
        if (content.trim() === "") {
            throw new Error("A bejegyzésnek kell tartalom!");
        }

        if (color.length != 7 || color.charAt(0) != "#") {
            throw new Error("Helytelen szín lett kiválasztva!");
        }

        this.title = title
        this.content = content;
        this.color = color;
    }
}
