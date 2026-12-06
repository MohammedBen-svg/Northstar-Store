import { useEffect, useState } from "react"
import data from "./data.js";
import Produit from "./Produit.jsx";
import Panier from "./Panier.jsx";
export default function AppStore() {
    useEffect(() => {
      console.log("AppStore component mounted");
        console.log('Panier',listAchat);
    })
    
    const [produits,setProduits]= useState(data);
    const [listAchat,setListAchat] = useState([]);
    function AjouterPanier(info) {
      const [reference, quantite] = info;
      const produit = produits.find(p => p.référence === reference);
      const exist = listAchat.find(p => p.référence === reference);
  
      if (exist) {
        setListAchat(
          listAchat.map(p =>
            p.référence === reference
              ? { ...p, quantite: p.quantite + parseInt(quantite) }
              : p
          )
        );
      } else {
        setListAchat([
          ...listAchat,
          { ...produit, quantite: parseInt(quantite) }
        ]);
      }
    }
    function SupprimerDuPanier(référence) {
      setListAchat(listAchat.filter(p=>p.référence !== référence));
    }
    return (
        <>
        <div  className='container-fluid text-center'>
        <h2>Liste des Produits </h2>
        <div className='d-flex  '>
            <div className='d-flex  flex-wrap justify-content-center'>
              {produits.map(produit => (
                <Produit key={produit.référence} produit={produit} AjouterPanier={AjouterPanier} />
              ))}
            </div>
              <Panier listAchat={listAchat} SupprimerDuPanier={SupprimerDuPanier} />
        </div>
        </div>
        </>
    )
}