// Javascript file in which all the functions will be written

function ar_present(){
    let infinitive = document.getElementById("ar-present-input").value;
    let length = infinitive.length;
    let stem = infinitive.substring(0, length-2);
    document.getElementById("ar-present-yo").textContent = "Yo: " +stem + "o";
    document.getElementById("ar-present-tú").textContent = "Tú: " +stem + "as";
    document.getElementById("ar-present-él").textContent = "Él: "+stem + "a";
    document.getElementById("ar-present-nos").textContent = "Nosotros/Nosotras: "+stem + "amos";
    document.getElementById("ar-present-vos").textContent = "Vosotros/Vosotras: " +stem + "áis";
    document.getElementById("ar-present-ellos").textContent = "Ellos: " +stem + "an";

}

function er_present(){
    let infinitive = document.getElementById("er-present-input").value;
    let length = infinitive.length;
    let stem = infinitive.substring(0, length-2);
    document.getElementById("er-present-yo").textContent = "Yo: " +stem + "o";
    document.getElementById("er-present-tú").textContent = "Tú: " +stem + "es";
    document.getElementById("er-present-él").textContent = "Él: "+stem + "e";
    document.getElementById("er-present-nos").textContent = "Nosotros/Nosotras: "+stem + "emos";
    document.getElementById("er-present-vos").textContent = "Vosotros/Vosotras: " +stem + "éis";
    document.getElementById("er-present-ellos").textContent = "Ellos: " +stem + "en";

}

function ir_present(){
    let infinitive = document.getElementById("ir-present-input").value;
    let length = infinitive.length;
    let stem = infinitive.substring(0, length-2);
    document.getElementById("ir-present-yo").textContent = "Yo: " +stem + "o";
    document.getElementById("ir-present-tú").textContent = "Tú: " +stem + "es";
    document.getElementById("ir-present-él").textContent = "Él: "+stem + "e";
    document.getElementById("ir-present-nos").textContent = "Nosotros/Nosotras: "+stem + "imos";
    document.getElementById("ir-present-vos").textContent = "Vosotros/Vosotras: " +stem + "ís";
    document.getElementById("ir-present-ellos").textContent = "Ellos: " +stem + "en";

}

function ar_past(){
    let infinitive = document.getElementById("ar-past-input").value;
    let length = infinitive.length;
    let stem = infinitive.substring(0, length-2);
    document.getElementById("ar-past-yo").textContent = "Yo: " +stem + "é";
    document.getElementById("ar-past-tú").textContent = "Tú: " +stem + "aste";
    document.getElementById("ar-past-él").textContent = "Él: "+stem + "ó";
    document.getElementById("ar-past-nos").textContent = "Nosotros/Nosotras: "+stem + "amos";
    document.getElementById("ar-past-vos").textContent = "Vosotros/Vosotras: " +stem + "asteis";
    document.getElementById("ar-past-ellos").textContent = "Ellos: " +stem + "aron";

}

function er_past(){
    let infinitive = document.getElementById("er-past-input").value;
    let length = infinitive.length;
    let stem = infinitive.substring(0, length-2);
    document.getElementById("er-past-yo").textContent = "Yo: " +stem + "í";
    document.getElementById("er-past-tú").textContent = "Tú: " +stem + "iste";
    document.getElementById("er-past-él").textContent = "Él: "+stem + "ió";
    document.getElementById("er-past-nos").textContent = "Nosotros/Nosotras: "+stem + "imos";
    document.getElementById("er-past-vos").textContent = "Vosotros/Vosotras: " +stem + "isteis";
    document.getElementById("er-past-ellos").textContent = "Ellos: " +stem + "ieron";

}

function ir_past(){
    let infinitive = document.getElementById("ir-past-input").value;
    let length = infinitive.length;
    let stem = infinitive.substring(0, length-2);
    document.getElementById("ir-past-yo").textContent = "Yo: " +stem + "í";
    document.getElementById("ir-past-tú").textContent = "Tú: " +stem + "iste";
    document.getElementById("ir-past-él").textContent = "Él: "+stem + "ió";
    document.getElementById("ir-past-nos").textContent = "Nosotros/Nosotras: "+stem + "imos";
    document.getElementById("ir-past-vos").textContent = "Vosotros/Vosotras: " +stem + "isteis";
    document.getElementById("ir-past-ellos").textContent = "Ellos: " +stem + "ieron";

}

