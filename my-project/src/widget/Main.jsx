import { useState } from "react";
import TableUsers from "../shared/TableUsers";
import Modal from "../shared/Modal";
import AddModal from "./AddModal";
import EditModal from "./EditModal";

const Main = () => {
    const [users, setUsers] = useState([
        {
            "id": 1,
            "avatar": "https://i.pravatar.cc/150?img=1",
            "name": "Jacob Jones",
            "email": "jackson.graham@example.com",
            "city": "Dushanbe",
            "status": false,
            "phone": "88888 0090"
        },
        {
            "id": 2,
            "avatar": "https://i.pravatar.cc/150?img=2",
            "name": "Jenny Wilson",
            "email": "jessica.hanson@example.com",
            "city": "Kulob",
            "status": false,
            "phone": "88888 0090"
        },
        {
            "id": 3,
            "avatar": "https://i.pravatar.cc/150?img=3",
            "name": "Guy Hawkins",
            "email": "bill.sanders@example.com",
            "city": "Dushanbe",
            "status": false,
            "phone": "88888 0090"
        },
        {
            "id": 4,
            "avatar": "https://i.pravatar.cc/150?img=4",
            "name": "Cody Fisher",
            "email": "michael.mitc@example.com",
            "city": "Bokhtar",
            "status": true,
            "phone": "88888 0090"
        },
        {
            "id": 5,
            "avatar": "https://i.pravatar.cc/150?img=5",
            "name": "Esther Howard",
            "email": "felicia.reid@example.com",
            "city": "Dushanbe",
            "status": true,
            "phone": "88888 0090"
        },
        {
            "id": 6,
            "avatar": "https://i.pravatar.cc/150?img=6",
            "name": "Kristin Watson",
            "email": "kenzi.lawson@example.com",
            "city": "Khujand",
            "status": true,
            "phone": "88888 0090"
        },
        {
            "id": 7,
            "avatar": "https://i.pravatar.cc/150?img=7",
            "name": "Dianne Russell",
            "email": "deanna.curtis@example.com",
            "city": "Dushanbe",
            "status": false,
            "phone": "88888 0090"
        },
        {
            "id": 8,
            "avatar": "https://i.pravatar.cc/150?img=8",
            "name": "Ronald Richards",
            "email": "tim.jennings@example.com",
            "city": "Hisor",
            "status": true,
            "phone": "88888 0090"
        }
    ])
    const [open, setOpen] = useState(false)
    const [openEdit, setOpenEdit] = useState(false)

    const [avatar, setAvatar] = useState('')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [city, setCity] = useState('Dushanbe')
    const [phone, setPhone] = useState('')
    const [status, setStatus] = useState(false)
    const [idx, setIdx] = useState(null)

    const [avatarEdit, setAvatarEdit] = useState('')
    const [nameEdit, setNameEdit] = useState('')
    const [emailEdit, setEmailEdit] = useState('')
    const [cityEdit, setCityEdit] = useState('')
    const [phoneEdit, setPhoneEdit] = useState('')
    const [statusEdit, setStatusEdit] = useState(false)

    const onDelete = (id) => {
        setUsers(users.filter((el) => el.id != id))
    }

    const addUser = () => {
        let user = {
            "id": Date.now(),
            "avatar": avatar,
            "name": name,
            "email": email,
            "city": city,
            "status": status == 'true',
            "phone": phone
        }
        setUsers([...users, user])
        setOpen(false)
        setAvatar('')
        setName('')
        setEmail('')
        setCity('Dushanbe')
        setPhone('')
        setStatus(false)
    }

    const editOpen = (user) => {
        setOpenEdit(true)
        setAvatarEdit(user.avatar)
        setNameEdit(user.name)
        setEmailEdit(user.email)
        setCityEdit(user.city)
        setPhoneEdit(user.phone)
        setStatusEdit(user.status)
        setIdx(user.id)
    }

    function editUser() {
        setUsers(users.map((user) => {
            if (user.id == idx) {
                return {
                    ...user,
                    avatar: avatarEdit,
                    name: nameEdit,
                    email: emailEdit,
                    city: cityEdit,
                    phone: phoneEdit,
                    status: statusEdit == 'true'
                }
            }
            return user
        }))
        setOpenEdit(false)
    }

    return (
        <div>
            <AddModal
                open={open}
                setOpen={setOpen}
                addUser={addUser}
                avatar={avatar}
                setAvatar={setAvatar}
                name={name}
                setName={setName}
                email={email}
                setEmail={setEmail}
                city={city}
                setCity={setCity}
                phone={phone}
                setPhone={setPhone}
                status={status}
                setStatus={setStatus}
            />
            <div className="flex gap-5">
                <input className="border border-gray-400 p-2 rounded w-[50%]" type="text" placeholder="Search" />
                <button onClick={() => setOpen(true)} className="bg-green-500 p-2 rounded text-white py-1 px-2 text-sm">Add User +</button>
            </div>
            <TableUsers editOpen={editOpen} users={users} onDelete={onDelete} />
            <EditModal
                openEdit={openEdit}
                setOpenEdit={setOpenEdit}
                editUser={editUser}
                avatarEdit={avatarEdit}
                setAvatarEdit={setAvatarEdit}
                nameEdit={nameEdit}
                setNameEdit={setNameEdit}
                emailEdit={emailEdit}
                setEmailEdit={setEmailEdit}
                cityEdit={cityEdit}
                setCityEdit={setCityEdit}
                phoneEdit={phoneEdit}
                setPhoneEdit={setPhoneEdit}
                statusEdit={statusEdit}
                setStatusEdit={setStatusEdit}
            />
        </div>
    )
}
export default Main;