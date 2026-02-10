
let niz = [];
$(document).ready(function(){
    
    let i = 0;
    $('img').on('click', function(){
        let f = true;
        $(this).css('border', '1px solid red');
        let clickedImageAlt = $(this).attr('alt');
        for(let j = 0 ; j < niz.length ; j++){
            if(niz[j] == clickedImageAlt){
                f = false;
                niz.splice(j, 1);
            }

        }
        if(f){
            $(this).css('border', '1px solid red');
            niz[niz.length] = clickedImageAlt;
        }else{
            $(this).css('border', 'none');
        }
    });

    let lako = document.getElementById("lako");
    let srednje = document.getElementById("srednje");
    let tesko = document.getElementById("tesko");

});


function Zapocni(){
    if(niz.length==0){
        event.preventDefault();
        alert("Nije izabran ni jedan oblik");
    }else{
        localStorage.setItem('izabrani_oblici', JSON.stringify(niz));
    }
    if(lako.checked){
        localStorage.setItem('tezina', "lako");
    }else if(srednje.checked){
        localStorage.setItem('tezina', "srednje");;
    }else if(tesko.checked){
        localStorage.setItem('tezina', "tesko");
    }else{
        event.preventDefault();
        alert("nije izabrana tezina")
    }
}   
