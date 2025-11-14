
const gehituMisioa= document.querySelector('.gehituMisioa')
const ezabatu= document.querySelector('.ezabatu')
const igoZerbitzarira = document.querySelector('.igoZerbitzarira')
const jaitsiZerbitzaritik = document.querySelector('.jaitsiZerbitzaritik')


jaitsiZerbitzaritik.addEventListener("mouseover", function(event){
    let botoia=event.target;
    botoia.style.color= 'black';
})

jaitsiZerbitzaritik.addEventListener("mouseout", function(event){
    let botoia=event.target;
    botoia.style.color= 'white';
})

igoZerbitzarira.addEventListener("mouseover", function(event){
    let botoia=event.target;
    botoia.style.color= 'black';
})

igoZerbitzarira.addEventListener("mouseout", function(event){
    let botoia=event.target;
    botoia.style.color= 'white';
})

ezabatu.addEventListener("mouseover", function(event){
    let botoia=event.target;
    botoia.style.color= 'black';
})

ezabatu.addEventListener("mouseout", function(event){
    let botoia=event.target;
    botoia.style.color= 'white';
})

gehituMisioa.addEventListener("mouseover", function(event){
    let botoia=event.target;
    botoia.style.color= 'black';
})

gehituMisioa.addEventListener("mouseout", function(event){
    let botoia=event.target;
    botoia.style.color= 'white';
})


let gordetakoMisioak = JSON.parse(localStorage.getItem("misions")) || [];


const missionsTable = document.getElementById('missions-table');

function drawAll() {
    // Elimina todas las filas excepto la primera (encabezados)
    missionsTable.querySelectorAll('tr:not(:first-child)').forEach(row => row.remove());
    gordetakoMisioak.forEach(misioa => appendMission(misioa));
}

function appendMission(misioa) {
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${misioa.izenburua}</td>
        <td>${misioa.deskribapena}</td>
        <td>${misioa.zailtasuna}</td>
        <td>${misioa.saria}</td>
    `;
    missionsTable.appendChild(row);
}


gehituMisioa.addEventListener("click", () => {
    const izenburua = document.querySelector("#izenburua").value;
    const deskribapena = document.querySelector("#deskribapena").value;
    const zailtasuna = document.querySelector("#zailtasuna").value;
    const saria = document.querySelector("#saria").value;

    if (izenburua && deskribapena && zailtasuna && saria) {
        const nuevaMision = { izenburua, deskribapena, zailtasuna, saria };
        gordetakoMisioak.push(nuevaMision);
        localStorage.setItem("misions", JSON.stringify(gordetakoMisioak));
        appendMission(nuevaMision);
    }
});


ezabatu.addEventListener("click", () => {
    localStorage.removeItem("misions");
    gordetakoMisioak = [];
    missionsBody.innerHTML = "";
});

igoZerbitzarira.addEventListener("click", async () => {
  try {
    const response = await fetch("http://localhost:3000/upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(gordetakoMisioak)
    });
    const result = await response.json();
    alert(result.message);
  } catch (error) {
    console.error("Errorea misioak igotzeko garaian:", error);
  }
});

jaitsiZerbitzaritik.addEventListener("click", async () => {
  try {
    const response = await fetch("http://localhost:3000/download");
    const misionsServer = await response.json();
    localStorage.setItem("misions", JSON.stringify(misionsServer));
    gordetakoMisioak = misionsServer;
    drawAll();
    alert("Misioak jasota eta localStorage-an gordeta");
  } catch (error) {
    console.error("Errore bat misioak jaisteko garaian:", error);
  }
});

drawAll()

