import Item from './Item';
function List({ contacts, onDelete, onEdit }) {
    return (
        <ul className="List">
            {
                contacts.map((contact, i) => (
                    <Item key={i} contact={contact} onDelete={onDelete} onEdit={onEdit} />
                ))
            }
        </ul>
    )
}
export default List;