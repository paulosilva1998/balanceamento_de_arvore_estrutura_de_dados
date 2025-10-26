class No {
  constructor(valor) {
    this.valor = valor;
    this.esquerda = null;
    this.direita = null;
    this.altura = 1;
  }
}

class AVLTree {
  constructor() {
    this.raiz = null;
  }

  getAltura(no) {
    return no ? no.altura : 0;
  }

  atualizarAltura(no) {
    no.altura = 1 + Math.max(this.getAltura(no.esquerda), this.getAltura(no.direita));
  }
  
  getFatorBalanceamento(no) {
    return no ? this.getAltura(no.esquerda) - this.getAltura(no.direita) : 0;
  }

  rotacaoDireita(y) {
    const x = y.esquerda;
    const T2 = x.direita;

    x.direita = y;
    y.esquerda = T2;

    this.atualizarAltura(y);
    this.atualizarAltura(x);

    return x;
  }

  rotacaoEsquerda(x) {
    const y = x.direita;
    const T2 = y.esquerda;

    y.esquerda = x;
    x.direita = T2;

    this.atualizarAltura(x);
    this.atualizarAltura(y);

    return y;
  }

  inserir(valor) {
    this.raiz = this._inserir(this.raiz, valor);
  }

  _inserir(no, valor) {
    if (!no) {
      return new No(valor);
    }

    if (valor < no.valor) {
      no.esquerda = this._inserir(no.esquerda, valor);
    } else if (valor > no.valor) {
      no.direita = this._inserir(no.direita, valor);
    } else {
      return no;
    }

    this.atualizarAltura(no);

    const fb = this.getFatorBalanceamento(no);

    if (fb > 1 && this.getFatorBalanceamento(no.esquerda) >= 0) {
      return this.rotacaoDireita(no);
    }

    if (fb < -1 && this.getFatorBalanceamento(no.direita) <= 0) {
      return this.rotacaoEsquerda(no);
    }

    if (fb > 1 && this.getFatorBalanceamento(no.esquerda) < 0) {
      no.esquerda = this.rotacaoEsquerda(no.esquerda);
      return this.rotacaoDireita(no);
    }

    if (fb < -1 && this.getFatorBalanceamento(no.direita) > 0) {
      no.direita = this.rotacaoDireita(no.direita);
      return this.rotacaoEsquerda(no);
    }
    
    return no;
  }

  desenhar(no = this.raiz, prefixo = "", isLeft = true) {
    if (no !== null) {
      console.log(prefixo + (isLeft ? "├── " : "└── ") + no.valor + ` (FB: ${this.getFatorBalanceamento(no)})`);
      if (no.esquerda !== null || no.direita !== null) {
          const newPrefix = prefixo + (isLeft ? "│   " : "    ");
          this.desenhar(no.direita, newPrefix, false);
          this.desenhar(no.esquerda, newPrefix, true);
      }
    }
  }
}

const arvore = new AVLTree();

const valores = [10, 20, 30, 40, 50, 25];
for (const v of valores) {
  console.log(`\n=================\nInserindo: ${v}\n=================\n`);
  arvore.inserir(v);
  arvore.desenhar();
}