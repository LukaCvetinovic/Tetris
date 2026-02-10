$(document).ready(function(){

    let novo_ime =(localStorage.getItem('ime'));
    let novi_rez = (localStorage.getItem('novi_score'));
    let lista_im = JSON.parse(localStorage.getItem('lista_im'));
    let lista_rez = JSON.parse(localStorage.getItem('lista_rez'));
    console.log(lista_im);
    console.log(lista_rez);
    let n = lista_rez.length
    for (let i = 0; i < n; i++) {
        if(i == 5)break;
        const li = document.createElement('li');
        li.textContent = "Ime: " + lista_im[i] + ", Rezultat: " + lista_rez[i];
        document.getElementById("Rezultati").appendChild(li);
    }
    document.getElementById("Trenutni").textContent = "Vas Rezulat je "+novi_rez + ", pod imenon"+novo_ime;

});
