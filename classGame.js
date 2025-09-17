class heroi {
    constructor(nome, idade, tipo){
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque;

        switch(this.tipo) {
            case "guerreiro": ataque = "Espada";
            break;
            case "mago": ataque = "Magia";
            break;
            case "monge": ataque = "Artes Marciais";
            break;
            case "ninja": ataque = "shuriken";
            break;
            default: ataque = "Ataque Básico";
        }

        console.log(`O Herói ${this.tipo},  atacou usando ${ataque}`);
    }
}

const heroiTeste = new heroi("Kenshi", 30, "ninja");
heroiTeste.atacar(); // O Herói Kenshi, do tipo ninja, atacou usando Shuriken.