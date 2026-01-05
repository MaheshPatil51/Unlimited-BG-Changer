//  Generating Random Colour

const randomColour = function(){
    const hex = "0123456789ABCDEF" ;
    let color = "#" ;

    for( let i = 0 ; i<6 ; i++ ){
      color += hex[ Math.floor( Math.random() * 16 )] ;
    }
    return color ;
}

let changeBG = function(){
  document.body.style.backgroundColor = randomColour() ;
}

let IntervalID ;

const startChangingColor =  function(){
  if( !IntervalID ){
    IntervalID = setInterval( changeBG , 1000 );
  }
}

const stopChangingColor = function(){
  clearInterval( IntervalID );
  IntervalID = null ;
}
document.querySelector("#start").addEventListener("click" , startChangingColor  );

document.querySelector("#stop").addEventListener("click" , stopChangingColor );
