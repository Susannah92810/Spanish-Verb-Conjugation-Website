// Javascript file in which all the functions will be written

function ar_present(){
    let infinitive = document.getElementById("ar-present-input").value;
    let length = infinitive.length;
    let stem = infinitive.substring(0, length-2);
    document.getElementById("ar-present-yo").textContent += stem + "o";
    document.getElementById("ar-present-tú").textContent += stem + "as";
    document.getElementById("ar-present-él").textContent += stem + "a";
    document.getElementById("ar-present-nos").textContent += stem + "amos";
    document.getElementById("ar-present-vos").textContent += stem + "áis";
    document.getElementById("ar-present-ellos").textContent += stem + "an";

}

function er_present(){
    let infinitive = document.getElementById("er-present-input").value;
    let length = infinitive.length;
    let stem = infinitive.substring(0, length-2);
    document.getElementById("er-present-yo").textContent += stem + "o";
    document.getElementById("er-present-tú").textContent += stem + "es";
    document.getElementById("er-present-él").textContent += stem + "e";
    document.getElementById("er-present-nos").textContent += stem + "emos";
    document.getElementById("er-present-vos").textContent += stem + "éis";
    document.getElementById("er-present-ellos").textContent += stem + "en";

}

function ir_present(){
    let infinitive = document.getElementById("ir-present-input").value;
    let length = infinitive.length;
    let stem = infinitive.substring(0, length-2);
    document.getElementById("ir-present-yo").textContent += stem + "o";
    document.getElementById("ir-present-tú").textContent += stem + "es";
    document.getElementById("ir-present-él").textContent += stem + "e";
    document.getElementById("ir-present-nos").textContent += stem + "imos";
    document.getElementById("ir-present-vos").textContent += stem + "ís";
    document.getElementById("ir-present-ellos").textContent += stem + "en";

}

function ar_past(){
    let infinitive = document.getElementById("ar-past-input").value;
    let length = infinitive.length;
    let stem = infinitive.substring(0, length-2);
    document.getElementById("ar-past-yo").textContent += stem + "é";
    document.getElementById("ar-past-tú").textContent += stem + "aste";
    document.getElementById("ar-past-él").textContent += stem + "ó";
    document.getElementById("ar-past-nos").textContent += stem + "amos";
    document.getElementById("ar-past-vos").textContent += stem + "asteis";
    document.getElementById("ar-past-ellos").textContent += stem + "aron";

}

function er_past(){
    let infinitive = document.getElementById("er-past-input").value;
    let length = infinitive.length;
    let stem = infinitive.substring(0, length-2);
    document.getElementById("er-past-yo").textContent += stem + "í";
    document.getElementById("er-past-tú").textContent += stem + "iste";
    document.getElementById("er-past-él").textContent += stem + "ió";
    document.getElementById("er-past-nos").textContent += stem + "imos";
    document.getElementById("er-past-vos").textContent += stem + "isteis";
    document.getElementById("er-past-ellos").textContent += stem + "ieron";

}

function ir_past(){
    let infinitive = document.getElementById("ir-past-input").value;
    let length = infinitive.length;
    let stem = infinitive.substring(0, length-2);
    document.getElementById("ir-past-yo").textContent += stem + "í";
    document.getElementById("ir-past-tú").textContent += stem + "iste";
    document.getElementById("ir-past-él").textContent += stem + "ió";
    document.getElementById("ir-past-nos").textContent += stem + "imos";
    document.getElementById("ir-past-vos").textContent += stem + "isteis";
    document.getElementById("ir-past-ellos").textContent += stem + "ieron";

}

 