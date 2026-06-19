import Modal from "../shared/Modal";

const AddModal = ({
  open,
  addUser,
  avatar,
  setAvatar,
  name,
  setName,
  email,
  setEmail,
  city,
  setCity,
  phone,
  setPhone,
  status,
  setStatus,
}) => {
  return (
    <Modal open={open} title="➕ Add New User" onResult={addUser}>
      <div className="space-y-5">
        <div>
          <label
            htmlFor="avatar"
            className="block text-sm font-black text-neutral-700 mb-2"
          >
            Avatar URL:
          </label>
          <input
            value={avatar}
            onChange={(e) => setAvatar(e.target.value)}
            className="w-full border-2 border-neutral-300 p-3 rounded-[12px] text-sm font-medium outline-none hover:border-neutral-400 focus:border-blue-500 focus:shadow-lg transition-all duration-300"
            type="text"
            id="avatar"
            placeholder="https://example.com/avatar.jpg"
          />
        </div>

        <div>
          <label
            htmlFor="name"
            className="block text-sm font-black text-neutral-700 mb-2"
          >
            Name:
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border-2 border-neutral-300 p-3 rounded-[12px] text-sm font-medium outline-none hover:border-neutral-400 focus:border-blue-500 focus:shadow-lg transition-all duration-300"
            type="text"
            id="name"
            placeholder="Enter full name..."
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-black text-neutral-700 mb-2"
          >
            Email:
          </label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border-2 border-neutral-300 p-3 rounded-[12px] text-sm font-medium outline-none hover:border-neutral-400 focus:border-blue-500 focus:shadow-lg transition-all duration-300"
            type="text"
            id="email"
            placeholder="user@example.com"
          />
        </div>

        <div>
          <label
            htmlFor="city"
            className="block text-sm font-black text-neutral-700 mb-2"
          >
            City:
          </label>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full border-2 border-neutral-300 p-3 rounded-[12px] text-sm font-medium outline-none hover:border-neutral-400 focus:border-blue-500 focus:shadow-lg transition-all duration-300"
            name="city"
            id="city"
          >
            <option value="Dushanbe">Dushanbe</option>
            <option value="Kulob">Kulob</option>
            <option value="Bokhtar">Bokhtar</option>
            <option value="Khujand">Khujand</option>
            <option value="Hisor">Hisor</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-black text-neutral-700 mb-2"
          >
            Phone:
          </label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border-2 border-neutral-300 p-3 rounded-[12px] text-sm font-medium outline-none hover:border-neutral-400 focus:border-blue-500 focus:shadow-lg transition-all duration-300"
            type="text"
            id="phone"
            placeholder="+992 (XXX) XXX-XX-XX"
          />
        </div>

        <div>
          <label
            htmlFor="status"
            className="block text-sm font-black text-neutral-700 mb-2"
          >
            Status:
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full border-2 border-neutral-300 p-3 rounded-[12px] text-sm font-medium outline-none hover:border-neutral-400 focus:border-blue-500 focus:shadow-lg transition-all duration-300"
            name="status"
            id="status"
          >
            <option value="true">🟢 Online</option>
            <option value="false">🔴 Offline</option>
          </select>
        </div>
      </div>
    </Modal>
  );
};

export default AddModal;
