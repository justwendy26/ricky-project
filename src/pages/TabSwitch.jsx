import React, { useState } from "react";

function TabSwitch() {
  const tabs = [
    { id: 1, title: "General" },
    { id: 2, title: "Account" },
  ];
  const [activeTab, setActiveTab] = useState(1);

  const handleTab = (id) => {
    setActiveTab(id);
    localStorage.setItem("tab", activeTab);
  };

  return (
    <section>
      <div className="h-14 m-4 flex items-center gap-5 bg-gray-200 p-4">
        {tabs.map((t) => (
          <p
            key={t.id}
            onClick={() => handleTab(t.id)}
            className={`p-2 cursor-pointer ${activeTab === t.id ? "bg-gray-400 text-white" : ""}`}>
            {t.title}
          </p>
        ))}
      </div>

      <div>
        {activeTab === 1 && <GeneralSettings />}
        {activeTab === 2 && <AccountSettings />}
      </div>
    </section>
  );
}

function GeneralSettings() {
  return (
    <form action="" className="mx-10">
      <div className="flex justify-between items-center">
        <label htmlFor="push-notifs">Enable Push Notifications</label>
        <input
          type="radio"
          id="push-notifs"
          name="push-notifs"
          className="size-5"
        />
      </div>
      <div className="flex justify-between items-center">
        <label htmlFor="promotions">Recieve promotions</label>
        <input
          type="radio"
          id="promotions"
          name="promotions"
          className="size-5"
        />
      </div>
      <div className="flex justify-end">
        <button className="bg-black text-white h-10 p-4 flex items-center justify-center my-4 cursor-pointer">
          Save Settings
        </button>
      </div>
    </form>
  );
}

function AccountSettings() {
  const [accountSettingsInputs, setAccountSettingsInput] = useState(() => {
    const storedData = localStorage.getItem("form-data");
    return storedData
      ? JSON.parse(storedData)
      : { fullName: "", email: "", password: "", confirmPassword: "" };
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAccountSettingsInput({ ...accountSettingsInputs, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(accountSettingsInputs)
    localStorage.setItem("form-data", JSON.stringify(accountSettingsInputs))
  }

  return (
    <form onSubmit={handleSubmit} className="mx-10 grid grid-cols-2 gap-5">
      <div className="flex flex-col gap-2">
        <label htmlFor="fullname">Full Name:</label>
        <input
          type="text"
          id="fullname"
          value={accountSettingsInputs.fullName}
          onChange={handleChange}
          name="fullName"
          className="h-10 outline-none border border-black px-2"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="email">Email Address:</label>
        <input
          type="email"
          id="email"
          value={accountSettingsInputs.email}
          onChange={handleChange}
          name="email"
          className="h-10 outline-none border border-black px-2"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="password">Enter Password:</label>
        <input
          type="password"
          id="password"
          value={accountSettingsInputs.password}
          onChange={handleChange}
          name="password"
          className="h-10 outline-none border border-black px-2"
        />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="confirm-password">Confirm Password:</label>
        <input
          type="password"
          id="confirm-password"
          value={accountSettingsInputs.confirmPassword}
          onChange={handleChange}
          name="confirmPassword"
          className="h-10 outline-none border border-black px-2"
        />
      </div>
      <div className="col-span-2 flex justify-end">
        <button className="h-10 bg-black text-white flex justify-center items-center p-2 cursor-pointer">
          Save Settings
        </button>
      </div>
    </form>
  );
}

export default TabSwitch;
