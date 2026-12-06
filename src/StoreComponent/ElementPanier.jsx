import { useState } from "react"

export default function ElementPanier({produit ,SupprimerDuPanier}) {
    const [quantite, setQuantite] = useState(1);
    return (
        <div className="card" style={{width: "18rem" }}key={produit.référence}>
        <img className="card-img-top" src={produit.photo} alt="Card image cap" />
        <div className="card-body">
            <h5 className="card-title">{produit.désignation} <span>({produit.quantite})</span></h5>
            <p className="card-prix">{produit.prix  * produit.quantite} DH</p>
            <div className="container d-flex ">
                <span class="material-symbols-outlined btn-danger  " onClick={()=>SupprimerDuPanier(produit.référence)} >delete</span>
            </div>
        </div>
    </div>
    )
}