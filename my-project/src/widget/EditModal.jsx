import Modal from "../shared/Modal";

const EditModal = ({
  openEdit,
  editUser,
  avatarEdit,
  setAvatarEdit,
  nameEdit,
  setNameEdit,
  emailEdit,
  setEmailEdit,
  cityEdit,
  setCityEdit,
  phoneEdit,
  setPhoneEdit,
  statusEdit,
  setStatusEdit,
}) => {
  return (
    <Modal open={openEdit} title="✏️ Edit User Details" onResult={editUser}>
      <div className="space-y-5">
        <div>
          <label
            htmlFor="avatar"
            className="block text-sm font-black text-neutral-700 mb-2"
          >
            Avatar URL:
          </label>
          <input
            value={avatarEdit}
            onChange={(e) => setAvatarEdit(e.target.value)}
            className="w-full border-2 border-neutral-300 p-3 rounded-[12px] text-sm font-medium outline-none hover:border-neutral-400 focus:border-blue-500 focus:shadow-lg transition-all duration-300"
            type="text"
            id="avatar"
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
            value={nameEdit}
            onChange={(e) => setNameEdit(e.target.value)}
            className="w-full border-2 border-neutral-300 p-3 rounded-[12px] text-sm font-medium outline-none hover:border-neutral-400 focus:border-blue-500 focus:shadow-lg transition-all duration-300"
            type="text"
            id="name"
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
            value={emailEdit}
            onChange={(e) => setEmailEdit(e.target.value)}
            className="w-full border-2 border-neutral-300 p-3 rounded-[12px] text-sm font-medium outline-none hover:border-neutral-400 focus:border-blue-500 focus:shadow-lg transition-all duration-300"
            type="text"
            id="email"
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
            value={cityEdit}
            onChange={(e) => setCityEdit(e.target.value)}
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
            value={phoneEdit}
            onChange={(e) => setPhoneEdit(e.target.value)}
            className="w-full border-2 border-neutral-300 p-3 rounded-[12px] text-sm font-medium outline-none hover:border-neutral-400 focus:border-blue-500 focus:shadow-lg transition-all duration-300"
            type="text"
            id="phone"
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
            value={statusEdit}
            onChange={(e) => setStatusEdit(e.target.value)}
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

export default EditModal;
