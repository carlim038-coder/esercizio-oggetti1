let dati = {
    'nome': "Iris",
    'cognome': "Azzimonti",
    'anni': "63", 
    
    'presentazione': function() {
       
        console.log(`Ciao, sono ${this.nome} ${this.cognome} ed ho ${this.anni} anni`);
    }
};

dati.presentazione();