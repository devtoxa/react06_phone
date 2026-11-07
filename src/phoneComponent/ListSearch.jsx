import { useState } from "react";
function ListSearch({ contacts, onDelete }) {
    const [searhForm, setSearchForm] = useState('')
    const onSearchContact = () => {
        // contacts.
    }
    return (
        <div>
           
            <ul>
                {
                    contacts.map((contact) => (
                        <li key={contact.id}>
                            <span>{contact.name} : {contact.phone}</span>
                            <button onClick={() => onDelete(contact.id)}>삭제</button>
                        </li>
                    ))
                }
            </ul>
        </div >
    )
}
export default ListSearch;