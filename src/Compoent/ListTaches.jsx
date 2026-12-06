import CTache from "./CTache"

export default function ListTaches({taches, supprimerTache, changeEtat}) {
    if (taches.length === 0) {
        return <h3 className='text-danger'>Aucune tache a afficher</h3>
    }
    return (
        <>       
      <ul className='list-group'>
      {
        taches.map((tache, index) => (
            <CTache key={tache.id} tache={tache}  supprimerTache={supprimerTache} changeEtat={changeEtat} />
        ))
      }
      </ul>
        </>
    )
}