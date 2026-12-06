import { useState } from "react"

export default function Produit({produit ,AjouterPanier}) {
    const [quantite, setQuantite] = useState(1);
    return (
        <div className="card" style={{width: "18rem" }}key={produit.référence}>
        <img className="card-img-top" src={produit.photo} alt="Card image cap" height="200px" width="100%" />
        <div className="card-body">
            <h5 className="card-title">{produit.désignation}</h5>
            <p className="card-text">{produit.marque}</p>
            <p className="card-prix">{produit.prix}</p>
            <p className="card-text">Quantite</p>
            <input type="number" value={quantite} onChange={(e)=>setQuantite(e.target.value)} />
            <button className="btn btn-success" onClick={() => AjouterPanier([produit.référence,quantite])}>Ajouter au panier</button>
        </div>
    </div>
    )
}