import { useState } from "react";

export default function NewTache({taches,setTaches}) {
    const [description , setDescription ]= useState('');
    const Ajoutertache = ()=> {
        if (description === '')return;
        setTaches([...taches, {id: Date.now(), description, terminee: false}]);
        setDescription('');
    }
    return (
        <>
        <input type="text" placeholder='ajouter une tache' value={description}  onChange={(e) =>setDescription(e.target.value)}/><br/>
        <button onClick={Ajoutertache} className='btn btn-primary'>Ajouter</button>
        </>
    )
}