export default function CTache({tache, supprimerTache, changeEtat}) {
    return (
        <li className='list-group-item'>
            <input type="checkbox" checked={tache.terminee} onChange={() => changeEtat(tache.id)} />
            {tache.description}
            <button className='btn btn-danger' onClick={() => supprimerTache(tache.id)}>Supprimer</button>
        </li>
    )
}