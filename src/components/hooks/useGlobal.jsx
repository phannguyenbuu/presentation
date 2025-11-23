// GlobalContext.js
import React, {useEffect, createContext, useContext, useState } from 'react';

const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  // Mảng quản lý trạng thái open/close của các modal (ví dụ 5 modal)
  const [modalOpens, setModalOpens] = useState([false, false, false, false, false, false]);
  // Các biến global khác có thể thêm tại đây

  const value = {
    modalOpens,
    setModalOpens,
    // ...other global state/handlers
  };

  return (
    <GlobalContext.Provider value={value}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobal = () => useContext(GlobalContext);
