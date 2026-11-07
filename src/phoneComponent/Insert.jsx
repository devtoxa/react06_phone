import { useState } from "react";
function Insert({ onAdd }) {
    const [form, setForm] = useState({ name: '', phone: '' })
    const inputChange = (e) => {
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: value
        })
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        if (form.name.trim() === '' || form.phone.trim() === '') {
            return
        }
        onAdd(form)
        setForm({ name: '', phone: '' })

    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <table>
                    <tr>
                        <td width="100">
                            <input type="text" name="name" placeholder="이름" value={form.name} onChange={inputChange} />
                        </td>
                        <td width="100">
                            <input type="text" name="phone" placeholder="연락처" value={form.value} onChange={inputChange} />
                        </td>
                        <td width="100">
                            <button type="submit">추가</button>
                        </td>
                    </tr>
                </table>
            </form>
        </div>
    )
}
export default Insert;