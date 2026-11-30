import type { Ratt, KorgRad } from "./typer";
import { formateraPris } from "./pris";
import { totalPris } from "./korg";

export function visaMeny(container: HTMLElement, meny: Ratt[]): void {
  container.replaceChildren();
  for (const ratt of meny) {
    const kort = document.createElement("article");
    const bild = document.createElement("img");
    bild.src = ratt.bild;
    const rubrik = document.createElement("h3");
    rubrik.textContent = ratt.namn;
    const pris = document.createElement("p");
    pris.textContent = formateraPris(ratt.pris);
    const knapp = document.createElement("button");
    knapp.type = "button";
    knapp.className = "lagg-till";
    knapp.dataset.id = String(ratt.id);
    knapp.textContent = "Lägg i korgen";
    kort.append(bild, rubrik, pris, knapp);
    container.append(kort);
  }
}

// Visar korgen som en lista, totalsumman och (om det finns) kundens kommentar till köket.
export function visaKorg(container: HTMLElement, korg: KorgRad[], meny: Ratt[], kommentar: string): void {
  /*  let html = "<ul>";
  
   for (const rad of korg) {
    
     const ratt = meny.find((r) => r.id === Number(rad.id));
     if (ratt) {
       html += `<li>${rad.antal} × ${ratt.namn} <button type="button" class="ta-bort" data-id="${rad.id}" aria-label="Ta bort ${ratt.namn}">Ta bort</button></li>`;
     }
     
   }
   html += "</ul>";
   html += `<p class="summa">Summa: ${formateraPris(totalPris(korg, meny))}</p>`;
   if (kommentar) {
     html += `<p class="kommentar">Till köket: ${kommentar}</p>`;
   }
   container.innerHTML = html;*/
  let ul = document.getElementById("korgUl")
  if(!ul){
   ul =  document.createElement("ul")  
    ul.id = "korgUl"
  }
  ul.replaceChildren()
  for (const rad of korg) {
    const ratt = meny.find((r) => r.id === Number(rad.id));
    if (ratt) {
      const li = document.createElement("li")
      li.textContent = `${rad.antal} × ${ratt.namn}`
      const toBortKnap = document.createElement("button")
      toBortKnap.textContent = "Ta bort"
      toBortKnap.setAttribute("type", "button")
      toBortKnap.dataset.id = `${rad.id}`
      toBortKnap.classList.add("ta-bort")
      toBortKnap.ariaLabel = "Ta bort ${ratt.namn}"
      li.append(toBortKnap)
      ul.append(li)
    }
  }
  const summa = document.createElement("p")
  summa.classList.add("summa")
  summa.textContent = `Summa: ${formateraPris(totalPris(korg, meny))}`
  ul.append(summa)
  
  console.log(ul)
  container.append(ul)
  if (kommentar) {
    const kommentarUt = document.createElement("p")
    kommentarUt.classList.add("kommentar")
    kommentarUt.textContent = `Till köket: ${kommentar}`
    ul.append(kommentarUt)
  }
  
 }
 
 export function visaStatus(element: HTMLElement, text: string): void {
  
   element.textContent = text; 
}
