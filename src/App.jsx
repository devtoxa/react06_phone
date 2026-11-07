import { useState } from 'react';
import './App.css'
import Insert from './phoneComponent/Insert'
import ListSearch from './phoneComponent/ListSearch'
import List from './phoneComponent/ListSearch'
function App() {
  const [contacts, setContacts] = useState([
    { id: 1, name: "홍길동", phone: '010-1111-2222' },
    { id: 2, name: "김철수", phone: '010-9999-8888' },
  ])
  const handleAdd = (form) => {
    const newContact = {
      id: Date.now(),
      name: form.name,
      phone: form.phone
    }
    setContacts([...contacts, newContact])
    console.log(contacts)
  }

  //3.삭제 핸들러
  const onDelete = (id) => {
    setContacts(contacts.filter((contact) => (contact.id != id)))
  }
  // //4.검색 핸들러
  // const filteredContacts = () => {
  // }

  return (
    <div>
      <h2>전화번호부</h2>
      <Insert onAdd={handleAdd} />
      <ListSearch />
      <List contacts={contacts} onDelete={onDelete}/>
    </div>
  )
}

export default App;
