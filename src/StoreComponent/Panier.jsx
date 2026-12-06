import ElementPanier from "./ElementPanier";

export default function Panier({listAchat,SupprimerDuPanier}) {
    const TotalAchat = listAchat.reduce((total,produit)=>total + (produit.prix * produit.quantite),0);
    if (listAchat.length === 0) {
        return <></>
    }
    return (
        <div className="border border-1 w-25">
            <h4>Total Achat: {TotalAchat}</h4>
          {
            listAchat.map((produit)=>(
                <ElementPanier key={produit.référence} produit={produit} SupprimerDuPanier={SupprimerDuPanier} />
            ))
          }  
        </div>
    )
}