function practice_problem(){
    let infinitiveP = document.getElementById("practice-infi-input").value;
    let length = infinitiveP.length;
    let stem = infinitiveP.substring(0,length-2);
    let ending = infinitiveP.substring(length-2);
    let yoPracticeVar = document.getElementById("practice-yo-input").value;
    let túPracticeVar = document.getElementById("practice-tú-input").value;
    let élPracticeVar = document.getElementById("practice-él-input").value;
    let nosPracticeVar = document.getElementById("practice-nos-input").value;
    let vosPracticeVar = document.getElementById("practice-vos-input").value;
    let ellosPracticeVar = document.getElementById("practice-ellos-input").value;
    if(ending ==="ar"){
        if(document.getElementById("past-practice").checked){
            let yoCheck = stem + "é";
            let túCheck = stem + "aste";
            let élCheck = stem + "ó";
            let nosCheck = stem + "amos";
            let vosCheck = stem + "asteis";
            let ellosCheck = stem + "aron";

            if(yoCheck === yoPracticeVar){
                let x = document.getElementById("practice-yo");
                x.textContent = "Yo: " + stem + "é";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-yo");
                x.textContent = "Yo: " + stem + "é";
                x.style.color = "red";
                

            }
            if(túCheck === túPracticeVar){
                let x = document.getElementById("practice-tú");
                x.textContent = "Tú: " +stem + "aste";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-tú");
                x.textContent = "Tú: " +stem + "aste";
                x.style.color = "red";
                

            }
            if(élCheck === élPracticeVar){
                let x = document.getElementById("practice-él");
                x.textContent = "Él: "+stem + "ó";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-él");
                x.textContent = "Él: "+stem + "ó";
                x.style.color = "red";
                

            }
            if(nosCheck === nosPracticeVar){
                let x = document.getElementById("practice-nos");
                x.textContent = "Nosotros/Nosotras: "+stem + "amos";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-nos");
                x.textContent = "Nosotros/Nosotras: "+stem + "amos";
                x.style.color = "red";
                

            }
            if(vosCheck === vosPracticeVar){
                let x = document.getElementById("practice-vos");
                x.textContent = "Vosotros/Vosotras: " +stem + "asteis";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-vos");
                x.textContent = "Vosotros/Vosotras: " +stem + "asteis";
                x.style.color = "red";
                

            }
            if(ellosCheck === ellosPracticeVar){
                let x = document.getElementById("practice-ellos");
                x.textContent = "Ellos: " +stem + "aron";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-ellos");
                x.textContent = "Ellos: " +stem + "aron";
                x.style.color = "red";
                

            }


        }
        else{
            let yoCheck = stem + "o";
            let túCheck = stem + "as";
            let élCheck = stem + "a";
            let nosCheck = stem + "amos";
            let vosCheck = stem + "áis";
            let ellosCheck = stem + "an";


            if(yoCheck === yoPracticeVar){
                let x = document.getElementById("practice-yo");
                x.textContent = "Yo: " + stem + "o";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-yo");
                x.textContent = "Yo: " + stem + "o";
                x.style.color = "red";
                

            }
            if(túCheck === túPracticeVar){
                let x = document.getElementById("practice-tú");
                x.textContent = "Tú: " +stem + "as";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-tú");
                x.textContent = "Tú: " +stem + "as";
                x.style.color = "red";
                

            }
            if(élCheck === élPracticeVar){
                let x = document.getElementById("practice-él");
                x.textContent = "Él: "+stem + "a";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-él");
                x.textContent = "Él: "+stem + "a";
                x.style.color = "red";
                

            }
            if(nosCheck === nosPracticeVar){
                let x = document.getElementById("practice-nos");
                x.textContent = "Nosotros/Nosotras: "+stem + "amos";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-nos");
                x.textContent = "Nosotros/Nosotras: "+stem + "amos";
                x.style.color = "red";
                

            }
            if(vosCheck === vosPracticeVar){
                let x = document.getElementById("practice-vos");
                x.textContent = "Vosotros/Vosotras: " +stem + "áis";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-vos");
                x.textContent = "Vosotros/Vosotras: " +stem + "áis";
                x.style.color = "red";
                

            }
            if(ellosCheck === ellosPracticeVar){
                let x = document.getElementById("practice-ellos");
                x.textContent = "Ellos: " +stem + "an";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-ellos");
                x.textContent = "Ellos: " +stem + "an";
                x.style.color = "red";
                

            }

        }

    }
    else if(ending==="er"){
        if(document.getElementById("past-practice").checked){
            let yoCheck = stem + "í";
            let túCheck = stem + "iste";
            let élCheck = stem + "ió";
            let nosCheck = stem + "imos";
            let vosCheck = stem + "isteis";
            let ellosCheck = stem + "ieron";

            if(yoCheck === yoPracticeVar){
                let x = document.getElementById("practice-yo");
                x.textContent = "Yo: " + stem + "í";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-yo");
                x.textContent = "Yo: " + stem + "í";
                x.style.color = "red";
                

            }
            if(túCheck === túPracticeVar){
                let x = document.getElementById("practice-tú");
                x.textContent = "Tú: " +stem + "iste";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-tú");
                x.textContent = "Tú: " +stem + "iste";
                x.style.color = "red";
                

            }
            if(élCheck === élPracticeVar){
                let x = document.getElementById("practice-él");
                x.textContent = "Él: "+stem + "ió";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-él");
                x.textContent = "Él: "+stem + "ió";
                x.style.color = "red";
                

            }
            if(nosCheck === nosPracticeVar){
                let x = document.getElementById("practice-nos");
                x.textContent = "Nosotros/Nosotras: "+stem + "imos";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-nos");
                x.textContent = "Nosotros/Nosotras: "+stem + "imos";
                x.style.color = "red";
                

            }
            if(vosCheck === vosPracticeVar){
                let x = document.getElementById("practice-vos");
                x.textContent = "Vosotros/Vosotras: " +stem + "isteis";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-vos");
                x.textContent = "Vosotros/Vosotras: " +stem + "isteis";
                x.style.color = "red";
                

            }
            if(ellosCheck === ellosPracticeVar){
                let x = document.getElementById("practice-ellos");
                x.textContent = "Ellos: " +stem + "ieron";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-ellos");
                x.textContent = "Ellos: " +stem + "ieron";
                x.style.color = "red";
                

            }

        }
        else{

            let yoCheck = stem + "o";
            let túCheck = stem + "es";
            let élCheck = stem + "e";
            let nosCheck = stem + "emos";
            let vosCheck = stem + "éis";
            let ellosCheck = stem + "en";

            if(yoCheck === yoPracticeVar){
                let x = document.getElementById("practice-yo");
                x.textContent = "Yo: " + stem + "o";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-yo");
                x.textContent = "Yo: " + stem + "o";
                x.style.color = "red";
                

            }
            if(túCheck === túPracticeVar){
                let x = document.getElementById("practice-tú");
                x.textContent = "Tú: " +stem + "es";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-tú");
                x.textContent = "Tú: " +stem + "es";
                x.style.color = "red";
                

            }
            if(élCheck === élPracticeVar){
                let x = document.getElementById("practice-él");
                x.textContent = "Él: "+stem + "e";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-él");
                x.textContent = "Él: "+stem + "e";
                x.style.color = "red";
                

            }
            if(nosCheck === nosPracticeVar){
                let x = document.getElementById("practice-nos");
                x.textContent = "Nosotros/Nosotras: "+stem + "emos";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-nos");
                x.textContent = "Nosotros/Nosotras: "+stem + "emos";
                x.style.color = "red";
                

            }
            if(vosCheck === vosPracticeVar){
                let x = document.getElementById("practice-vos");
                x.textContent = "Vosotros/Vosotras: " +stem + "éis";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-vos");
                x.textContent = "Vosotros/Vosotras: " +stem + "éis";
                x.style.color = "red";
                

            }
            if(ellosCheck === ellosPracticeVar){
                let x = document.getElementById("practice-ellos");
                x.textContent = "Ellos: " +stem + "en";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-ellos");
                x.textContent = "Ellos: " +stem + "en";
                x.style.color = "red";
                

            }
            
        }

    }
    else if(ending ==="ir"){
        if(document.getElementById("past-practice").checked){
            document.getElementById("practice-yo").textContent = "Yo: " + stem + "í";
            document.getElementById("practice-tú").textContent = "Tú: " + stem + "iste";
            document.getElementById("practice-él").textContent = "Él: "+stem + "ió";
            document.getElementById("practice-nos").textContent = "Nosotros/Nosotras: " + stem + "imos";
            document.getElementById("practice-vos").textContent = "Vosotros/Vosotras: " + stem + "isteis";
            document.getElementById("practice-ellos").textContent = "Ellos: " + stem + "ieron";

            let yoCheck = stem + "í";
            let túCheck = stem + "iste";
            let élCheck = stem + "ió";
            let nosCheck = stem + "imos";
            let vosCheck = stem + "isteis";
            let ellosCheck = stem + "ieron";

            if(yoCheck === yoPracticeVar){
                let x = document.getElementById("practice-yo");
                x.textContent = "Yo: " + stem + "í";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-yo");
                x.textContent = "Yo: " + stem + "í";
                x.style.color = "red";
                

            }
            if(túCheck === túPracticeVar){
                let x = document.getElementById("practice-tú");
                x.textContent = "Tú: " +stem + "iste";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-tú");
                x.textContent = "Tú: " +stem + "iste";
                x.style.color = "red";
                

            }
            if(élCheck === élPracticeVar){
                let x = document.getElementById("practice-él");
                x.textContent = "Él: "+stem + "ió";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-él");
                x.textContent = "Él: "+stem + "ió";
                x.style.color = "red";
                

            }
            if(nosCheck === nosPracticeVar){
                let x = document.getElementById("practice-nos");
                x.textContent = "Nosotros/Nosotras: "+stem + "imos";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-nos");
                x.textContent = "Nosotros/Nosotras: "+stem + "imos";
                x.style.color = "red";
                

            }
            if(vosCheck === vosPracticeVar){
                let x = document.getElementById("practice-vos");
                x.textContent = "Vosotros/Vosotras: " +stem + "isteis";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-vos");
                x.textContent = "Vosotros/Vosotras: " +stem + "isteis";
                x.style.color = "red";
                

            }
            if(ellosCheck === ellosPracticeVar){
                let x = document.getElementById("practice-ellos");
                x.textContent = "Ellos: " +stem + "ieron";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-ellos");
                x.textContent = "Ellos: " +stem + "ieron";
                x.style.color = "red";
                

            }

        }
        else{
            /*document.getElementById("practice-yo").textContent = "Yo: " +stem + "o";
            document.getElementById("practice-tú").textContent = "Tú: " +stem + "es";
            document.getElementById("practice-él").textContent = "Él: "+stem + "e";
            document.getElementById("practice-nos").textContent = "Nosotros/Nosotras: " +stem + "imos";
            document.getElementById("practice-vos").textContent = "Vosotros/Vosotras: " +stem + "ís";
            document.getElementById("practice-ellos").textContent = "Ellos: " +stem + "en";*/

            let yoCheck = stem + "o";
            let túCheck = stem + "es";
            let élCheck = stem + "e";
            let nosCheck = stem + "imos";
            let vosCheck = stem + "ís";
            let ellosCheck = stem + "en";

            if(yoCheck === yoPracticeVar){
                let x = document.getElementById("practice-yo");
                x.textContent = "Yo: " + stem + "o";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-yo");
                x.textContent = "Yo: " + stem + "o";
                x.style.color = "red";
                

            }
            if(túCheck === túPracticeVar){
                let x = document.getElementById("practice-tú");
                x.textContent = "Tú: " +stem + "es";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-tú");
                x.textContent = "Tú: " +stem + "es";
                x.style.color = "red";
                

            }
            if(élCheck === élPracticeVar){
                let x = document.getElementById("practice-él");
                x.textContent = "Él: "+stem + "e";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-él");
                x.textContent = "Él: "+stem + "e";
                x.style.color = "red";
                

            }
            if(nosCheck === nosPracticeVar){
                let x = document.getElementById("practice-nos");
                x.textContent = "Nosotros/Nosotras: "+stem + "imos";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-nos");
                x.textContent = "Nosotros/Nosotras: "+stem + "imos";
                x.style.color = "red";
                

            }
            if(vosCheck === vosPracticeVar){
                let x = document.getElementById("practice-vos");
                x.textContent = "Vosotros/Vosotras: " +stem + "ís";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-vos");
                x.textContent = "Vosotros/Vosotras: " +stem + "ís";
                x.style.color = "red";
                

            }
            if(ellosCheck === ellosPracticeVar){
                let x = document.getElementById("practice-ellos");
                x.textContent = "Ellos: " +stem + "en";
                x.style.color = "green";

            }
            else{
                let x = document.getElementById("practice-ellos");
                x.textContent = "Ellos: " +stem + "en";
                x.style.color = "red";
                

            }
            
        }

    }
    else{
            document.getElementById("practice-yo").textContent = stem + "invalid input";
            document.getElementById("practice-tú").textContent = stem + "invalid input";
            document.getElementById("practice-él").textContent = stem + "invalid input";
            document.getElementById("practice-nos").textContent = stem + "invalid input";
            document.getElementById("practice-vos").textContent = stem + "invalid input";
            document.getElementById("practice-ellos").textContent = stem + "invalid input";

    }
}

 