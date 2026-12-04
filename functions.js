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
    if(ending ==="ar"){
        if(document.getElementById("past-practice").checked){
            document.getElementById("practice-yo").textContent = "Yo: " +stem + "é";
            document.getElementById("practice-tú").textContent = "Tú: " +stem + "aste";
            document.getElementById("practice-él").textContent = "Él: "+stem + "ó";
            document.getElementById("practice-nos").textContent = "Nosotros/Nosotras: "+stem + "amos";
            document.getElementById("practice-vos").textContent = "Vosotros/Vosotras: " +stem + "asteis";
            document.getElementById("practice-ellos").textContent = "Ellos: " +stem + "aron";

        }
        else{
            document.getElementById("practice-yo").textContent = "Yo: " +stem + "o";
            document.getElementById("practice-tú").textContent = "Tú: " +stem + "as";
            document.getElementById("practice-él").textContent = "Él: "+stem + "a";
            document.getElementById("practice-nos").textContent = "Nosotros/Nosotras: " +stem + "amos";
            document.getElementById("practice-vos").textContent = "Vosotros/Vosotras: " +stem + "áis";
            document.getElementById("practice-ellos").textContent = "Ellos: " +stem + "an";

        }

    }
    else if(ending==="er"){
        if(document.getElementById("past-practice").checked){
            document.getElementById("practice-yo").textContent = "Yo: " + stem + "í";
            document.getElementById("practice-tú").textContent = "Tú: " + stem + "iste";
            document.getElementById("practice-él").textContent = "Él: "+stem + "ió";
            document.getElementById("practice-nos").textContent = "Nosotros/Nosotras: " + stem + "imos";
            document.getElementById("practice-vos").textContent = "Vosotros/Vosotras: " + stem + "isteis";
            document.getElementById("practice-ellos").textContent = "Ellos: " + stem + "ieron";

        }
        else{
            document.getElementById("practice-yo").textContent = "Yo: " +stem + "o";
            document.getElementById("practice-tú").textContent = "Tú: " +stem + "es";
            document.getElementById("practice-él").textContent = "Él: "+stem + "e";
            document.getElementById("practice-nos").textContent = "Nosotros/Nosotras: " +stem + "emos";
            document.getElementById("practice-vos").textContent = "Vosotros/Vosotras: " +stem + "éis";
            document.getElementById("practice-ellos").textContent = "Ellos: " +stem + "en";
            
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

        }
        else{
            document.getElementById("practice-yo").textContent = "Yo: " +stem + "o";
            document.getElementById("practice-tú").textContent = "Tú: " +stem + "es";
            document.getElementById("practice-él").textContent = "Él: "+stem + "e";
            document.getElementById("practice-nos").textContent = "Nosotros/Nosotras: " +stem + "imos";
            document.getElementById("practice-vos").textContent = "Vosotros/Vosotras: " +stem + "ís";
            document.getElementById("practice-ellos").textContent = "Ellos: " +stem + "en";
            
        }

    }
    else{
            document.getElementById("practice-yo").textContent += stem + "invalid input";
            document.getElementById("practice-tú").textContent += stem + "invalid input";
            document.getElementById("practice-él").textContent += stem + "invalid input";
            document.getElementById("practice-nos").textContent += stem + "invalid input";
            document.getElementById("practice-vos").textContent += stem + "invalid input";
            document.getElementById("practice-ellos").textContent += stem + "invalid input";

    }
}

 